(function(root){
  "use strict";
  if(root.parent===root)return;
  try{
    if(typeof root.parent.ImmersaGameAudioContext!=="function")return;
    const Native=root.AudioContext||root.webkitAudioContext;
    if(!Native)return;
    function ImmersaGameAudioContext(...args){
      // A game may open independently: fall back to its own native context in that case.
      return root.parent.ImmersaGameAudioContext(root)||new Native(...args);
    }
    ImmersaGameAudioContext.prototype=Native.prototype;
    root.AudioContext=ImmersaGameAudioContext;
    if(root.webkitAudioContext)root.webkitAudioContext=ImmersaGameAudioContext;
  }catch(error){console.warn("[game] shared audio:",error);}
})(window);
