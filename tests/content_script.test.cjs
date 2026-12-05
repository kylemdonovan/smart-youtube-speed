const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const content = readFileSync(path.join(__dirname, "../ytfirefoxextension/content_script.js"), "utf8");

function start() {
  const video = { playbackRate: 1 };
  let onMessage;
  let onMutation;
  let finishReading;
  const settings = new Promise(resolve => { finishReading = resolve; });
  vm.runInNewContext(content, {
    browser: {
      storage: { local: { get: () => settings } },
      runtime: { onMessage: { addListener: listener => { onMessage = listener; } } },
    },
    console: { log() {} },
    document: {
      documentElement: {}, readyState: "complete",
      querySelector: selector => selector === "video" ? video : null,
      querySelectorAll: () => [],
    },
    MutationObserver: class {
      constructor(callback) { onMutation = callback; }
      observe() {}
    },
  });
  return {
    video,
    update: videoSpeed => onMessage({ type: "SETTINGS_UPDATED", settings: { videoSpeed } }),
    mutate: () => onMutation(),
    async initial(videoSpeed) {
      finishReading({ videoSpeed });
      await settings;
    },
  };
}

test("popup changes survive later DOM mutations and YouTube playback changes", async () => {
  const session = start();
  await session.initial("1.25");
  session.update("1.75");
  assert.equal(session.video.playbackRate, 1.75);
  session.mutate();
  assert.equal(session.video.playbackRate, 1.75);
  session.video.playbackRate = 1;
  session.video.onratechange();
  assert.equal(session.video.playbackRate, 1.75);
});

test("an update received during initial settings loading wins", async () => {
  const session = start();
  session.update("1.75");
  await session.initial("1.25");
  assert.equal(session.video.playbackRate, 1.75);
});

test("manifest icon paths resolve in the unpacked extension", () => {
  const root = path.join(__dirname, "../ytfirefoxextension");
  const manifest = JSON.parse(readFileSync(path.join(root, "manifest.json"), "utf8"));
  for (const icon of [...Object.values(manifest.icons), ...Object.values(manifest.browser_action.default_icon)]) {
    assert.ok(readFileSync(path.join(root, icon)).length);
  }
});
