# Figure 1 example gaze data

Gaze data shown in Figure 1 of the companion paper, *Defending Against AI Agents with Webcam Eye Tracking*. The figure shows four survey pages, each with the scanpath of a different participant. These files contain only the gaze data for those four page views.

## Source

The data were collected in person with the Qualtrics integration in this compendium, between December 2025 and January 2026, as part of a study approved by the University of Chicago Social & Behavioral Sciences IRB (IRB20-0711). Participants consented to the sharing of their data on public platforms without information that could identify them.

## De-identification

- Original Qualtrics response IDs, participant codes, and all survey answers have been removed.
- Participants are relabeled P1 to P4.
- Each participant contributes gaze data for one page only: the page shown in Figure 1.

## Files

### `figure1_gaze_raw.csv`

The gaze recording for each page as it appears in a Qualtrics export: one row per participant, with the whole recording stored as a text string in one cell.

| Column | Description |
|---|---|
| `participant` | P1 to P4 |
| `page` | Survey page shown in Figure 1 (`Estimation`, `Open_End`, `Scale_1`, `Video`) |
| `qualtrics_field` | Embedded-data field the recording was saved to (for example `gaze_Q9`) |
| `n_samples` | Number of gaze samples in the recording |
| `gaze` | Sequence of `[t, x, y]` triples |

### `figure1_gaze_cleaned.csv`

The cleaned gaze points plotted in Figure 1, one row per sample.

| Column | Description |
|---|---|
| `participant`, `page`, `qualtrics_field` | As above |
| `t` | Timestamp in milliseconds (see note below) |
| `x`, `y` | Gaze position in pixels, with (0, 0) at the top-left of the screen |

Cleaning steps applied to the raw recordings:

1. Removed tracker fallback samples (x of 953 or 960) and samples outside a 1920 × 1080 screen.
2. Removed isolated spikes with a Hampel filter (rolling median and median absolute deviation).
3. Smoothed the remaining x and y streams with a Savitzky-Golay filter (window 7, polynomial order 2) and clipped them to the screen.

## Figure 1 panels

| Panel | Participant | Page | Field |
|---|---|---|---|
| Top left | P1 | Estimation | `gaze_Q9` |
| Top right | P2 | Open_End | `gaze_Q10` |
| Bottom left | P3 | Scale_1 | `gaze_Q4` |
| Bottom right | P4 | Video | `gaze_Q12` |

## Note on timestamps

`t` is measured from the moment tracking started on the page. Gaze samples are timestamped by the tracking frame, while the start time is taken from the survey page, and the two use different clocks. As a result, the first one to one and a half seconds of each recording have negative timestamps. Intervals between samples within a page are unaffected.
