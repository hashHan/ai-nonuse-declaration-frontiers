# Declining proportion of generative AI non-use declarations under a mandatory disclosure form

> **Data and code DOI:** https://doi.org/10.5281/zenodo.25186134 (all versions)
>
> **Canonical version:** the MetaArXiv preprint, Han H. MetaArXiv; 2026. doi:[10.31222/osf.io/dbxak_v1](https://doi.org/10.31222/osf.io/dbxak_v1) (posted December 16, 2026). The `manuscript/` folder is a record of how the manuscript was written, not the version of record.

This repository documents a serial cross-sectional meta-research study of the "Generative AI statement" in Frontiers journals (2025 Q3–2026 Q4), together with a stepwise record of how AI (Claude, Gemini) and the author contributed at each stage.

**Main finding:** In a random sample of 1,152 Frontiers articles, the proportion declaring non-use of generative AI fell from 92.6% (2025 Q3) to 68.1% (2026 Q4); Cochran–Armitage z = −8.62, p < 0.001.

## Contents

| Path | What it holds |
| --- | --- |
| `manuscript/drafts/manuscript_ko.md` | Korean draft (written first) |
| `manuscript/submitted/final_research_letter.pdf` | Final Research Letter (references generated with Zotero, AMA 11th ed.); the version posted as the preprint (v1). The version submitted to JAMA (manuscript JAMA26-14204) adds only the Access to Data and Data Analysis statement |
| `manuscript/submitted/jama_research_letter_en.md` | Earlier markdown draft of the Research Letter |
| `manuscript/submitted/preprint_en.md` | Longer English version (not posted) |
| `manuscript/submitted/figure_*.png` | Trend figures |
| `data/raw/frontiers_ai_statement_sample_2025Q3-2026Q4.csv` | 1,200 sampled articles with automated classification (before manual recheck) |
| `data/processed/recheck_23.csv` | 23 articles rechecked against the full text and the final judgments |
| `data/processed/recheck_23_author_blind.csv` | Author's blinded classification of the same 23 articles vs Claude (21/23 agree, κ = 0.87) |
| `data/processed/quarterly_results.csv` | Final counts used in the analysis |
| `data/processed/frontiers_quarter_totals.csv` | Frontiers full-text articles and declaration-section counts per quarter |
| `code/sample_and_classify.js` | Sampling and classification (run in the browser on Europe PMC) |
| `code/stats.py` | Wilson 95% CI and Cochran–Armitage trend test |
| `code/cluster_sensitivity.py` | Logistic regression with day-clustered SEs, article-type adjustment |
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
