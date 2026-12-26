#!/usr/bin/env node
/**
 * Zero-dependency headless Chrome/Chromium CDP verifier for creative-web-craft.
 * Captures desktop (1440x900), full-page (1440xN), and mobile (390x844 @2x)
 * screenshots, plus a structured DOM / media / overflow / contrast / a11y /
 * prefers-reduced-motion report.
 *
 * Usage:
 *   node scripts/verify-page.mjs <path/to/page.html | http://localhost:5173> [--out <dir>] [--wait <ms>]
 *
 * Requires Node 22+ (global WebSocket) and Chrome/Chromium (override via CHROME env).
 */

import { spawn, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, extname, join, resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

if (typeof globalThis.WebSocket !== 'function') {
  console.error('Error: Node 22+ with global WebSocket is required.');
  process.exit(2);
}

const args = process.argv.slice(2);
if (!args.length || args.includes('-h') || args.includes('--help')) {
  console.log('Usage: node scripts/verify-page.mjs <file.html | url> [--out <dir>] [--wait <ms>]');
  process.exit(args.length ? 0 : 2);
}

const targetInput = args[0];
let outDir = '';
let waitMs = 1200;
for (let i = 1; i < args.length; i++) {
  if (args[i] === '--out' && args[i + 1]) outDir = resolve(args[++i]);
  else if (args[i] === '--wait' && args[i + 1]) waitMs = Math.max(0, Number(args[++i]) || 1200);
}

const isUrl = /^https?:\/\//i.test(targetInput) || /^file:\/\//i.test(targetInput);
const targetUrl = isUrl ? targetInput : pathToFileURL(resolve(targetInput)).href;
const slug = (isUrl ? new URL(targetUrl).hostname + new URL(targetUrl).pathname : basename(targetInput, extname(targetInput)))
  .replace(/[^a-zA-Z0-9_-]+/g, '_')
  .replace(/^_|_$/g, '') || 'page';
if (!outDir) outDir = join(tmpdir(), `cwc-verify-${slug}`);
mkdirSync(outDir, { recursive: true });

function findChrome() {
  if (process.env.CHROME && existsSync(process.env.CHROME)) return process.env.CHROME;
  const candidates = [
    'google-chrome',
    'google-chrome-stable',
    'chromium',
    'chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ];
  for (const c of candidates) {
    if (c.startsWith('/')) {
      if (existsSync(c)) return c;
      continue;
    }
    try {
      const p = execFileSync('which', [c], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      if (p) return p;
    } catch {}
  }
  throw new Error('No Chrome/Chromium binary found. Set CHROME=/path/to/chrome.');
}

function launchChrome(chromeBin, userDataDir) {
  return new Promise((resolveReady, rejectReady) => {
    const proc = spawn(
      chromeBin,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--hide-scrollbars',
        '--remote-debugging-port=0',
        `--user-data-dir=${userDataDir}`,
        'about:blank',
      ],
      { stdio: ['ignore', 'ignore', 'pipe'] },
    );

    let buf = '';
    const timer = setTimeout(() => {
      proc.kill('SIGTERM');
      rejectReady(new Error(`Chrome DevTools did not start in time. stderr: ${buf.slice(-400)}`));
    }, 15000);

    proc.stderr.on('data', (chunk) => {
      buf += chunk.toString();
      const m = buf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolveReady({ proc, wsUrl: m[1] });
      }
    });
    proc.on('error', (err) => {
      clearTimeout(timer);
      rejectReady(err);
    });
    proc.on('exit', (code) => {
      if (!buf.includes('DevTools listening on')) {
        clearTimeout(timer);
        rejectReady(new Error(`Chrome exited early (${code}). stderr: ${buf.slice(-400)}`));
      }
    });
  });
}

function createCdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let nextId = 0;
  const pending = new Map();
  const listeners = new Map();

  ws.onmessage = (ev) => {
    const msg = JSON.parse(String(ev.data));
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) rej(new Error(msg.error.message));
      else res(msg.result);
      return;
    }
    if (msg.method && listeners.has(msg.method)) {
      for (const fn of listeners.get(msg.method)) fn(msg.params, msg.sessionId);
    }
  };

  const ready = new Promise((res, rej) => {
    ws.onopen = res;
    ws.onerror = rej;
  });

  function send(method, params = {}, sessionId) {
    return new Promise((res, rej) => {
      const id = ++nextId;
      pending.set(id, { res, rej });
      const payload = { id, method, params };
      if (sessionId) payload.sessionId = sessionId;
      ws.send(JSON.stringify(payload));
    });
  }

  function on(method, fn) {
    if (!listeners.has(method)) listeners.set(method, []);
    listeners.get(method).push(fn);
  }

  return { ready, send, on, close: () => ws.close() };
}

