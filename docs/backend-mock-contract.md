# Backend Mock Contract

The frontend currently imports `src/data/mock-results.json`. Backend responses should preserve these top-level sections where possible:

- `dataset`: file name, entry count, and runtime metadata for the results header.
- `fineGrainedPolarity`: summary cards, polarity distribution, filters, footer tags, and insight copy.
- `aspectBasedSentiment`: aspect table rows with positive, neutral, negative, score, and keywords.
- `emotionDetection`: emotion rows with label, value, and tone.
- `intentClassification`: intent rows plus action summary rows.
- `sarcasmDetection`: flagged summary and corrected example rows.
- `keywordScoring`: positive keyword scores, negative keyword scores, and cloud terms.
- `topicModeling`: discovered topic cards with keywords and sentiment shares.
- `temporalTrend`: month labels, positive/negative time series, and chart annotation.
- `confidenceScoring`: summary metrics and row-level confidence details.

Shared fields:

- `themeId`: must match the route segment from `src/data/analysis-themes.json`.
- `title`: display title for the page.
- `insight`: AI insight paragraph shown in the top insight card.
- `filters`: ordered labels for result filtering controls.
- `footer`: ordered labels for result metadata badges.

Sarcasm detection shape:

```json
{
  "themeId": "sarcasm-detection",
  "title": "Sarcasm Detection",
  "insight": "143 entries are flagged as likely sarcastic...",
  "filters": ["All entries", "Positive", "Negative", "Neutral"],
  "footer": ["sentiment", "emotion", "intent", "confidence", "sarcasm flags"],
  "summary": {
    "flagged": 143,
    "label": "sarcastic entries flagged",
    "share": "5% of dataset"
  },
  "examples": [
    {
      "text": "Oh great, the package arrived only 3 weeks late.",
      "confidence": 91,
      "originalLabel": "Positive",
      "correctedLabel": "Negative"
    }
  ]
}
```

Tone values are frontend presentation hints. Backend can send stable enum strings, and the frontend maps them to semantic colors.

Keyword scoring shape:

```json
{
  "themeId": "keyword-scoring",
  "title": "Keyword Scoring",
  "insight": "\"excellent\" is the single strongest positive driver...",
  "positiveKeywords": [{ "label": "excellent", "score": 0.9 }],
  "negativeKeywords": [{ "label": "loss", "score": 0.8 }],
  "cloud": [{ "label": "excellent", "tone": "positive", "weight": 3 }]
}
```

Keyword `score` values are decimal weights from `0` to `1`. Cloud `weight` currently supports `1`, `2`, and `3`.

Topic modeling shape:

```json
{
  "themeId": "topic-modeling",
  "title": "Topic Modeling",
  "topics": [
    {
      "number": "01",
      "title": "Shipping & Delivery",
      "keywords": "fast, tracking, arrived, delay",
      "positive": 72,
      "negative": 13
    }
  ]
}
```

Topic `positive` and `negative` values are percentages. Any unallocated share is displayed as neutral/background in the topic split bar.

Temporal trend shape:

```json
{
  "themeId": "temporal-trend",
  "title": "Temporal Trend",
  "months": ["Jan", "Feb", "Mar"],
  "positive": [68, 71, 72],
  "negative": [22, 24, 26],
  "annotation": {
    "month": "May",
    "label": "Negativity spike"
  }
}
```

The `positive` and `negative` arrays must align by index with `months`. Values are percentages from `0` to `100`.

Confidence scoring shape:

```json
{
  "themeId": "confidence-scoring",
  "title": "Confidence Scoring",
  "summary": [{ "value": "87%", "label": "avg confidence" }],
  "rows": [
    {
      "entry": "Great product, fast delivery...",
      "sentiment": "Very Positive",
      "emotion": "Joy",
      "intent": "Compliment",
      "confidence": 94,
      "flag": "-"
    }
  ]
}
```

`confidence` values are percentages from `0` to `100`. `flag` can be `"-"` for no flag or a display label such as `"Sarcasm"` or `"Low"`.
