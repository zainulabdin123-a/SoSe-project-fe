# Results Pages

Each sidebar item maps to `/analysis/:themeId`. The UI uses `themeId` from `src/data/analysis-themes.json` and looks up matching result data in `src/data/mock-results.json`.

Implemented mock pages:

- Fine-grained Polarity: summary metrics, distribution bars, and donut chart.
- Aspect-Based Sentiment: aspect sentiment table with positive, neutral, and negative breakdowns.
- Emotion Detection: emotion distribution bars and emotion overview tiles.
- Intent Classification: intent distribution bars and action summary rows.
- Sarcasm Detection: sarcasm count summary and corrected example list.
- Keyword Scoring: positive and negative keyword scoring lists plus a word cloud panel.
- Topic Modeling: topic cards with keywords and positive/negative sentiment split bars.
- Temporal Trend: month-by-month positive and negative sentiment line chart with annotation.
- Confidence Scoring: confidence summary metrics and row-level confidence table with flags.

Pending mock pages:

- None. All sidebar routes currently have mocked result pages.

To add another page, create a top-level section in `mock-results.json`, then add a route branch in `AnalysisThemePage` for the matching `themeId`.