// Sample computed styles separately from declared tokens. These are not pixel
// measurements: images, gradients, overlays and descendants can change the result.
function viewportControlColors() {
  const samples = [];
  const seen = new Set();
  for (const el of document.querySelectorAll('a[href], button, input, select, [role="button"], [role="tab"], [aria-current]')) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || r.bottom <= 0 || r.right <= 0 || r.top >= innerHeight || r.left >= innerWidth) continue;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const cs = getComputedStyle(el);
    const text = cs.color;
    const fill = cs.backgroundColor;
    const key = text + '/' + fill;
    if (seen.has(key)) continue;
    seen.add(key);
    const label = (el.getAttribute('aria-label') || el.innerText || el.localName).trim().slice(0, 32);
    samples.push({ label, text, fill });
    if (samples.length === 16) break;
  }
  return samples;
}

const AUDIT_FN = `(() => {
  const parseRgba = (str) => {
    const m = str && str.match(/rgba?\\(\\s*([\\d.]+)[,\\s]+([\\d.]+)[,\\s]+([\\d.]+)(?:[,\\/\\s]+([\\d.]+))?\\s*\\)/);
    if (!m) return null;
    return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
  };
  const lum = ({ r, g, b }) => {
    const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (c1, c2) => {
    const l1 = lum(c1), l2 = lum(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  const effectiveBg = (el) => {
    let cur = el;
    let hasBgImage = false;
    while (cur && cur.nodeType === 1) {
      const cs = getComputedStyle(cur);
      if (cs.backgroundImage && cs.backgroundImage !== 'none' && !cs.backgroundImage.includes('radial-gradient(rgba')) {
        hasBgImage = true;
      }
      const c = parseRgba(cs.backgroundColor);
      if (c && c.a >= 0.85) return { bg: c, hasBgImage };
      cur = cur.parentElement;
    }
    return { bg: { r: 255, g: 255, b: 255, a: 1 }, hasBgImage };
  };
  const isVisible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0.05;
  };
  const hasStyleFocusVisible = () => {
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule.selectorText && rule.selectorText.includes(':focus-visible')) return true;
        }
      } catch {}
    }
    return false;
  };

  const imgs = [...document.querySelectorAll('img')];
  const imgBroken = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src') || '(no src)');
  const imgMissingAlt = imgs.filter((i) => !i.hasAttribute('alt')).length;
  const imgNoDimensions = imgs.filter((i) => !i.getAttribute('width') && !i.getAttribute('height') && getComputedStyle(i).aspectRatio === 'auto').length;

  const controls = [...document.querySelectorAll('a[href], button, input, select, textarea, [role="button"]')].filter(isVisible);
  const missingAccessibleName = [];
  for (const el of controls) {
    const text = (el.innerText || '').trim();
    const aria = (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.getAttribute('title') || '').trim();
    const alt = el.querySelector('img[alt]')?.getAttribute('alt')?.trim() || '';
    const id = el.getAttribute('id');
    const lbl = id ? document.querySelector(\`label[for="\${id}"]\`)?.innerText?.trim() || '' : '';
    if (!text && !aria && !alt && !lbl && !el.getAttribute('placeholder')) {
      missingAccessibleName.push(el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).trim().split(/\\s+/)[0] : ''));
    }
  }

  const contrastIssues = [];
  const textNodes = [...document.querySelectorAll('h1, h2, h3, p, a, button, li, label')].filter(isVisible);
  const seen = new Set();
  for (const el of textNodes) {
    if (contrastIssues.length >= 15) break;
    const text = (el.textContent || '').replace(/\\s+/g, ' ').trim();
    if (!text || text.length < 2) continue;
    const cs = getComputedStyle(el);
    const fg = parseRgba(cs.color);
    if (!fg || fg.a < 0.2) continue;
    const { bg, hasBgImage } = effectiveBg(el);
    if (hasBgImage) continue;
    const fontSize = parseFloat(cs.fontSize);
    const weight = parseInt(cs.fontWeight, 10) || 400;
    const isLarge = fontSize >= 24 || (fontSize >= 18.66 && weight >= 700);
    const cr = ratio(fg, bg);
    const min = isLarge ? 3.0 : 4.5;
    const key = text.slice(0, 24) + '|' + cs.color;
    if (cr < min && !seen.has(key)) {
      seen.add(key);
      contrastIssues.push({
        tag: el.tagName.toLowerCase(),
        sample: text.slice(0, 36),
        ratio: Number(cr.toFixed(2)),
        required: min,
        fg: cs.color,
        bg: \`rgb(\${bg.r}, \${bg.g}, \${bg.b})\`,
      });
    }
  }

  const loadedFonts = [];
  const failedFonts = [];
  for (const f of document.fonts) {
    if (f.status === 'loaded') loadedFonts.push(f.family.replace(/["']/g, ''));
    else if (f.status === 'error') failedFonts.push(f.family.replace(/["']/g, ''));
  }

  const toHex = ({ r, g, b }) => '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const bodyBgObj = effectiveBg(document.body).bg;
  const bgLum = lum(bodyBgObj);
  const bgDeltaRB = bodyBgObj.r - bodyBgObj.b;
  const bgMaxMin = Math.max(bodyBgObj.r, bodyBgObj.g, bodyBgObj.b) - Math.min(bodyBgObj.r, bodyBgObj.g, bodyBgObj.b);
  const bgTemp = bgLum < 0.18
    ? 'dark'
    : bgMaxMin <= 4 && bgLum >= 0.94
      ? 'pure-white'
      : bgDeltaRB >= 7 && bgLum >= 0.78
        ? 'warm-cream'
        : bgDeltaRB <= -7 && bgLum >= 0.78
          ? 'cool-light'
          : bgMaxMin >= 28
            ? 'chromatic'
            : 'neutral-light';
  const rootCs = getComputedStyle(document.documentElement);
  const accentRaw = (rootCs.getPropertyValue('--accent') || '').trim();
  const h1El = document.querySelector('h1');
  const h1Rect = h1El ? h1El.getBoundingClientRect() : null;
  const h1Text = h1El ? (h1El.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 80) : '';
  const heroLayout = !h1Rect
    ? 'none'
    : h1Rect.left > window.innerWidth * 0.2 && Math.abs((h1Rect.left + h1Rect.right) / 2 - window.innerWidth / 2) < 120
      ? 'centered'
      : h1Rect.width < window.innerWidth * 0.52 && h1Rect.left < window.innerWidth * 0.25
        ? 'left-column'
        : 'wide-display';
  const blankSections = [];
  for (const sec of document.querySelectorAll('section')) {
    const r = sec.getBoundingClientRect();
    if (r.height < 260) continue;
    const cs = getComputedStyle(sec);
    const hasMedia = sec.querySelectorAll('img, canvas, svg, video').length > 0;
    const txtLen = (sec.innerText || '').replace(/\\s+/g, '').length;
    if (parseFloat(cs.opacity) < 0.1 || (!hasMedia && txtLen < 4)) {
      blankSections.push({
        id: sec.id || String(sec.className || '').trim().split(/\\s+/)[0] || 'section',
        height: Math.round(r.height),
        opacity: Number(parseFloat(cs.opacity).toFixed(2)),
        textChars: txtLen,
      });
    }
  }
  const hiddenChildren = [...document.querySelectorAll('section [style*="opacity"], main [data-reveal], section [data-reveal]')].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 40 && r.height > 20 && parseFloat(getComputedStyle(el).opacity) < 0.1;
  }).length;
  const fingerprint = {
    bgHex: toHex(bodyBgObj),
    bgLum: Number(bgLum.toFixed(2)),
    bgTemp,
    accentToken: accentRaw || null,
    controlColors: (${viewportControlColors})(),
    displayFont: h1El ? getComputedStyle(h1El).fontFamily.split(',')[0].replace(/["']/g, '').trim() : null,
    bodyFont: getComputedStyle(document.body).fontFamily.split(',')[0].replace(/["']/g, '').trim(),
    heroLayout,
    h1Text,
    blankSections,
    stillHiddenCount: hiddenChildren,
  };

  return {
    fingerprint,
    desktop: {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      overflowPx: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
      scrollHeight: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight),
      h1Count: document.querySelectorAll('h1').length,
      sectionCount: document.querySelectorAll('section').length,
    },
    media: {
      imgTotal: imgs.length,
      imgBroken,
      imgMissingAlt,
      imgNoDimensions,
      inlineSvgCount: document.querySelectorAll('svg').length,
      canvasCount: document.querySelectorAll('canvas').length,
    },
    meta: {
      lang: document.documentElement.getAttribute('lang') || '',
      title: document.title || '',
      viewport: document.querySelector('meta[name="viewport"]')?.getAttribute('content') || '',
      description: Boolean(document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim()),
      favicon: Boolean(document.querySelector('link[rel*="icon"]')),
      themeColor: document.querySelector('meta[name="theme-color"]')?.getAttribute('content') || '',
      ogTitle: Boolean(document.querySelector('meta[property="og:title"]')?.getAttribute('content')?.trim()),
    },
    fonts: {
      loaded: [...new Set(loadedFonts)],
      failed: [...new Set(failedFonts)],
    },
    a11y: {
      controlsTotal: controls.length,
      missingAccessibleName: missingAccessibleName.slice(0, 10),
      hasFocusVisibleRule: hasStyleFocusVisible(),
    },
    contrastIssues,
  };
})()`;

