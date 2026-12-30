# Immersa RUSH · Levels 1–3
The renderer adapts Arturo's supplied Nivel 1 v07 and Nivel 2 v02 and Nivel 3 v01 HTML. The same renderer, iframe and room survive the transition. Level 2 uses the supplied Glaciar geometry, colors, snow, narrower gates, faster speed and audio; the supplied celebration applies to all levels. Level 3 retains the floating city, cloud sea and final fireworks, uses Level 2 speed, and animates gates starting with the fourth; the final two successful checkpoints are gold. One shared position function controls rendering and collision. The local textures are shared. Only Screen loads the renderer.
Rebuild after editing the source:
```sh
npx esbuild rush-source/engine.js --minify --legal-comments=inline --outfile=public/shared/rush/engine.js
```
The Screen parent owns socket communication. The iframe reports readiness (including after a track transition) and checkpoint totals; no frame data is sent. The server freezes the clock during the celebration, loading and countdown. Start and course boards are repositioned on each level; the finish board appears on the final finish. The Screen parent preloads and plays the user-supplied 321_GO.mp3 and 321_JUMP.mp3 once per round/activity as appropriate: the cue repeats at each countdown, the music stays alive across levels and replay, loops past its silent intro, and fades out on Terminar.

The camera uses constant track-relative cruise framing during training, countdown, and running. Only lateral steering and roll are smoothed. Screen displays an indeterminate loading overlay until the first rendered, configured frame and audio preparation; subsequent levels use the same overlay until their readiness handshake.
