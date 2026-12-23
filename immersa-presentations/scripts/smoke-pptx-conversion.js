"use strict";

// Run in the final runtime image: verifies binaries, Python dependencies and
// the real image conversion path without touching existing Deck data.
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

async function main() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "immersa-pptx-smoke-"));
  try {
    process.env.IMMERSA_DATA_DIR = path.join(root, "data");
    process.env.IMMERSA_PPTX_CLICK_STATES = "true";
    const { convertDeckPptx } = require("../pdf-upload-support");
    const fixtureDir = path.join(__dirname, "../experiments/pptx-click-states");
    const mixedPath = path.join(root, "mixed.pptx");
    execFileSync("python3", [path.join(fixtureDir, "mixed_fixture.py"), mixedPath]);
    for (const [name, pptxPath, expectedSteps] of [
      ["original", path.join(fixtureDir, "fixture.pptx"), [3, 3, 0, 0]],
      ["mixed", mixedPath, [3, 3, 1, 0]]
    ]) {
      const deckDir = path.join(root, name);
      const manifest = await convertDeckPptx({ deckDir, pptxPath, manifest: { deckId: "smoke" } });
      assert.equal(manifest.slides.length, 4);
      assert.deepEqual(manifest.slides.map(slide => slide.animationSteps?.length || 0), expectedSteps);
      assert.equal(manifest.conversion.clickStates.frames, 4 + expectedSteps.reduce((a, b) => a + b, 0));
      assert.equal(manifest.slides[0].src, "slides/slide-001.jpg");
      assert.equal(manifest.slides[0].thumb, "thumbs/slide-001-step-003.jpg");
      assert.equal(manifest.slides[1].thumb, "thumbs/slide-002-step-003.jpg");
      assert.equal(manifest.slides[2].thumb, expectedSteps[2] ? "thumbs/slide-003-step-001.jpg" : "thumbs/slide-003.jpg");
      for (const slide of manifest.slides) {
        for (const state of [slide, ...(slide.animationSteps || [])]) {
          for (const name of [state.src, state.thumb]) {
            assert.ok((await fs.stat(path.join(deckDir, name))).size > 0);
          }
        }
      }
      console.log(`PPTX conversion smoke (${name}): 4 logical slides, ${manifest.conversion.clickStates.frames} frames and final-state thumbnails`);
    }
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