const MOBILE_CHECK_FN = `(() => {
  const controls = [...document.querySelectorAll('a[href], button, [role="button"]')].filter((el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none';
  });
  const smallTargets = controls.filter((el) => {
    const r = el.getBoundingClientRect();
    return r.height < 36 || r.width < 36;
  }).length;
  return {
    innerWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    overflowPx: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
    smallTargets,
    controlColors: (${viewportControlColors})(),
  };
})()`;

const REDUCED_MOTION_CHECK_FN = `(() => {
  const nodes = [...document.querySelectorAll('main > *, section, h1, h2, h3')];
  const trapped = [];
  for (const el of nodes) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    if (parseFloat(cs.opacity) < 0.05) {
      const sel = el.tagName.toLowerCase() + (el.id ? '#' + el.id : el.className ? '.' + String(el.className).trim().split(/\\s+/)[0] : '');
      trapped.push(sel);
    }
  }
  return { trappedHiddenCount: trapped.length, sampleSelectors: trapped.slice(0, 10) };
})()`;

const userDataDir = mkdtempSync(join(tmpdir(), 'cwc-verify-chrome-'));
let proc;
let cdp;

try {
  const chromeBin = findChrome();
  const launched = await launchChrome(chromeBin, userDataDir);
  proc = launched.proc;
  cdp = createCdpClient(launched.wsUrl);
  await cdp.ready;

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];
  const reqUrls = new Map();

  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId: sid } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });

  cdp.on('Runtime.consoleAPICalled', (p, s) => {
    if (s !== sid || p.type !== 'error') return;
    const msg = (p.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
    if (msg) consoleErrors.push(msg.slice(0, 240));
  });
  cdp.on('Runtime.exceptionThrown', (p, s) => {
    if (s !== sid) return;
    pageErrors.push((p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || 'Unknown exception').slice(0, 240));
  });
  cdp.on('Network.requestWillBeSent', (p, s) => {
    if (s !== sid) return;
    reqUrls.set(p.requestId, { url: p.request.url, type: p.type });
  });
  cdp.on('Network.loadingFailed', (p, s) => {
    if (s !== sid || p.canceled) return;
    const info = reqUrls.get(p.requestId) || { url: '(unknown)', type: p.type || 'Other' };
    failedRequests.push({ ...info, reason: p.errorText || 'failed' });
  });

  await cdp.send('Page.enable', {}, sid);
  await cdp.send('Runtime.enable', {}, sid);
  await cdp.send('Network.enable', {}, sid);

  // 1. Desktop viewport (1440x900)
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }, sid);
  await cdp.send('Page.navigate', { url: targetUrl }, sid);
  await sleep(waitMs);
  await cdp.send('Runtime.evaluate', { expression: 'document.fonts && document.fonts.ready', awaitPromise: true }, sid);
  await sleep(250);

  const desktopShot = await cdp.send('Page.captureScreenshot', { format: 'png' }, sid);
  writeFileSync(join(outDir, 'desktop.png'), Buffer.from(desktopShot.data, 'base64'));

  // Sweep scroll slowly so IntersectionObserver reveals settle completely before full.png & DOM audit
  const totalHRes = await cdp.send(
    'Runtime.evaluate',
    {
      expression: `(async () => {
        const h = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
        for (let y = 0; y <= h; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 180)); }
        window.scrollTo(0, h);
        await new Promise((r) => setTimeout(r, 350));
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 850));
        return Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
      })()`,
      awaitPromise: true,
      returnByValue: true,
    },
    sid,
  );
  const fullHeight = Math.min(Number(totalHRes.result.value) || 900, 12000);
  const fullShot = await cdp.send(
    'Page.captureScreenshot',
    { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1440, height: fullHeight, scale: 1 } },
    sid,
  );
  writeFileSync(join(outDir, 'full.png'), Buffer.from(fullShot.data, 'base64'));

  const auditRes = await cdp.send('Runtime.evaluate', { expression: AUDIT_FN, returnByValue: true }, sid);
  const audit = auditRes.result.value;

  // 2. Mobile viewport (390x844 @2x)
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }, sid);
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true }, sid);
  await sleep(300);
  const mobileShot = await cdp.send('Page.captureScreenshot', { format: 'png' }, sid);
  writeFileSync(join(outDir, 'mobile.png'), Buffer.from(mobileShot.data, 'base64'));
  const mobileRes = await cdp.send('Runtime.evaluate', { expression: MOBILE_CHECK_FN, returnByValue: true }, sid);
  const mobile = mobileRes.result.value;

  // 3. Fresh load under prefers-reduced-motion: reduce
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }, sid);
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: false }, sid);
  await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }, sid);
  await cdp.send('Page.navigate', { url: targetUrl }, sid);
  await sleep(Math.min(waitMs, 900));
  const rmRes = await cdp.send('Runtime.evaluate', { expression: REDUCED_MOTION_CHECK_FN, returnByValue: true }, sid);
  const reducedMotion = rmRes.result.value;

  await cdp.send('Target.closeTarget', { targetId });

  const fontReqFailures = failedRequests.filter((r) => /fonts\.(googleapis|gstatic)\.com/i.test(r.url) || r.type === 'Font');
  const assetReqFailures = failedRequests.filter((r) => !fontReqFailures.includes(r));

  const hardErrors = [];
  const warnings = [];
  if (pageErrors.length) hardErrors.push(`pageErrors (${pageErrors.length})`);
  if (consoleErrors.length) hardErrors.push(`consoleErrors (${consoleErrors.length})`);
  if (assetReqFailures.length) hardErrors.push(`failedRequests (${assetReqFailures.length})`);
  if (audit.media.imgBroken.length) hardErrors.push(`brokenImages (${audit.media.imgBroken.length})`);
  if (audit.desktop.overflowPx > 2) hardErrors.push(`desktopOverflow (${audit.desktop.overflowPx}px)`);
  if (mobile.overflowPx > 2) hardErrors.push(`mobileOverflow (${mobile.overflowPx}px)`);
  if (reducedMotion.trappedHiddenCount > 0) hardErrors.push(`reducedMotionHidden (${reducedMotion.trappedHiddenCount})`);

  if (fontReqFailures.length) warnings.push(`externalFontLoadFailed (${fontReqFailures.length})`);
  if (audit.media.imgTotal === 0) warnings.push(`zeroImgElements (inlineSvg=${audit.media.inlineSvgCount}, canvas=${audit.media.canvasCount})`);
  if (audit.media.imgMissingAlt > 0) warnings.push(`imgMissingAlt (${audit.media.imgMissingAlt})`);
  if (audit.media.imgNoDimensions > 0) warnings.push(`imgNoDimensionsOrAspect (${audit.media.imgNoDimensions})`);
  if (audit.desktop.h1Count !== 1) warnings.push(`h1Count=${audit.desktop.h1Count}`);
  if (!audit.meta.lang) warnings.push('missingHtmlLang');
  if (!audit.meta.viewport) warnings.push('missingMetaViewport');
  if (!audit.meta.description) warnings.push('missingMetaDescription');
  if (!audit.meta.favicon) warnings.push('missingFavicon');
  if (!audit.a11y.hasFocusVisibleRule) warnings.push('noFocusVisibleRule');
  if (audit.a11y.missingAccessibleName.length) warnings.push(`missingAccessibleName (${audit.a11y.missingAccessibleName.length})`);
  if (audit.contrastIssues.length) warnings.push(`contrastIssues (${audit.contrastIssues.length})`);
  if (mobile.smallTargets > 0) warnings.push(`smallMobileTargets<36px (${mobile.smallTargets})`);
  if (audit.fingerprint.bgTemp === 'warm-cream') warnings.push(`warmCreamBgDrift (${audit.fingerprint.bgHex})`);
  if (audit.fingerprint.blankSections.length > 0) warnings.push(`blankSections (${audit.fingerprint.blankSections.length})`);
  if (audit.fingerprint.stillHiddenCount > 0) warnings.push(`stillHiddenAfterScroll (${audit.fingerprint.stillHiddenCount})`);

  const report = {
    url: targetUrl,
    outDir,
    screenshots: {
      desktop: join(outDir, 'desktop.png'),
      full: join(outDir, 'full.png'),
      mobile: join(outDir, 'mobile.png'),
    },
    errors: { consoleErrors, pageErrors, assetReqFailures, fontReqFailures },
    ...audit,
    mobile,
    reducedMotion,
    hardErrors,
    warnings,
  };
  writeFileSync(join(outDir, 'report.json'), JSON.stringify(report, null, 2));

  console.log(`\nVerify: ${targetUrl}`);
  console.log(`Output: ${outDir}`);
  console.log(`  desktop: ${audit.desktop.innerWidth}x900  scrollH=${audit.desktop.scrollHeight}px  overflow=${audit.desktop.overflowPx}px  h1=${audit.desktop.h1Count}`);
  console.log(`  mobile:  ${mobile.innerWidth}x844  overflow=${mobile.overflowPx}px  smallTargets(<36px)=${mobile.smallTargets}`);
  console.log(`  look:    bg=${audit.fingerprint.bgHex} (${audit.fingerprint.bgTemp})  declaredAccent=${audit.fingerprint.accentToken || 'n/a'}  hero=${audit.fingerprint.heroLayout}  display=${audit.fingerprint.displayFont || 'n/a'}`);
  console.log(`  media:   img=${audit.media.imgTotal} (broken=${audit.media.imgBroken.length})  svg=${audit.media.inlineSvgCount}  canvas=${audit.media.canvasCount}`);
  console.log(`  fonts:   loaded=[${audit.fonts.loaded.join(', ')}]`);
  console.log(`  reduced: trappedHidden=${reducedMotion.trappedHiddenCount}`);
  console.log(`  errors:  ${hardErrors.length ? hardErrors.join(', ') : 'none'}`);
  console.log(`  warns:   ${warnings.length ? warnings.join(', ') : 'none'}\n`);

  if (hardErrors.length) process.exitCode = 1;
} finally {
  if (cdp) {
    try { cdp.close(); } catch {}
  }
  if (proc && proc.exitCode === null) {
    await new Promise((done) => {
      const killer = setTimeout(() => {
        try { proc.kill('SIGKILL'); } catch {}
        done();
      }, 1500);
      proc.once('exit', () => { clearTimeout(killer); done(); });
      try { proc.kill('SIGTERM'); } catch { clearTimeout(killer); done(); }
    });
  }
  try {
    rmSync(userDataDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
  } catch {}
}
