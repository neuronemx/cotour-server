# IMMERSA SAFARI — exploration demo

Based on Arturo's supplied IMMERSA_Safari_v06.html. No goals, scoring or level completion are defined yet.
Screen owns the renderer and receives the same sampled steering protocol as RUSH.
Training/countdown let the audience steer the wheels; forward motion begins when Speaker starts.
Pause freezes motion; Terminar removes the iframe. Vehicle sound is local to Screen.
Only Screen requests the extracted original model, images and sounds. The model is chunked to avoid large upload objects.
A frame-rate-sensitive render scale and depth-of-field quality protect slower display machines.
Reproduce from the supplied original:
```
python safari-source/prepare-assets.py IMMERSA_Safari_v06.html public/shared/safari
python safari-source/integrate-engine.py public/shared/safari/engine.js
```
Model attribution: [Jeep Wrangler Rubicon](https://sketchfab.com/3d-models/jeep-wrangler-rubicon-66410e0ac84f4766ba56b72434517d1e) by amogusstrikesback2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See Home technical information and assets/NOTICE.txt.
