# PowerPoint click-state import — isolated proof of concept

This folder is exploratory and deliberately not wired to any upload route, database, live session, commercial plan or deploy. The Beta code inspected for this work was the existing LibreOffice → PDF → pdftoppm converter in `immersa-presentations/pdf-upload-support.js`.

## Run

Python 3.10+, lxml, Pillow, LibreOffice and Poppler (pdftoppm) are required. The included PPTX is a **synthetic engineering fixture**, not a presentation authored by a client using desktop PowerPoint.

```sh
python -m pip install lxml Pillow
python -m unittest discover -s . -p 'test_click_states.py' -v
node --test test-import-asset-plan.js
python pptx_click_states.py fixture.pptx output --render
```

The CLI creates a **new** output directory containing a scratch expanded PPTX, a JSON manifest and (with --render) PNG images. The original PPTX is not modified. The manifest maps physical frames to one logical slide and its zero-based click steps. It includes warnings for unsupported slides. The fixture generator accepts a blank OOXML template if regeneration is required.

## Tested scope

- Whole top-level shape entrances and exits on the main sequence.
- Multiple elements in the same click, including With/After Previous collapsed to the final state of that click.
- Progressive contiguous paragraph reveals in a top-aligned, explicitly fixed-size, non-placeholder text box. Explicit empty non-bulleted spacer paragraphs may occur inside the initially hidden suffix.
- Unanimated and unsupported animations remain in the original static conversion path (one frame); object triggers and mixed/unknown effects are not interpreted.
- Original file and slide order preserved; expanded file is a disposable render input rather than the saved deck. Explicit automatic slide-number fields on slides and in numbered layouts are frozen to the original logical number when page expansion would shift the number.
- 4 logical slides in the synthetic fixture, 10 PNG states in one rendering batch.
- Animated GIFs are automatically frozen to their first visual frame in the disposable render package, preserving canvas size and transparency. Static GIF bytes are unchanged. Any referenced slide layouts are retained; unused master→layout links are pruned without deleting package parts. A metadata report records GIF counts, before/after bytes, and layout-link count.
- The experimental Node asset-plan adapter validates the full/thumbnail frame counts, allocates stable logical IDs, and maps additional click frames to unique step JPG asset paths. Static slides have no animationSteps property. The adapter is not called by the live upload route yet.

A real PowerPoint sample exposed the blank-spacer case; its 7 logical slides (2 with click-driven animation groups) are now parsed into 14 states without fallback. Synthetic regression tests cover the spacer and direct/layout slide-number fields without including the supplied presentation in the repository. The sample contains very large GIFs; the unmodified expanded copy exceeded the 120-second conversion timeout. With the new automatic optimization, the disposable expanded PPTX shrank from roughly 166 MiB to 13 MiB, full rendering completed locally in about 52 seconds, and all 14 resultant PNGs matched the previously verified manual render pixel for pixel. This experiment does not rewrite the original upload. The production upload handler currently caps PPTX/PDF uploads at 100 MiB and discards uploaded source bytes after successful conversion. The 166 MiB sample bypassed that upload route here; changing the upload limit or source retention is a separate product decision.

This is intentionally conservative. In particular, native slide-number placeholders inherited exclusively from the slide master, inherited placeholder paragraph formatting, some real PowerPoint timing trees, motion or emphasis effects, non-contiguous paragraph masks, hidden slides, notes, advanced objects, timings between clicks, and fonts/layout fidelity on the Railway production image still need validation. Do not enable the prototype for untrusted customer uploads yet. Add dependency confinement, resource/time limits, renderer concurrency and safe failure/cleanup, then test real desktop PowerPoint files and the exact deployment image.

## Integration plan (not implemented)

1. Wire the experimental GIF preparation and asset-plan adapter into the converter under a reversible opt-in switch; use the static converter as fallback and only accept progressive output after all states and render counts validate. Include Python+lxml+Pillow in the deployment image and test the exact dependency versions.
2. Attach optional frame URLs to the logical slide manifest, not to slide order. Existing deck identifiers, imports, metrics, transitions, language variants and attached interactions remain keyed to the logical slide.
3. Extend server-authoritative live state with step index; next/previous move within slide before moving between logical slides. Join/reconnect and recovery must carry the current frame, not just slide index.
4. Update Speaker, Stage, Pantalla, Público, downloads and Home Deck preview/organizer; preserve backward compatibility with existing decks and event flows. Reordering/removal/replacement must preserve slide identity or remove obsolete step frames safely.
5. Exercise E2E across real devices and with FX, live/video, timing, locale and Pulse. Roll out in isolated environment before Beta, behind a reversible feature switch.

No Beta or production service is modified by this branch.

## Beta integration
The PPTX converter uses this extractor when `RAILWAY_ENVIRONMENT_NAME=beta`
(or `IMMERSA_PPTX_CLICK_STATES=true`). Setting the flag to `false`
disables extraction for future imports. Upload size is unchanged. The
source is never edited by the extractor. Only logical slides appear in the
Deck manifest; additional JPEGs are recorded as `animationSteps`.
If expansion or page-count validation fails, the normal static conversion
is tried, first with a GIF-optimized temporary copy. Animated GIFs are
represented by their first frame in rendered images, not played as GIFs.

Speaker and Stage navigate the click states with the existing arrows.
Screen, Público and invited guests receive the live state; when
transmission is paused the preview can advance independently. With active
English slides, the longer click sequence determines the number of steps
and the shorter translation holds its last frame. Logical slide IDs and
counts remain unchanged for interactions, metrics, and video association.

## Beta: normalized visual effects

For main-sequence click animations, the enclosing entrance/exit preset class
determines visibility, regardless of the effect's visual primitive. Wipe, fade,
fly-in/out, zoom and rotation entrances/exits are rendered as static appear/
disappear endpoints; timing, formulas and intermediate visual effects are not
executed. With/After Previous still share the same click. Pure emphasis clicks
are omitted, while visibility changes attached to the same click are retained.
Numeric relative motion paths anchored at the shape's original position and
with explicit shape coordinates can be rendered at the final held position.
Complex or ambiguous paths, triggers, unsupported targets and timing trees
retain the conservative static fallback. See mixed_fixture.py and the image
build smoke test for the mixed-effect and original fixtures.
