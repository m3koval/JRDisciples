# Why go so far? / Зачем идти так далеко?

Route: `/lessons/why-go-so-far` (Matthew 2:1–12).

## Content contract

The revised December 13 booklet is immutable. `preservation.json` records the original source path, deployed/repository path and SHA-256 of all three JSON files, the approved 1024×768 PNG, both Letter LONG-edge student PDFs and the bilingual teacher PDF. These files were copied, not rebuilt. The complete approved story paragraphs and complete quoted verse ranges are rendered without paraphrasing; `<b>` is rendered as emphasis. The Scripture fixture contains the booklet's selected passages (2, 6, 10, 11, 10–11, 12), not a new full-chapter transcription. Sources and translation labels remain attached.

Web additions live separately in `ui.ts`: four prompted discoveries, coordinate-key interaction, endpoint word selection and gift identification, constrained route planning, and optional action rehearsal. The core answer is that Jesus is worth our time, attention and effort; gifts and activities do not purchase salvation. Read the narrative in both languages independently; expansions explain worship, worth, frankincense/myrrh, and harder Scripture terms without changing quotations. The artist's view is reused intact, contained rather than cropped in the worship scene; it does not establish the number of wise men. No new artwork was generated.

## Architecture and privacy

Uses the existing language context, localized lesson catalogs, latest-published homepage feature and route metadata factory. Existing lessons remain in order after the new leading entry. Old placement guards now assert the new entry plus the retained prior entries. No auth, firewall, deployment configuration or unrelated feature code was changed.

Only cipher letters, found words, selected gift words and valid route cells are stored, under `jd-why-go-so-far-v1-en` and `jd-why-go-so-far-v1-ru`. Story position and application rehearsal are transient. No reflection, prayer, confession or free-text response is collected. A failed storage write preserves in-memory progress; invalid route saves are truncated at the first invalid move. Reset affects the selected language only.

The word search deliberately uses two taps or two keyboard activations rather than requiring dragging. Its original 13×13 grid is not shrunk into tiny phone targets: horizontal scrolling and labeled pan buttons preserve 44px letter targets. Route cells validate adjacency, blocked/used cells, ordered checkpoints and 13 moves. Short arrival is not success; Undo allows repair. Hints precede the optional nested route solution; viewing it does not complete progress.

## Verification entrypoints

```sh
VERIFY_ORIGINAL=1 npm run check:wise-men  # original paths required only with this flag
npm run lint -- --max-warnings=32
npm run build
python3 scripts/check-seo.py
npm start -- --hostname 127.0.0.1 --port 3218
BASE_URL=http://127.0.0.1:3218 QA_DIR=/chosen/evidence/path npm run test:wise-men
# Same suite against the canonical live origin after deployment:
BASE_URL=https://www.juniordisciples.com QA_DIR=/chosen/live-evidence/path npm run test:wise-men
```

Also run every existing check in `.github/workflows/quality.yml`. The new deterministic gate is included in that workflow. It independently scans each word in all eight directions, decodes both ciphers, solves the route uniquely and asserts immutable file bytes.

The browser suite covers EN/RU at 320×740, 390×844, 844×390, 768×1024 and 1024×768; exact rendered story/Scripture; wrong/right answers; a too-short route and repair; touch plus keyboard endpoints; hints; application storage/network privacy; reload, independent language state and reset; malformed, semantically invalid, blocked and stale-write-failing storage; document/text clipping; homepage/catalog entries; decoded art; three PDF signatures and exact hashes. Screenshots include full-page context and viewport views; screenshot review is separate from geometry assertions. Physical phones/tablets and child usability sessions are not represented by Chromium emulation.

Print settings remain Letter landscape, 100%, duplex LONG edge, one sheet folded in half, no printer booklet mode. The original printed QR remains the homepage, now featuring this lesson. Teacher answers stay in the collapsed adult section.
