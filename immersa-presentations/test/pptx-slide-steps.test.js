const test = require('node:test');
const assert = require('node:assert/strict');
const steps = require('../public/shared/slide-steps');
const {createGuestSlideReader}=require('../live-guest-slides');
const slide = {id:'slide-001', src:'slides/slide-001.jpg', thumb:'thumbs/slide-001.jpg', animationSteps:[{src:'slides/slide-001-step-001.jpg'},{src:'slides/slide-001-step-002.jpg'}]};
test('reveal states keep the logical slide and advance and reverse across boundaries', () => {
  const counts = [3,1,2];
  let state = {index:0,step:0};
  const visited = [];
  for (let i=0;i<6;i++) {
    state = steps.navigate(state.index,state.step,counts,1);
    visited.push(state);
  }
  assert.deepEqual(visited,[{index:0,step:1},{index:0,step:2},{index:1,step:0},{index:2,step:0},{index:2,step:1},{index:2,step:1}]);
  assert.deepEqual(steps.navigate(1,0,counts,-1),{index:0,step:2});
  assert.deepEqual(steps.navigate(0,0,counts,-1),{index:0,step:0});
  assert.deepEqual(steps.navigate(0,2,counts,1,[0,2]),{index:2,step:0});
  assert.deepEqual(steps.navigate(2,0,counts,-1,[0,2]),{index:0,step:2});
});
test('localized decks keep a common click sequence and shorter variants hold the last image', () => {
  assert.deepEqual(steps.counts([slide,{}],[{},slide]),[3,3]);
  assert.equal(steps.asset(slide,8).src,'slides/slide-001-step-002.jpg');
  assert.equal(steps.asset(slide,0).src,slide.src);
  assert.equal(steps.asset({src:'a'},2).src,'a');
  assert.equal(steps.asset(slide,1).id,slide.id);
});
test('guest receives the live state, not the presenter preview state', async () => {
  const reader=createGuestSlideReader({getSession:()=>({liveSlideIndex:0,liveStepIndex:1,presenterStepIndex:2}),readManifest:async()=>({slides:[slide]})});
  assert.equal((await reader({deckId:'demo',sessionId:'test'})).src,'/decks/demo/slides/slide-001-step-001.jpg');
});
