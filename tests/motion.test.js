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

test('hero drift only schedules work while a hero is near the viewport', () => {
  const listeners = {};
  const frames = new Map();
  const properties = new Map();
  let nextFrame = 0;
  let observer;
  let measurements = 0;
  const image = {
    parentElement: {
      getBoundingClientRect() {
        measurements++;
        return { top: 0, bottom: 400, height: 400 };
      },
    },
    style: { setProperty(name, value) { properties.set(name, value); } },
  };
  class IntersectionObserver {
    constructor(callback) { this.callback = callback; observer = this; }
    observe(target) { assert.equal(target, image); }
  }
  const document = {
    querySelector() { return null; },
    querySelectorAll(selector) {
      return selector === '.portal-hero__image' ? [image] : [];
    },
  };
  const window = {
    IntersectionObserver,
    innerHeight: 800,
    matchMedia() { return { matches: false }; },
    addEventListener(name, callback) { listeners[name] = callback; },
    requestAnimationFrame(callback) { frames.set(++nextFrame, callback); return nextFrame; },
    cancelAnimationFrame(id) { frames.delete(id); },
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../public/js/motion.js'), 'utf8'), {
    window, document, IntersectionObserver,
  });

  listeners.scroll();
  assert.equal(frames.size, 0);
  observer.callback([{ target: image, isIntersecting: true }]);
  listeners.scroll();
  listeners.resize();
  assert.equal(frames.size, 1);
  const [id, callback] = frames.entries().next().value;
  frames.delete(id);
  callback();
  assert.equal(measurements, 1);
  assert.equal(properties.get('--hero-drift'), '6.00px');

  listeners.scroll();
  observer.callback([{ target: image, isIntersecting: false }]);
  listeners.scroll();
  assert.equal(frames.size, 0);
  assert.equal(measurements, 1);
});
