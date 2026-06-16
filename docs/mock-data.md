# Mock Data

SentiScan does not call a backend yet. The analysis results page reads static data from `src/data/mock-results.json`.

The mock result contains:

- Dataset metadata for the results top bar.
- Fine-grained polarity insight copy, summary metric cards, distribution rows, and donut values.
- Aspect-based sentiment insight copy and aspect rows.
- Emotion detection insight copy, distribution rows, and overview tiles.
- Intent classification insight copy, distribution rows, and action summary rows.
- Sarcasm detection insight copy, flagged count, and example corrections.
- Keyword scoring insight copy, positive/negative keyword scores, and word cloud terms.
- Topic modeling insight copy and topic cards with keywords plus positive/negative shares.
- Temporal trend insight copy, month labels, positive/negative series, and chart annotation.
- Confidence scoring insight copy, summary metrics, confidence rows, and flags.
- Filter labels and footer metadata.

When a backend is added, keep the response shape close to this mock file so the page can swap from local JSON to fetched data with minimal component changes.
