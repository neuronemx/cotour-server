# Immersa RUSH · Level 1 v07
The renderer is adapted from Arturo's supplied v07 HTML. Original game geometry, shaders and audio remain in this source. The engine is only loaded on Screen. The two textures are local in public/shared/rush.
Rebuild after editing the source:
```sh
npx esbuild rush-source/engine.js --minify --legal-comments=inline --outfile=public/shared/rush/engine.js
```
The parent Screen UI owns socket communication. The iframe uses same-origin messages for config, state, and steering; it reports readiness and checkpoint totals. No frame data is sent over the socket. Level-specific tuning is the `hn` constant and `br`/path logic. Level 2 intentionally not implemented yet.
