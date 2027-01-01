#!/usr/bin/env node
// Zero-dependency HTML -> 2x PNG capture script using local Chromium via CDP.
// Usage: node capture-web.mjs <input.html> <output.png> [selector=#canvas] [viewportWidth=1200]

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { homedir } from 'node:os';
import { pathToFileURL } from 'node:url';

const [,, inputHtml, outputPng, selector = '#canvas', widthArg = '1200'] = process.argv;
if (!inputHtml || !outputPng) {
  console.error('Usage: node capture-web.mjs <input.html> <output.png> [selector=#canvas] [viewportWidth=1200]');
  process.exit(1);
}

const absInput = resolve(inputHtml);
if (!existsSync(absInput)) {
  console.error(`Input HTML not found: ${absInput}`);
  process.exit(1);
}

const viewportWidth = Number(widthArg);
if (!Number.isInteger(viewportWidth) || viewportWidth <= 0) {
  console.error(`Invalid viewportWidth: ${widthArg}`);
  process.exit(1);
}

const TIMEOUT_MS = 30000;

function findChromium() {
  const candidates = [
    process.env.CHROMIUM_PATH,
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ].filter(Boolean);

  for (const p of candidates) {
    if (existsSync(p)) return p;
  }

  const pwDirs = [
    resolve(homedir(), '.cache/ms-playwright'),
    resolve(homedir(), 'Library/Caches/ms-playwright'),
  ];
  for (const pwDir of pwDirs) {
    if (!existsSync(pwDir)) continue;
    const dirs = readdirSync(pwDir)
      .filter(d => d.startsWith('chromium-'))
      .sort((a, b) => (parseInt(b.slice(9), 10) || 0) - (parseInt(a.slice(9), 10) || 0));
    for (const d of dirs) {
      for (const sub of [
        'chrome-linux64/chrome',
        'chrome-linux/chrome',
        'chrome-mac/Chromium.app/Contents/MacOS/Chromium',
        'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
      ]) {
        const full = resolve(pwDir, d, sub);
        if (existsSync(full)) return full;
      }
    }
  }
  throw new Error('Could not find Chromium/Chrome binary. Set CHROMIUM_PATH or install Chromium.');
}

const chromePath = findChromium();
const chrome = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--hide-scrollbars',
  '--remote-debugging-port=0',
  'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'], detached: true });

function killChrome() {
  try {
    if (chrome.pid) process.kill(-chrome.pid, 'SIGKILL');
  } catch {
    try { chrome.kill('SIGKILL'); } catch {}
  }
}

const killTimer = setTimeout(() => {
  console.error(`Timed out after ${TIMEOUT_MS}ms`);
  killChrome();
  process.exit(1);
}, TIMEOUT_MS);

let ws;
try {
  let stderr = '';
  const wsUrl = await new Promise((resolveUrl, rejectUrl) => {
    const onData = chunk => {
      stderr += chunk.toString();
      const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        chrome.stderr.off('data', onData);
        resolveUrl(match[1]);
      }
    };
    chrome.stderr.on('data', onData);
    chrome.on('error', err => rejectUrl(new Error(`Failed to launch Chrome: ${err.message}`)));
    chrome.on('exit', code => rejectUrl(new Error(`Chrome exited early (${code}):\n${stderr}`)));
  });

  const port = new URL(wsUrl).port;
  const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const pageTarget = targets.find(t => t.type === 'page');
  if (!pageTarget) throw new Error('No page target found');

  ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.addEventListener('open', res, { once: true });
    ws.addEventListener('error', () => rej(new Error('WebSocket connection failed')), { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  const events = new Map();

  const rejectAll = err => {
    for (const { rej } of pending.values()) rej(err);
    pending.clear();
    for (const arr of events.values()) {
      for (const { rej } of arr) rej(err);
    }
    events.clear();
  };

  ws.addEventListener('close', () => rejectAll(new Error('DevTools WebSocket closed unexpectedly')));
  ws.addEventListener('error', () => rejectAll(new Error('DevTools WebSocket error')));

  ws.addEventListener('message', ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) rej(new Error(msg.error.message));
      else res(msg.result);
    } else if (msg.method && events.has(msg.method)) {
      const arr = events.get(msg.method);
      events.delete(msg.method);
      for (const { res } of arr) res(msg.params);
    }
  });

  const send = (method, params = {}) => new Promise((res, rej) => {
    const id = nextId++;
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });

  const onceEvent = method => new Promise((res, rej) => {
    const arr = events.get(method) || [];
    arr.push({ res, rej });
    events.set(method, arr);
  });

  async function evaluate(expression, options = {}) {
    const res = await send('Runtime.evaluate', { expression, ...options });
    if (res.exceptionDetails) {
      const desc = res.exceptionDetails.exception?.description || res.exceptionDetails.text;
      throw new Error(`Page evaluation failed: ${desc}`);
    }
    return res.result?.value;
  }

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: viewportWidth,
    height: 1600,
    deviceScaleFactor: 2,
    mobile: false,
  });

  const loadPromise = onceEvent('Page.loadEventFired');
  await send('Page.navigate', { url: pathToFileURL(absInput).href });
  await loadPromise;

  // Wait for fonts, any runtime CSS compiler (e.g. Tailwind browser script), and layout settle
  await evaluate(`(async () => {
    await document.fonts.ready;
    const hasRuntimeCss = [...document.scripts].some(s => /tailwind/i.test(s.src || ''));
    if (hasRuntimeCss) {
      for (let i = 0; i < 40; i++) {
        if ([...document.querySelectorAll('style')].some(s => s.textContent.includes('--tw-'))) break;
        await new Promise(r => setTimeout(r, 50));
      }
    }
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  })()`, { awaitPromise: true });

  const rect = await evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  })()`, { returnByValue: true });

  if (!rect || rect.width === 0 || rect.height === 0) {
    throw new Error(`Selector ${selector} not found or empty`);
  }

  const clipX = Math.floor(rect.x);
  const clipY = Math.floor(rect.y);
  const clipWidth = Math.ceil(rect.x + rect.width) - clipX;
  const clipHeight = Math.ceil(rect.y + rect.height) - clipY;

  const { data } = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    clip: {
      x: clipX,
      y: clipY,
      width: clipWidth,
      height: clipHeight,
      scale: 1,
    },
  });

  const absOut = resolve(outputPng);
  mkdirSync(dirname(absOut), { recursive: true });
  writeFileSync(absOut, Buffer.from(data, 'base64'));
  console.log(`Captured ${absOut} (${clipWidth}x${clipHeight} @2x)`);
} finally {
  clearTimeout(killTimer);
  if (ws) ws.close();
  killChrome();
}
