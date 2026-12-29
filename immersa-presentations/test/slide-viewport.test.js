const test = require("node:test");
const assert = require("node:assert/strict");
const { normalize, geometry, normal } = require("../public/shared/slide-viewport");

test("a live viewport only accepts finite coordinates and keeps the crop within the slide", () => {
  assert.equal(normalize({ scale: 2, x: "0.5", y: 0.5 }), null);
  assert.equal(normalize({ scale: Infinity, x: 0.5, y: 0.5 }), null);
  assert.deepEqual(normalize({ scale: 0.5, x: 0, y: 1 }), normal);
  assert.deepEqual(normalize({ scale: 2, x: 0, y: 1 }), { scale: 2, x: 0.25, y: 0.75 });
  assert.equal(normalize({ scale: 10, x: 0.5, y: 0.5 }).scale, 3);
});

test("a tall phone and a wide screen crop the same part of the slide", () => {
  const view = normalize({ scale: 2, x: 0.75, y: 0.25 });
  for (const [width, height] of [[360, 800], [1920, 1080], [2000, 900]]) {
    const crop = geometry(view, width, height, 1600, 900);
    const [top, right, bottom, left] = crop.insets;
    assert.equal(top - crop.top, 0);
    assert.equal(right - crop.left, 0);
    assert.ok(Math.abs((left - crop.left) / crop.width - 0.5) < 1e-10);
    assert.ok(Math.abs((bottom - crop.top) / crop.height - 0.5) < 1e-10);
    assert.equal(crop.dx, -crop.width / 2);
    assert.equal(crop.dy, crop.height / 2);
  }
});

test("Screen fills a wide output only when zooming a portrait slide", () => {
  const dimensions = [1920, 1080, 900, 1600];
  const view = normalize({ scale: 2, x: 0.5, y: 0.5 });
  const fit = geometry(view, ...dimensions);
  const filled = geometry(view, ...dimensions, true);
  assert.deepEqual(filled.clip, { x: 0, y: 0, width: 1920, height: 1080 });
  assert.equal(fit.width * filled.scale / view.scale, 1920);
  assert.equal(filled.dy, 0);
  assert.deepEqual(geometry(normal, ...dimensions, true), geometry(normal, ...dimensions));
  assert.deepEqual(geometry(view, 1920, 1080, 1600, 900, true), geometry(view, 1920, 1080, 1600, 900));

  for (const position of [0, 1]) {
    const edge = normalize({ scale: 2, x: position, y: position });
    const { insets } = geometry(edge, ...dimensions, true);
    const [verticalInset, horizontalInset] = position ? [2, 1] : [0, 3];
    assert.ok(Math.abs(insets[verticalInset]) < 1e-9);
    assert.ok(Math.abs(insets[horizontalInset] - fit.left) < 1e-9);
  }
});
