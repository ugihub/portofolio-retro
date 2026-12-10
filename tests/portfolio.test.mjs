import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const rootDir = path.resolve(import.meta.dirname, '..');

test('PORTFOLIO_DATA references valid existing files, 3 projects (logo covers), org ILBBEC, 2 certs, and 4 bento moments', () => {
  const data = require(path.join(rootDir, 'js', 'data.js'));

  assert.equal(data.PROFILE.name, 'Sri Ayu Yunita');
  assert.equal(data.PROFILE.email, 'sriayuyunita990@gmail.com');
  assert.equal(data.PROFILE.linkedin, 'https://www.linkedin.com/in/sri-ayu-yunita/');
  assert.equal(data.PROFILE.instagram, 'https://www.instagram.com/s_ayyunittaa');
  assert.equal(data.PROFILE.cvPath, 'assets/cv/CV_SriAyuYunita.pdf');
  assert.ok(fs.existsSync(path.join(rootDir, data.PROFILE.cvPath)), 'Missing CV PDF file');

  assert.equal(data.PROJECTS.length, 3);
  const asparking = data.PROJECTS.find((p) => p.id === 'asparking');
  assert.equal(asparking.cover, 'assets/WhatsApp Image 2026-12-09 at 09.59.07 (3).jpeg');

  const himajas = data.PROJECTS.find((p) => p.id === 'himajas');
  assert.equal(himajas.liveUrl, 'https://himajas.netlify.app/');
  assert.equal(himajas.cover, 'assets/himajas/logo-card.jpg');

  assert.equal(data.ORGANIZATION.id, 'ilbbec');
  assert.equal(data.ORGANIZATION.gallery.length, 3);
  assert.equal(data.CERTIFICATES.length, 2);

  assert.equal(data.MOMENTS.length, 4);
  assert.deepEqual(
    data.MOMENTS.map((m) => m.bentoSlot),
    ['tall-1', 'tall-2', 'wide-1', 'wide-2']
  );

  const referencedPaths = new Set([
    data.HERO_PORTRAIT.src,
    data.ABOUT_BG_PHOTO.src,
    data.ABOUT_PORTRAIT.src,
    ...data.PROJECTS.flatMap((p) => [p.cover, ...p.gallery.map((g) => g.src)]),
    data.ORGANIZATION.cover,
    ...data.ORGANIZATION.gallery.map((g) => g.src),
    ...data.CERTIFICATES.map((c) => c.src),
    ...data.MOMENTS.map((m) => m.src),
  ]);

  for (const relPath of referencedPaths) {
    assert.ok(relPath.startsWith('assets/'), `Expected assets/ prefix for ${relPath}`);
    const fullPath = path.join(rootDir, relPath);
    assert.ok(fs.existsSync(fullPath), `Missing file on disk: ${relPath}`);
  }
});

function flattenKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const nextKey = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...flattenKeys(v, nextKey));
    } else {
      keys.push([nextKey, v]);
    }
  }
  return keys;
}

test('I18N_DICT has complete ID and EN parity with non-empty values and safe translate fallback', () => {
  const i18n = require(path.join(rootDir, 'js', 'i18n.js'));
  const data = require(path.join(rootDir, 'js', 'data.js'));

  assert.equal(i18n.DEFAULT_LANG, 'id');
  assert.equal(i18n.getSavedLang(), 'id');

  const idEntries = flattenKeys(i18n.I18N_DICT.id);
  const enEntries = flattenKeys(i18n.I18N_DICT.en);
  const idMap = new Map(idEntries);
  const enMap = new Map(enEntries);

  assert.deepEqual([...idMap.keys()].sort(), [...enMap.keys()].sort());

  for (const [key, val] of [...idEntries, ...enEntries]) {
    if (Array.isArray(val)) {
      assert.ok(val.length > 0, `Empty array for ${key}`);
      for (const item of val) {
        assert.equal(typeof item, 'string');
        assert.ok(item.trim().length > 0, `Empty array string in ${key}`);
      }
    } else {
      assert.equal(typeof val, 'string', `Expected string for ${key}`);
      assert.ok(val.trim().length > 0, `Empty string for ${key}`);
    }
  }

  for (const project of [...data.PROJECTS, data.ORGANIZATION]) {
    for (const lang of ['id', 'en']) {
      for (const field of ['title', 'role', 'period', 'ribbon', 'summary', 'impact', 'deliverables']) {
        const val = i18n.translate(`projects.items.${project.id}.${field}`, lang);
        assert.notEqual(val, `projects.items.${project.id}.${field}`, `Missing ${project.id}.${field} in ${lang}`);
      }
      for (const item of project.gallery) {
        const cap = i18n.translate(item.captionKey, lang);
        assert.notEqual(cap, item.captionKey, `Missing caption ${item.captionKey} in ${lang}`);
      }
    }
  }

  assert.equal(i18n.translate('unknown.nonexistent.key', 'en'), 'unknown.nonexistent.key');
});

