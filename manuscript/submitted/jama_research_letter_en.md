# Declining Proportion of Generative AI Nonuse Declarations Under a Mandatory Disclosure Form

Dec 14, 2026 · @Someone · Research Letter draft for JAMA (target ≤800 words, no abstract, ≤2 display items, ≤10 references)

## Introduction

Generative artificial intelligence (AI) is widely used in scientific writing \[1,2\], yet disclosure remains rare: only 3.3% of manuscripts submitted to 13 JAMA Network journals and 5.7% of those submitted to BMJ journals declared AI use \[3-5\]. Where declarations are optional, nondisclosure cannot be distinguished from nonuse. Frontiers requires every article to state whether generative AI was used; a recent analysis attributed 71.1% of explicit nonuse statements in medical articles to Frontiers and interpreted them as artifacts of the submission system \[6\]. Because every article must answer, this form provides a complete denominator. We examined whether the proportion of Frontiers articles declaring nonuse changed over time, expecting that it would remain stable or increase if authors continued to declare nonuse as AI use grew.

## Methods

This serial cross-sectional study followed the STROBE reporting guideline \[7\]. It used published articles and involved no human participants, so institutional review board review was not required. On December 14, 2026, we retrieved Frontiers articles (DOI prefix 10.3389) with full text from Europe PMC. Because the declaration section appeared in 95% of articles by the third quarter of 2025, we analyzed 6 quarters from July 2025 through December 14, 2026. In each quarter, we randomly selected 15 publication days and then 200 articles published on those days.

Each article's Generative AI statement was classified as declaring nonuse or use from its first sentence; corrections, articles without retrievable full text, and articles without a statement were excluded. Twenty-three articles with uncertain automated classification were classified against the full text by Claude (Claude Opus 5.5; Anthropic) and, independently and blinded to Claude's judgments, by the author; agreement was 21 of 23 (91.3%; κ = 0.87), and the 2 disagreements were resolved by joint review of the full text (eMethods in the Supplement).

We calculated quarterly proportions with Wilson 95% CIs and assessed trend with the Cochran-Armitage test. Sensitivity analyses used logistic regression with SEs clustered by publication day, with and without adjustment for article type. Two-sided P < .05 was considered significant. Analyses used Python version 3.13 and statsmodels version 0.15.0.

## Results

Of 1,200 sampled articles, 48 were excluded (28 corrections, 13 without retrievable full text, and 7 without a statement), leaving 1,152. The proportion declaring nonuse fell from 92.6% (95% CI, 88.0%-95.6%) in the third quarter of 2025 to 68.1% (95% CI, 61.1%-74.3%) in the fourth quarter of 2026 (P for trend < .001), while declared use rose from 7.4% to 31.9% (Figure; Table). The odds of declaring nonuse decreased each quarter (odds ratio, 0.65; 95% CI, 0.58-0.72), and this estimate was unchanged after clustering by publication day or adjustment for article type. Two articles declared nonuse while naming an AI tool.

![Figure](figure_jama.png)

**Figure. Proportion of Frontiers Articles Declaring Nonuse of Generative AI by Quarter.** Points show the percentage of articles declaring nonuse; error bars indicate Wilson 95% CIs.

**Table. Generative AI Declarations in Frontiers Articles by Quarter**

| Quarter | Articles, No. | Declared nonuse, No. | Declared use, No. | Nonuse, % (95% CI) |
| --- | --- | --- | --- | --- |
| 2025 Q3 | 190 | 176 | 14 | 92.6 (88.0-95.6) |
| 2025 Q4 | 194 | 185 | 9 | 95.4 (91.4-97.5) |
| 2026 Q1 | 191 | 166 | 25 | 86.9 (81.4-91.0) |
| 2026 Q2 | 195 | 165 | 30 | 84.6 (78.9-89.0) |
| 2026 Q3 | 194 | 140 | 54 | 72.2 (65.5-78.0) |
| 2026 Q4 | 188 | 128 | 60 | 68.1 (61.1-74.3) |

The fourth quarter of 2026 extends through December 14. CIs are Wilson intervals.

## Discussion

Contrary to our expectation, the proportion of Frontiers articles declaring nonuse of generative AI fell by about 25 percentage points over 18 months. Because Frontiers' output grew, the estimated number of nonuse declarations still increased; the decline is in proportion, not number. Jarrett et al interpreted these declarations as artifacts of the submission form \[6\]. However, within 2026, when publisher, form, and wording were unchanged, nonuse declarations fell from 86.9% to 68.1%, and the largest drop occurred months after the wording change. Because authors' declarations changed under the same form and wording, the form alone cannot explain this shift. The cause may be increasing AI use or decreasing reluctance to disclose it; these data cannot distinguish the two.

