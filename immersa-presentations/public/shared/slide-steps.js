(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ImmersaSlideSteps = api;
})(typeof window === "undefined" ? globalThis : window, function () {
  const count = slide => 1 + (Array.isArray(slide?.animationSteps) ? slide.animationSteps.length : 0);
  const clamp = (step, total) => Math.max(0, Math.min(Number.isInteger(step) ? step : 0, Math.max(0, total - 1)));
  const asset = (slide, step) => {
    const index = clamp(step, count(slide));
    return index ? { ...slide, ...slide.animationSteps[index - 1] } : slide;
  };
  const counts = (slides, english) => slides.map((slide, index) => Math.max(count(slide), count(english?.[index])));
  const navigate = (index, step, totals, direction, visible) => {
    const list = visible || totals.map((_, i) => i);
    const total = totals[index] || 1;
    step = clamp(step, total);
    if (direction > 0 && step < total - 1) return { index, step: step + 1 };
    if (direction < 0 && step > 0) return { index, step: step - 1 };
    const next = direction > 0 ? list.find(i => i > index) : [...list].reverse().find(i => i < index);
    return next === undefined ? { index, step } : { index: next, step: direction < 0 ? (totals[next] || 1) - 1 : 0 };
  };
  return { count, clamp, asset, counts, navigate };
});
