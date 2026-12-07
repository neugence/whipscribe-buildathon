# A transcript that leads back to the recording

**Try the prototype:** open `index.html` directly in a browser. The eight passages and 44-second recording are original synthetic sample material. Search for **Friday**, then press its timestamp. The recording starts at Maya's decision. Clear search and the full conversation returns. Open `index.html?state=processing` for the pending state.

## Comparison

The left column contains the employer's reference images. The right column contains Chromium captures of this prototype. The examples show different recordings.

| View | Current | Proposed |
|---|---|---|
| Reader · 320 px | ![Reference reader at 320](../after/01-reader-320.png) | ![Four-speaker reader at 320](examples/reader-320.png) |
| Reader · 375 px | ![Reference reader at 375](../after/02-reader-375.png) | ![Reader at 375](examples/reader-375.png) |
| Reader · 390 px | ![Reference reader at 390](../after/03-reader-390.png) | ![Reader at 390](examples/reader-390.png) |
| Find a passage | ![Reference search](../after/06-search.png) | ![Friday query and playable result](examples/find-375.png) |
| Desktop · 1280 px | ![Reference desktop](../after/14-desktop-1280.png) | ![Desktop transcript](examples/reader-1280.png) |
| Processing | No reference state supplied | ![Processing state](examples/processing-320.png) |

## Design choices

- A timestamp doubles as a 44-pixel-high play button for its passage. Speaker names stay visible in the result, so someone looking for a decision can tell who made it before pressing play.
- Search filters by passage and highlights the first matching phrase. The count refers to passages. The player moves back into document flow while search is open, leaving room for the on-screen keyboard. Escape resets the query and returns focus to Find.
- Names and initials identify speakers independently of color. Text wraps naturally at 320 pixels, while a desktop column limits line length. The recording uses browser-native playback, scrubbing and volume controls.
- This is the signed-in reading flow. The existing product would retain its library, export, account and preview gates. This standalone study implements reading, searching, playback and processing. It does not implement authentication, billing, remote transcription, or those other product screens.

## Verification

`python check_reader.py` runs Playwright against the local HTML at 320, 375, 390 and 1280 pixels. It checks for horizontal overflow, all eight passages, exact timestamp playback, a zero-result search, Escape and focus restoration, and the pending state. It regenerates the screenshots. These are browser viewport checks; physical phones and iOS Safari remain untested.

Codex built the prototype, generated the original synthetic recording and ran the checks for this entry.
