# Results Flow

The upload page accepts CSV files only. After a valid file is selected, `Run Analysis` links to `/analysis/fine-grained-polarity`.

The analysis section uses:

- `src/data/analysis-themes.json` for sidebar navigation.
- `src/data/mock-results.json` for mocked dataset and result output.
- `/analysis/:themeId` routes for each analysis theme page.

Currently mocked result pages:

- `/analysis/fine-grained-polarity`
- `/analysis/aspect-based-sentiment`
- `/analysis/emotion-detection`
- `/analysis/intent-classification`
- `/analysis/sarcasm-detection`
- `/analysis/keyword-scoring`
- `/analysis/topic-modeling`
- `/analysis/temporal-trend`
- `/analysis/confidence-scoring`

Other analysis routes remain available from the sidebar and can be filled with matching mock JSON sections as the UI grows.
