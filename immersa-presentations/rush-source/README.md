# Immersa RUSH · Levels 1 & 2
The renderer adapts Arturo's supplied Nivel 1 v07 and Nivel 2 v02 HTML. The same renderer, iframe and room survive the transition. Level 2 uses the supplied Glaciar geometry, colors, snow, narrower gates, faster speed and audio; the supplied celebration applies to both levels. The local textures are shared. Only Screen loads the renderer.
Rebuild after editing the source:
```sh
npx esbuild rush-source/engine.js --minify --legal-comments=inline --outfile=public/shared/rush/engine.js
```
The Screen parent owns socket communication. The iframe reports readiness (including after a track transition) and checkpoint totals; no frame data is sent. The server freezes the clock during the celebration, loading and countdown. Exactly three sponsor moments: start, course and final finish.
