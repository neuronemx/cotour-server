"use strict";

// Adapter between the click-state extractor and IMMERSA's
// LibreOffice -> PDF -> JPEG import pipeline.
const MAX_STATES = 300;

function requireStateManifest(manifest, fullCount, thumbCount) {
  if (!manifest || manifest.schema !== 1 || !Array.isArray(manifest.slides) ||
      !Number.isInteger(manifest.pageCount) || manifest.pageCount < 1 || manifest.pageCount > MAX_STATES ||
      manifest.pageCount !== fullCount || manifest.pageCount !== thumbCount || !manifest.slides.length) {
    throw new Error("Rendered frame count does not match the click-state manifest");
  }
  let expectedPage = 1;
  manifest.slides.forEach((slide, index) => {
    if (slide.slide !== index + 1 || !Array.isArray(slide.states) || !slide.states.length) {
      throw new Error("Invalid logical slide sequence");
    }
    slide.states.forEach((state, step) => {
      if (state.step !== step || state.page !== expectedPage) {
        throw new Error("Invalid click-state frame order");
      }
      expectedPage += 1;
    });
  });
  if (expectedPage - 1 !== manifest.pageCount) throw new Error("Incomplete click-state manifest");
}

function importAssetPlan(manifest, fullCount, thumbCount) {
  requireStateManifest(manifest, fullCount, thumbCount);
  const assets = [];
  const slides = manifest.slides.map((slide, index) => {
    const id = "slide-" + String(index + 1).padStart(3, "0");
    const states = slide.states.map(({page,step}) => {
      const name = id + (step === 0 ? "" : "-step-" + String(step).padStart(3, "0")) + ".jpg";
      const asset = {page, step, fileName: name, src: "slides/" + name, thumb: "thumbs/" + name};
      assets.push(asset);
      return { src: asset.src, thumb: asset.thumb };
    });
    return {
      id,
      src: states[0].src,
      // The thumbnail advertises the complete logical slide; src remains step zero.
      thumb: states[states.length - 1].thumb,
      title: "Slide " + (index + 1),
      ...(states.length > 1 ? { animationSteps: states.slice(1) } : {})
    };
  });
  return { slides, assets };
}

function slideStepCount(slide) {
  return 1 + (Array.isArray(slide?.animationSteps) ? slide.animationSteps.length : 0);
}

function resolveSlideStep(slide, stepIndex) {
  if (!slide) return null;
  const index = Math.max(0, Math.min(Number.isInteger(stepIndex) ? stepIndex : 0, slideStepCount(slide) - 1));
  return index ? slide.animationSteps[index - 1] : { src: slide.src, thumb: slide.thumb };
}

module.exports = { importAssetPlan, requireStateManifest, slideStepCount, resolveSlideStep };