test('CSS custom properties referenced in layout.css and components.css are defined in tokens.css', () => {
  const tokensCss = fs.readFileSync(path.join(rootDir, 'css', 'tokens.css'), 'utf8');
  const definedVars = new Set([...tokensCss.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map((m) => m[1]));

  for (const file of ['layout.css', 'components.css']) {
    const content = fs.readFileSync(path.join(rootDir, 'css', file), 'utf8');
    const usedVars = [...content.matchAll(/var\((--[a-z0-9-]+)\)/gi)].map((m) => m[1]);
    for (const v of usedVars) {
      assert.ok(definedVars.has(v), `Undefined CSS custom property ${v} in css/${file}`);
    }
  }
});

test('every data-i18n* key in index.html exists in both ID and EN dictionaries', () => {
  const i18n = require(path.join(rootDir, 'js', 'i18n.js'));
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const keys = [...html.matchAll(/data-i18n(?:-[a-z]+)?="([^"]+)"/g)].map((m) => m[1]);

  assert.ok(keys.length > 10, 'Expected data-i18n keys in index.html');
  for (const key of keys) {
    for (const lang of ['id', 'en']) {
      const value = i18n.translate(key, lang);
      assert.notEqual(value, key, `Missing i18n key "${key}" for lang "${lang}"`);
    }
  }
});

test('navbar anchor click animates scroll across multiple frames even if prefers-reduced-motion is set', async () => {
  const vm = await import('node:vm');
  const data = require(path.join(rootDir, 'js', 'data.js'));
  const i18n = require(path.join(rootDir, 'js', 'i18n.js'));
  const mainCode = fs.readFileSync(path.join(rootDir, 'js', 'main.js'), 'utf8');

  const scrollCalls = [];
  const rafQueue = [];
  let docClickHandler = null;

  const targetSection = {
    getBoundingClientRect: () => ({ top: 1200 }),
  };

  const mockLink = {
    getAttribute: (name) => (name === 'href' ? '#about' : null),
  };

  const fakeWindow = {
    scrollY: 0,
    pageYOffset: 0,
    matchMedia: () => ({ matches: true }),
    scrollTo: (_x, y) => {
      scrollCalls.push(y);
      fakeWindow.scrollY = y;
    },
    requestAnimationFrame: (cb) => {
      rafQueue.push(cb);
      return rafQueue.length;
    },
    cancelAnimationFrame: () => {},
  };

  const noopNode = () => ({
    hidden: true,
    style: {},
    classList: { toggle: () => {}, add: () => {}, remove: () => {} },
    setAttribute: () => {},
    getAttribute: () => null,
    addEventListener: () => {},
    appendChild: () => {},
    querySelector: () => null,
    offsetHeight: 72,
    getBoundingClientRect: () => ({ top: 0, width: 300 }),
  });

  const fakeDoc = {
    readyState: 'complete',
    documentElement: { lang: 'id', scrollTop: 0 },
    body: { classList: { toggle: () => {} } },
    title: '',
    getElementById: (id) => (id === 'site-header' ? { offsetHeight: 72 } : noopNode()),
    querySelector: (sel) => (sel === '#about' ? targetSection : null),
    querySelectorAll: () => [],
    createElement: () => noopNode(),
    addEventListener: (evt, fn) => {
      if (evt === 'click') docClickHandler = fn;
    },
  };

  const ctx = vm.createContext({
    PORTFOLIO_DATA: data,
    I18N_TOOLS: i18n,
    window: fakeWindow,
    document: fakeDoc,
    encodeURI,
    Math,
    Array,
    Boolean,
    setTimeout,
    clearTimeout,
  });
  ctx.globalThis = ctx;

  vm.runInContext(mainCode, ctx);
  assert.ok(typeof docClickHandler === 'function', 'Expected document click handler');

  let prevented = false;
  docClickHandler({
    target: { closest: () => mockLink },
    preventDefault: () => { prevented = true; },
  });

  assert.equal(prevented, true);
  assert.equal(rafQueue.length, 1);

  // Step through animation timestamps
  rafQueue.shift()(0);
  rafQueue.shift()(350);
  rafQueue.shift()(800);
  while (rafQueue.length > 0) {
    rafQueue.shift()(1500);
  }

  assert.ok(scrollCalls.length >= 3, `Expected multi-frame scroll animation, got ${scrollCalls.length}`);
  assert.ok(scrollCalls[1] > 0 && scrollCalls[1] < scrollCalls[scrollCalls.length - 1]);
  assert.equal(scrollCalls[scrollCalls.length - 1], 1116);
});

test('mobile drawer animates open, slides clicked link right, closes drawer, then scrolls', async () => {
  const vm = await import('node:vm');
  const data = require(path.join(rootDir, 'js', 'data.js'));
  const i18n = require(path.join(rootDir, 'js', 'i18n.js'));
  const mainCode = fs.readFileSync(path.join(rootDir, 'js', 'main.js'), 'utf8');

  function makeClassList(initial = []) {
    const set = new Set(initial);
    return {
      add: (c) => set.add(c),
      remove: (c) => set.delete(c),
      toggle: (c, force) => (force ? set.add(c) : set.delete(c)),
      contains: (c) => set.has(c),
    };
  }

  function makeEl(id = '', href = null) {
    const listeners = {};
    const attrs = { 'aria-hidden': 'true' };
    if (href) attrs.href = href;
    return {
      id,
      hidden: false,
      style: {},
      classList: makeClassList(),
      setAttribute: (k, v) => { attrs[k] = String(v); },
      getAttribute: (k) => (k in attrs ? attrs[k] : null),
      hasAttribute: (k) => k in attrs,
      addEventListener: (evt, fn) => { listeners[evt] = fn; },
      trigger: (evt, arg = {}) => listeners[evt] && listeners[evt](arg),
      focus: () => {},
      appendChild: () => {},
      querySelector: () => null,
      offsetHeight: 72,
      getBoundingClientRect: () => ({ top: 900, width: 300 }),
    };
  }

  const drawer = makeEl('mobile-drawer');
  const openBtn = makeEl('mobile-menu-open');
  const closeBtn = makeEl('mobile-menu-close');
  const navLink = makeEl('nav-projects', '#projects');
  const timers = [];
  const rafQueue = [];
  const scrollCalls = [];

  const fakeWindow = {
    scrollY: 0,
    pageYOffset: 0,
    scrollTo: (_x, y) => { scrollCalls.push(y); },
    requestAnimationFrame: (cb) => { rafQueue.push(cb); return rafQueue.length; },
    cancelAnimationFrame: () => {},
  };

  const fakeDoc = {
    readyState: 'complete',
    documentElement: { lang: 'id', scrollTop: 0 },
    body: { classList: makeClassList() },
    title: '',
    getElementById: (id) => {
      if (id === 'mobile-drawer') return drawer;
      if (id === 'mobile-menu-open') return openBtn;
      if (id === 'mobile-menu-close') return closeBtn;
      if (id === 'project-modal' || id === 'lightbox-modal') {
        const m = makeEl(id);
        m.hidden = true;
        return m;
      }
      if (id === 'site-header') return { offsetHeight: 68 };
      return makeEl(id);
    },
    querySelector: (sel) => (sel === '#projects' ? makeEl('projects') : null),
    querySelectorAll: (sel) => (sel === '[data-mobile-link]' ? [navLink] : []),
    createElement: () => makeEl(),
    addEventListener: () => {},
  };

  const ctx = vm.createContext({
    PORTFOLIO_DATA: data,
    I18N_TOOLS: i18n,
    window: fakeWindow,
    document: fakeDoc,
    encodeURI,
    Math,
    Array,
    Boolean,
    setTimeout: (fn, ms) => { timers.push({ fn, ms }); return timers.length; },
    clearTimeout: () => {},
  });
  ctx.globalThis = ctx;
  vm.runInContext(mainCode, ctx);

  openBtn.trigger('click');
  assert.equal(drawer.classList.contains('is-open'), true);
  assert.equal(drawer.getAttribute('aria-hidden'), 'false');

  let prevented = false;
  navLink.trigger('click', { preventDefault: () => { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(navLink.classList.contains('is-navigating'), true);
  assert.equal(drawer.classList.contains('is-leaving'), true);
  assert.equal(rafQueue.length, 0);

  // Step 1: 240ms closes drawer before scrolling starts
  timers.find((t) => t.ms === 240).fn();
  assert.equal(drawer.classList.contains('is-open'), false);
  assert.equal(rafQueue.length, 0);

  // Step 2: 430ms triggers smooth scroll
  timers.find((t) => t.ms === 430).fn();
  assert.equal(navLink.classList.contains('is-navigating'), false);
  assert.equal(rafQueue.length, 1);
  rafQueue.shift()(0);
  while (rafQueue.length > 0) rafQueue.shift()(1500);
  assert.ok(scrollCalls.length >= 2);
});

test('SEO metadata, Open Graph WhatsApp share image, robots.txt, and sitemap.xml are valid', () => {
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  assert.ok(fs.existsSync(path.join(rootDir, 'og-share.jpg')), 'Missing og-share.jpg');
  assert.ok(fs.statSync(path.join(rootDir, 'og-share.jpg')).size < 300 * 1024, 'og-share.jpg must be < 300KB for WhatsApp');
  assert.ok(fs.existsSync(path.join(rootDir, 'robots.txt')), 'Missing robots.txt');
  assert.ok(fs.existsSync(path.join(rootDir, 'sitemap.xml')), 'Missing sitemap.xml');

  assert.match(html, /<link rel="canonical" href="https:\/\/[^"]+"/);
  assert.match(html, /<meta property="og:image" content="https:\/\/[^"]+\/og-share\.jpg"/);
  assert.match(html, /<meta property="og:description" content="[^"]+"/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
  assert.match(html, /<script type="application\/ld\+json">/);
});
