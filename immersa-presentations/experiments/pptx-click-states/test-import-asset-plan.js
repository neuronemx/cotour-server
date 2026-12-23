"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { importAssetPlan, slideStepCount, resolveSlideStep } = require("./import-asset-plan.js");
const plan = { schema: 1, pageCount: 7, slides: [
  { slide: 1, states: [{ page: 1, step: 0 }] },
  { slide: 2, states: [{ page: 2, step: 0 }, { page: 3, step: 1 }, { page: 4, step: 2 }] },
  { slide: 3, states: [{ page: 5, step: 0 }, { page: 6, step: 1 }, { page: 7, step: 2 }] }
]};
test("only logical slides receive IDs, preserving stable slide asset names", () => {
  const { slides, assets } = importAssetPlan(plan, 7, 7);
  assert.deepEqual(slides.map(x => x.id), ["slide-001", "slide-002", "slide-003"]);
  assert.equal(slides[0].animationSteps, undefined);
  assert.equal(slides[0].thumb, "thumbs/slide-001.jpg");
  assert.equal(slides[1].src, "slides/slide-002.jpg");
  assert.equal(slides[1].thumb, "thumbs/slide-002-step-002.jpg");
  assert.equal(slides[2].thumb, "thumbs/slide-003-step-002.jpg");
  assert.equal(slides[1].animationSteps[1].src, "slides/slide-002-step-002.jpg");
  assert.equal(slides[2].src, "slides/slide-003.jpg");
  assert.equal(new Set(assets.map(a => a.fileName)).size, 7);
  assert.deepEqual(assets.map(a => a.page), [1,2,3,4,5,6,7]);
});
test("old static slides and mismatched step indices safely resolve", () => {
  const { slides } = importAssetPlan(plan, 7, 7);
  assert.equal(slideStepCount(slides[0]), 1);
  assert.equal(slideStepCount(slides[1]), 3);
  assert.equal(resolveSlideStep(slides[0], 99).src, "slides/slide-001.jpg");
  assert.equal(resolveSlideStep(slides[1], -9).src, "slides/slide-002.jpg");
  assert.equal(resolveSlideStep(slides[1], 1).src, "slides/slide-002-step-001.jpg");
  assert.equal(resolveSlideStep(slides[1], 9).src, "slides/slide-002-step-002.jpg");
});
test("refuses any inconsistent renderer output rather than misassigning assets", () => {
  assert.throws(() => importAssetPlan(plan, 6, 7), /count/);
  assert.throws(() => importAssetPlan(plan, 7, 8), /count/);
  const malformed = structuredClone(plan);
  malformed.slides[1].states[1].page = 6;
  assert.throws(() => importAssetPlan(malformed, 7, 7), /order/);
  const missing = structuredClone(plan);
  missing.slides[2].states.pop();
  assert.throws(() => importAssetPlan(missing, 7, 7), /Incomplete/);
});
