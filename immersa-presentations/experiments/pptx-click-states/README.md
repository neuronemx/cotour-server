# PowerPoint click-state import — isolated proof of concept

This folder is exploratory and deliberately not wired to any upload route, database, live session, commercial plan or deploy. The Beta code inspected for this work was the existing LibreOffice → PDF → pdftoppm converter in `immersa-presentations/pdf-upload-support.js`.

## Run

Python 3.10+, lxml, LibreOffice and Poppler (pdftoppm) are required. The included PPTX is a **synthetic engineering fixture**, not a presentation authored by a client using desktop PowerPoint.

```sh
python -m pip install lxml
python -m unittest discover -s . -p 'test_click_states.py' -v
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

A real PowerPoint sample exposed the blank-spacer case; its 7 logical slides (2 with click-driven animation groups) are now parsed into 14 states without fallback. Synthetic regression tests cover the spacer and direct/layout slide-number fields without including the supplied presentation in the repository. The sample contains very large GIFs; the unmodified expanded copy exceeded the 120-second conversion timeout. The successful visual validation used a disposable render copy with GIFs reduced to their first frames and unused master-layout references pruned. Integrating such media optimization safely is a separate production requirement; this experiment does not rewrite the original upload.

This is intentionally conservative. In particular, native slide-number placeholders inherited exclusively from the slide master, inherited placeholder paragraph formatting, some real PowerPoint timing trees, motion or emphasis effects, non-contiguous paragraph masks, hidden slides, notes, advanced objects, timings between clicks, and fonts/layout fidelity on the Railway production image still need validation. Do not enable the prototype for untrusted customer uploads yet. Add dependency confinement, resource/time limits, renderer concurrency and safe failure/cleanup, then test real desktop PowerPoint files and the exact deployment image.

## Integration plan (not implemented)

1. Use static converter as fallback; only accept progressive output after all states and render counts validate.
2. Attach optional frame URLs to the logical slide manifest, not to slide order. Existing deck identifiers, imports, metrics, transitions, language variants and attached interactions remain keyed to the logical slide.
3. Extend server-authoritative live state with step index; next/previous move within slide before moving between logical slides. Join/reconnect and recovery must carry the current frame, not just slide index.
4. Update Speaker, Stage, Pantalla, Público, downloads and Home Deck preview/organizer; preserve backward compatibility with existing decks and event flows. Reordering/removal/replacement must preserve slide identity or remove obsolete step frames safely.
5. Exercise E2E across real devices and with FX, live/video, timing, locale and Pulse. Roll out in isolated environment before Beta, behind a reversible feature switch.

No Beta or production service is modified by this branch.
