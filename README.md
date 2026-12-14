# Declining proportion of generative AI non-use declarations under a mandatory disclosure form

Research Letter project (2026-12). Serial cross-sectional meta-research on the "Generative AI statement" in Frontiers journals, 2025 Q3–2026 Q4.

**Main finding:** In a random sample of 1,152 Frontiers articles, the proportion declaring non-use of generative AI fell from 92.6% (2025 Q3) to 68.1% (2026 Q4); Cochran–Armitage z = −8.62, p < 0.001.

## Contents

| Path | What it holds |
| --- | --- |
| `manuscript/manuscript_ko.md` | Korean draft (written first) |
| `manuscript/manuscript_en.md` | English version |
| `manuscript/figure_en.png` | Trend figure |
| `data/raw/frontiers_ai_statement_sample_2025Q3-2026Q4.csv` | 1,200 sampled articles with automated classification (before manual recheck) |
| `data/processed/recheck_23.csv` | 23 articles rechecked by hand and the final judgments |
| `data/processed/quarterly_results.csv` | Final counts used in the analysis |
| `data/processed/frontiers_quarter_totals.csv` | Frontiers full-text articles and declaration-section counts per quarter |
| `code/sample_and_classify.js` | Sampling and classification (run in the browser on Europe PMC) |
| `code/stats.py` | Wilson 95% CI and Cochran–Armitage trend test |
| `literature/` | PubMed exports (264 and 20 records) and the screening table |
| `docs/ai_use_log.md` | Stepwise record of AI use (Claude, Gemini) and author decisions |
| `docs/analysis_results.md` | Analysis summary |
| `docs/conversation_summary.md` | Chronological summary of the working conversation |

## Reproduce the statistics

```
python3 code/stats.py
```

R: `prop.trend.test(c(176,185,166,165,140,128), c(190,194,191,195,194,188), score = 1:6)`

## Note on AI use

Claude (Anthropic, Claude Opus 5.5) assisted with search, screening, data collection code, classification recheck, statistics, figure, drafting and translation. The author made the design decisions, verified references and a subset of classifications, and recomputed the statistics independently with Google Gemini. See `docs/ai_use_log.md`.