Even so, two-thirds of articles still declared nonuse at the end of 2026, which is difficult to reconcile with survey and text-based estimates of AI use \[1,2\] and suggests persisting underreporting, although these studies differ in population and measurement. Contradictory statements show that templated declarations are not always accurate.

Limitations include a single publisher, the use of publication rather than submission dates, a partial final quarter, rule-based classification, and no verification of declarations against manuscript text. Mandatory disclosure forms offer a rare means of tracking disclosure behavior; future studies should test declarations against linguistic markers of AI use.

## References

1. Kobak D, González-Márquez R, Horvát EÁ, Lause J. Delving into LLM-assisted writing in biomedical publications through excess vocabulary. Sci Adv. 2025;11(27):eadt3813. doi:10.1126/sciadv.adt3813
2. Linardon J, Messer M, Anderson C, et al. Role of large language models in mental health research: an international survey of researchers' practices and perspectives. BMJ Ment Health. 2025;28(1):e301787. doi:10.1136/bmjment-2025-301787
3. He Y, Bu Y. Academic journals' AI policies fail to curb the surge in AI-assisted academic writing. Proc Natl Acad Sci U S A. 2026;123(9):e2526734123. doi:10.1073/pnas.2526734123
4. Perlis RH, Flanagin A, Kendall-Taylor J, Berkwits M, Bibbins-Domingo K. Author disclosure of use of AI in submissions to 13 JAMA Network journals. JAMA. 2026;335(8):717-719. doi:10.1001/jama.2025.25300
5. AlFayyad I, Zeegers MP, Bouter L, Macdonald H, Schroter S. Self-disclosed use of AI in research submissions to BMJ journals. JAMA. 2026;335(8):719-721. doi:10.1001/jama.2025.25688
6. Jarrett P, Farooqi S, Quinn G, Chapman W, Jamieson A, Cao D. Artificial intelligence transparency statements and publication governance in medical literature: cross-sectional analysis of 97,916 articles, 2015–2026. Res Integr Peer Rev. Published online 2026. doi:10.1186/s41073-026-00260-9
7. von Elm E, Altman DG, Egger M, Pocock SJ, Gøtzsche PC, Vandenbroucke JP. Strengthening the Reporting of Observational Studies in Epidemiology (STROBE) statement: guidelines for reporting observational studies. BMJ. 2007;335(7624):806-808. doi:10.1136/bmj.39335.541782.AD

References must be regenerated in a reference manager (eg, Zotero, AMA style) before submission; JAMA does not allow AI to generate or format references.

## Article Information

**Conflict of Interest Disclosures:** The author is developing a platform for recording AI and author contributions to manuscripts (Auctora). No other disclosures were reported.

**Funding/Support:** None.

**Data Sharing Statement:** Sample data, classification results, and analysis code are available at \[Zenodo DOI\].

**Additional Contributions and Use of AI:** On December 13 and 14, 2026, the author used Claude (Claude Opus 5.5; Anthropic) to draft literature search strategies and screen records; write and run code for sampling, data retrieval, and rule-based classification; review 23 uncertain classifications; perform statistical calculations and create the figure; and draft and translate the manuscript. Google Gemini (Google) was used to independently recompute the statistical results. The author reviewed and edited all content, verified all references against the original sources, and takes full responsibility for the content.

## Supplement: eMethods

**Sample size.** The sample of 200 articles per quarter was chosen pragmatically; at this size, the half-width of the 95% CI for a proportion is about 4 percentage points at 90% and 7 at 50%.

**Classification.** Statements whose first sentence began "The author(s) declare(d)" were classified as declaring nonuse if they stated that generative AI was not used, and as declaring use if they stated that it was used. Statements not matching this pattern and sections captured from article bodies were reviewed against the full text. Twenty-eight correction notices were excluded. Full text could not be retrieved for 13 articles despite repeated requests (1-3 per quarter); these failures reflected server conditions and were treated as missing at random. Six articles had no Generative AI statement, and 1 contained a funding statement under the section heading.

**Article type.** Research articles accounted for 61.7% of the sample and reviews (including systematic reviews) for 21.6%.

**Code.** Data retrieval and classification used JavaScript calls to the Europe PMC REST API. Code is available at \[Zenodo DOI\].
