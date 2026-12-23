const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

test('card pointer updates use the latest position once per frame and cancel on leave', () => {
  const handlers = {};
  const properties = new Map();
  const frames = new Map();
  let nextFrame = 0;
  const card = {
    addEventListener(name, handler) { handlers[name] = handler; },
    getBoundingClientRect() { return { left: 10, top: 20 }; },
    style: {
      setProperty(name, value) { properties.set(name, value); },
      removeProperty(name) { properties.delete(name); },
    },
  };
  const document = {
    querySelector() { return null; },
    querySelectorAll(selector) {
      return selector === '.service-card, .pricing-card, .cap-card' ? [card] : [];
    },
  };
  const window = {
    matchMedia(query) { return { matches: query === '(pointer: fine)' }; },
    requestAnimationFrame(callback) { frames.set(++nextFrame, callback); return nextFrame; },
    cancelAnimationFrame(id) { frames.delete(id); },
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../public/js/motion.js'), 'utf8'), { window, document });

  handlers.pointermove({ clientX: 30, clientY: 40 });
  handlers.pointermove({ clientX: 55, clientY: 75 });
  assert.equal(frames.size, 1);
  const [id, callback] = frames.entries().next().value;
  frames.delete(id);
  callback();
  assert.equal(properties.get('--pointer-x'), '45px');
  assert.equal(properties.get('--pointer-y'), '55px');

  handlers.pointermove({ clientX: 70, clientY: 80 });
  handlers.pointerleave();
  assert.equal(frames.size, 0);
  assert.equal(properties.size, 0);
});

test('portal hero images do not register scroll or resize animation work', () => {
  const listeners = {};
  const image = {};
  const document = {
    querySelector() { return null; },
    querySelectorAll(selector) {
      return selector === '.portal-hero__image' ? [image] : [];
    },
  };
  const window = {
    matchMedia() { return { matches: false }; },
    addEventListener(name, callback) { listeners[name] = callback; },
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../public/js/motion.js'), 'utf8'), { window, document });
  assert.equal(listeners.scroll, undefined);
  assert.equal(listeners.resize, undefined);
});

test('content is not hidden or repositioned by scroll reveal setup', () => {
  let observed = false;
  const document = {
    querySelector() { return null; },
    querySelectorAll() { return []; },
  };
  const window = {
    matchMedia() { return { matches: false }; },
    IntersectionObserver: class { constructor() { observed = true; } },
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../public/js/motion.js'), 'utf8'), { window, document });
  assert.equal(observed, false);
});
