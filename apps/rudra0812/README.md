# Touchline · Following corrections through a transcript

**Track 0 introduction** · Rudra Pratap Singh · Bengaluru, India · [LinkedIn](https://www.linkedin.com/in/rudra0812singh/)

I’m an AI engineer working in technology consulting. My applied research focuses on information retrieval and how people verify evidence before acting on an automated recommendation.

In a scripted football review, Ravi says at **00:06** that he tagged the assist to number seven. At **00:24**, he gives the assist to eleven and the pre-assist to seven. Search for “tagged” and only the first statement appears. A reviewer could copy an exact quote and still publish the wrong result.

I built **Touchline** to help reviewers find what changed, listen again and keep both statements together in their notes.

## From search to a verified excerpt

| 01 · Find the claim | 02 · Check the context | 03 · Prepare the export |
| --- | --- | --- |
| ![Search for tagged finds Ravi’s initial claim](https://raw.githubusercontent.com/rudra0812/whipscribe-buildathon/a204477210b272678f085888a8c2c672c1ea40bf/apps/rudra0812/figures/search.png) | ![Review panel suggests the correction at 00:24](https://raw.githubusercontent.com/rudra0812/whipscribe-buildathon/a204477210b272678f085888a8c2c672c1ea40bf/apps/rudra0812/figures/review.png) | ![Two selected clips in the timestamped text preview](https://raw.githubusercontent.com/rudra0812/whipscribe-buildathon/a204477210b272678f085888a8c2c672c1ea40bf/apps/rudra0812/figures/export.png) |

*Mobile browser screenshots from the local prototype using scripted dialogue.*

1. **Find.** Import an SRT or WebVTT transcript and optionally load the matching audio. Search for a phrase and save the relevant line as a clip.
2. **Check.** The review panel includes the preceding line and checks the next six lines within 60 seconds for English correction phrases. A separate search ranks related lines in the next five minutes and suggests up to two for inspection.
3. **Decide.** Replay the relevant moments and select the lines to keep. Touchline removes duplicates and exports the excerpts in chronological order with timestamps. The reviewer decides who gets the assist.

## Experiment · Can football vocabulary recover missed links?

I compared BM25, a keyword ranking method, with the same ranker using a small dictionary of football terms. For example, the dictionary connects “seven” with “7” and “keeper” with “goalkeeper”.

Each of 12 scripted cases contains an initial statement, one related line and two distractors. I varied the position of the related line and counted a hit when it appeared in the first two suggestions.

![BM25 found cases 7 and 8. Football aliases recovered cases 1 through 6 as well. Both missed cases 9 through 12.](https://raw.githubusercontent.com/rudra0812/whipscribe-buildathon/a204477210b272678f085888a8c2c672c1ea40bf/apps/rudra0812/figures/retrieval.svg)

**The dictionary raised the hit count from 2/12 to 8/12.** All eight hits ranked first. I developed the cases alongside the rules, so these results describe the development examples only.

| Initial statement | Related line | What happened |
| --- | --- | --- |
| Eleven scored | 11 netted | Aliases linked both the number and the verb. |
| Assist by seven | Correction assist by eleven | Both methods found the shared word “assist”. |
| Goal confirmed | Actually disallowed | Both missed the reversal. “Goal kick” and “Goal line” share more words with the original claim. |

The last case is why I keep the surrounding transcript available. A reviewer needs a way to check what happened even when the ranker finds nothing useful.

## What I tested and what comes next

- **Reader.** I checked the interface at 320, 375, 390 and 1,280 CSS pixels and verified that the exported text retained both the original attribution and the correction.
- **Integration.** I tested the WhipScribe client against simulated responses, including retries, timeouts and malformed subtitles. A live recording through the API remains untested.
- **Track 1 plan.** Audit the signed-in WhipScribe reader on a phone and laptop, following the same correction from search to playback.
- **Track 4 plan.** Run a recorded match review through WhipScribe. Compare ordinary search with Touchline on time to correct attribution, missed corrections and unrelated suggestions.

## Track record

- [LinkedIn](https://www.linkedin.com/in/rudra0812singh/)
- [Touchline · Illustrated prototype and evaluation](https://github.com/rudra0812/whipscribe-buildathon/tree/intro-rudra0812/apps/rudra0812)
