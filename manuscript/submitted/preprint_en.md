# Declining non-use declarations of generative AI in Frontiers articles: a serial cross-sectional analysis

Dec 14, 2026 · @Someone

## Abstract

**Background.** Disclosure of generative AI use in published articles is rare, and where declarations are optional, non-use cannot be distinguished from non-reporting. We examined trends in non-use declarations at Frontiers, which requires every article to state whether generative AI was used.

**Methods.** Using Europe PMC, we drew a two-stage random sample of 200 Frontiers articles per quarter from the third quarter of 2025 to the fourth quarter of 2026 (through December 14). Generative AI statements were classified as declaring non-use or use, and proportions were analyzed with Wilson 95% confidence intervals and the Cochran–Armitage test for trend.

**Results.** Of 1,152 articles analyzed, the proportion declaring non-use fell from 92.6% (95% CI, 88.0–95.6) to 68.1% (61.1–74.3) (P for trend < .001). The result was unchanged after accounting for clustering by publication date. Because publication volume grew, the number of non-use declarations nonetheless increased.

**Conclusions.** Under a mandatory disclosure form, the proportion of articles declaring AI use rose rapidly. This suggests that non-use declarations are not merely artifacts of the submission form, although about two-thirds of articles still declared non-use at the end of 2026, leaving room for underreporting.

## Introduction

Generative artificial intelligence (AI) tools are now widely used in scientific writing. An excess-vocabulary analysis suggests that at least 13.5% of 2024 PubMed abstracts were processed with large language models (LLMs) \[1\], and in a survey of 714 mental health researchers, 69.5% reported using LLMs in their research \[2\]. Most journals now require authors to disclose such use, yet explicit disclosures remain rare in published articles \[3\]. Even among submitted manuscripts, only 3.3% of those sent to 13 JAMA Network journals and 5.7% of those sent to BMJ journals disclosed AI use \[4,5\].

Measuring disclosure is harder than it appears. Without a mandatory declaration field, an article with no statement cannot be distinguished from one whose authors did not use AI. A recent analysis of 97,916 medical articles found that 71.1% of explicit non-use statements came from a single publisher, Frontiers, which requires every article to declare whether generative AI was used \[6\]. The authors interpreted these statements as products of the submission system rather than of author behavior.

This mandatory form, however, provides a complete denominator, because every article must answer. We therefore examined how the proportion of Frontiers articles declaring non-use of generative AI changed over time. We expected that, if authors continued to declare non-use as AI use grew, the proportion of non-use declarations would remain stable or increase.

## Methods

**Design and data source.** We conducted a serial cross-sectional meta-research study with the published article as the unit of analysis, and reporting was adapted from the STROBE guideline \[7\]. Data were retrieved from Europe PMC on December 14, 2026. Frontiers articles were identified by their DOI prefix (10.3389) and restricted to those with available full text.

**Study period.** The share of Frontiers articles containing a "Generative AI statement" section rose from 9% in the fourth quarter of 2024 to 95% in the third quarter of 2025. We therefore analyzed six quarters after the declaration form was established, from the third quarter of 2025 to the fourth quarter of 2026 (through December 14, 2026).

**Sampling.** In each quarter, we used two-stage random sampling. We first randomly selected 15 days within the quarter, then randomly drew 200 articles from all articles published on those days (fixed random seed). The sample size of 200 articles per quarter was chosen pragmatically; at this size, the half-width of the 95% CI for a proportion is about ±4 percentage points at 90% and ±7 at 50%.

**Classification.** We extracted the "Generative AI statement" section from each article's full-text XML. Articles whose first sentence stated that generative AI was not used were classified as non-use, and those stating that it was used as use. The 23 articles with uncertain automated classification were classified against the full text by Claude and, independently and blinded to Claude's judgments, by the author; agreement was 21 of 23 (91.3%; κ = 0.87), and the 2 disagreements were resolved by joint review of the full text. Correction notices, articles whose full text could not be retrieved, and articles without a declaration section were excluded.

**Statistical analysis.** The outcome was a declaration of generative AI non-use, and the exposure was publication quarter (third quarter of 2025 = 1 to fourth quarter of 2026 = 6). Quarterly proportions of non-use declarations were calculated with Wilson 95% confidence intervals, and temporal trend was assessed with the Cochran–Armitage test for trend. To account for sampling by publication date, a sensitivity analysis fitted a logistic regression of non-use on quarter order with standard errors clustered by publication date, and a further model adjusted for article type (research, review, or other). A two-sided significance level of 0.05 was used. Data retrieval and classification used JavaScript calls to the Europe PMC REST API, and statistical analyses were performed with Python 3.13 and statsmodels 0.15.0. Code is available in a public repository.

**Ethics.** The study used only published literature and involved no human participants; institutional review board approval was therefore not required.

## Results

Of the 1,200 sampled articles, we excluded 28 correction notices, 13 articles whose full text could not be retrieved[^1], and 7 articles without a declaration section[^2], leaving 1,152 for analysis. The proportion declaring non-use fell from 92.6% (95% CI, 88.0–95.6) in the third quarter of 2025 to 68.1% (61.1–74.3) in the fourth quarter of 2026 (P for trend < .001; quarterly data in Supplementary Table 2), while declared use rose from 7.4% to 31.9% (Figure). The decline was unchanged when clustering by publication date (62 days) was taken into account (odds ratio per quarter, 0.65; 95% CI, 0.58–0.72; P < .001). Research articles accounted for 61.7% of the sample and reviews (including systematic reviews) for 21.6% (Supplementary Table 1); adjustment for article type did not change the trend (odds ratio per quarter, 0.65; 95% CI, 0.58–0.72).

![Figure](figure_en.png)

The largest decline occurred in the third quarter of 2026. Two articles declared non-use while naming an AI tool in the same statement.

## Discussion

Contrary to our expectation, in Frontiers journals, where every article must state whether AI was used, the proportion of non-use declarations fell from 92.6% to 68.1% over one year, and declared use more than quadrupled. Because Frontiers' quarterly output grew about 1.5-fold over the same period, however, the estimated number of articles declaring non-use actually increased (about 18,100 in the third quarter of 2025 and 21,100 in the third quarter of 2026). What declined was the proportion, not the number. Under a mandatory declaration, the number of authors disclosing AI use is rising quickly.

We had expected that, if authors continued to declare non-use as AI use grew, the proportion of non-use declarations would remain stable or increase. This expectation was not supported, and these data provide no evidence that underreporting is increasing over time. Jarrett et al. interpreted Frontiers' non-use statements as formal artifacts of the submission form \[6\]. If non-use declarations were perfunctory responses that authors accept without reflection, the response distribution should change little while the form and wording remain the same. Yet within 2026, when the declaration wording did not change, non-use declarations fell from 86.9% in the first quarter to 68.1% in the fourth, a decline of about 19 percentage points. Because the publisher, form, and wording were all constant and only time changed, this shift appears to arise from the authors rather than from the form. It may reflect an actual increase in AI use or a reduced reluctance to disclose it; these data cannot distinguish the two. Either way, authors' answers are not bound solely to the form, a picture that differs from the interpretation of Jarrett et al. That the decline was larger in the third quarter of 2026 than immediately after the wording change in the first quarter also makes the change in wording an unlikely sole explanation.

Nevertheless, about two-thirds of articles still declared non-use at the end of 2026. Compared with survey findings that most researchers use LLMs \[2\] and with excess-vocabulary analyses of abstracts \[1\], this figure is consistent with persisting underreporting. These studies, however, differ in population and measurement, so direct comparison is not possible. The two articles that declared non-use while naming an AI tool, and the publication error in a declaration section, also show that templated declarations are not always accurate.

This study has limitations. First, it covers a single publisher, so the findings may not generalize to other publishing settings. Second, we used publication dates, which lag submission, and data for the fourth quarter of 2026 extend only to December 14. Third, the estimates are sample-based, and the trend test assumes a linear trend. Because articles were sampled in clusters by publication date and articles published on the same day may be similar, although a sensitivity analysis accounting for this clustering yielded the same result. Fourth, we did not verify the truthfulness of the declarations. Fifth, only articles with full text in Europe PMC were included; because all Frontiers articles are open access, most are covered, and any resulting bias is likely small. Sixth, rule-based classification used only the first sentence of each statement, so some misclassification is possible; however, uncertain cases were checked against the full text and statements were almost entirely standardized templates, making it unlikely that misclassification affected the trend.

Mandatory declaration forms provide a rare source for tracking changes in AI disclosure behavior. Future studies should compare declarations with the linguistic features of manuscripts to assess the truthfulness of non-use declarations.

## References

1. Kobak D, González-Márquez R, Horvát EÁ, Lause J. Delving into LLM-assisted writing in biomedical publications through excess vocabulary. Sci Adv. 2025;11(27):eadt3813. doi:10.1126/sciadv.adt3813
2. Linardon J, Messer M, Anderson C, Liu C, McClure Z, Jarman HK, et al. Role of large language models in mental health research: an international survey of researchers' practices and perspectives. BMJ Ment Health. 2025;28(1):e301787. doi:10.1136/bmjment-2025-301787
3. He Y, Bu Y. Academic journals' AI policies fail to curb the surge in AI-assisted academic writing. Proc Natl Acad Sci U S A. 2026;123(9):e2526734123. doi:10.1073/pnas.2526734123
4. Perlis RH, Flanagin A, Kendall-Taylor J, Berkwits M, Bibbins-Domingo K. Author disclosure of use of AI in submissions to 13 JAMA Network journals. JAMA. 2026;335(8):717-719. doi:10.1001/jama.2025.25300
5. AlFayyad I, Zeegers MP, Bouter L, Macdonald H, Schroter S. Self-disclosed use of AI in research submissions to BMJ journals. JAMA. 2026;335(8):719-721. doi:10.1001/jama.2025.25688
6. Jarrett P, Farooqi S, Quinn G, Chapman W, Jamieson A, Cao D. Artificial intelligence transparency statements and publication governance in medical literature: cross-sectional analysis of 97,916 articles, 2015–2026. Res Integr Peer Rev. 2026. doi:10.1186/s41073-026-00260-9 (Article in Press)
7. von Elm E, Altman DG, Egger M, Pocock SJ, Gøtzsche PC, Vandenbroucke JP. Strengthening the Reporting of Observational Studies in Epidemiology (STROBE) statement: guidelines for reporting observational studies. BMJ. 2007;335(7624):806-8. doi:10.1136/bmj.39335.541782.AD

## Funding, conflicts of interest, and data availability

**Funding.** This study received no external funding.

**Conflicts of interest.** The author is developing a platform for recording AI and author contributions to manuscripts (Auctora). No other conflicts of interest are declared.

**Data availability.** The sample data, classification results, and analysis code are available at \[Zenodo DOI\].

## Declaration of generative AI use

The author used Claude (Anthropic; Claude Opus 5.5; December 2026) in conducting this study and preparing the manuscript. Claude assisted with drafting literature search strategies and initial screening; writing and running code for sampling, data retrieval, and rule-based classification; rechecking the 23 articles with uncertain automated classification; statistical calculations and the figure; and drafting the manuscript and translating it into English.

The author made all decisions on the research question and design, interpreted the results, and reviewed and revised the manuscript, and independently reclassified all 23 rechecked articles without seeing Claude's judgments. The author checked each reference against its source for bibliographic accuracy and cited content, and recomputed the statistical results by entering the input values and formulas separately into another AI tool (Google Gemini) without disclosing the expected results, confirming agreement. The author takes full responsibility for the content of this article. A stepwise record of AI use is available on request.

## Supplement

**Supplementary Table 1. Article types in the analytic sample by quarter**

| Quarter | Research | Review | Other | Total |
| --- | --- | --- | --- | --- |
| 2025 Q3 | 129 (67.9%) | 39 (20.5%) | 22 (11.6%) | 190 |
| 2025 Q4 | 116 (59.8%) | 49 (25.3%) | 29 (14.9%) | 194 |
| 2026 Q1 | 115 (60.2%) | 34 (17.8%) | 42 (22.0%) | 191 |
| 2026 Q2 | 123 (63.1%) | 39 (20.0%) | 33 (16.9%) | 195 |
| 2026 Q3 | 118 (60.8%) | 44 (22.7%) | 32 (16.5%) | 194 |
| 2026 Q4 | 110 (58.5%) | 44 (23.4%) | 34 (18.1%) | 188 |
| Total | 711 (61.7%) | 249 (21.6%) | 192 (16.7%) | 1,152 |
| Declaring non-use | 85.2% | 79.9% | 80.7% | 83.3% |

Reviews include narrative and systematic reviews; other includes case reports, editorials, brief reports, methods articles, and commentaries.

**Supplementary Table 2. Generative AI declarations by quarter**

| Quarter | Articles analyzed | Declared non-use | Declared use | Non-use, % (95% CI) |
| --- | --- | --- | --- | --- |
| 2025 Q3 | 190 | 176 | 14 | 92.6 (88.0–95.6) |
| 2025 Q4 | 194 | 185 | 9 | 95.4 (91.4–97.5) |
| 2026 Q1 | 191 | 166 | 25 | 86.9 (81.4–91.0) |
| 2026 Q2 | 195 | 165 | 30 | 84.6 (78.9–89.0) |
| 2026 Q3 | 194 | 140 | 54 | 72.2 (65.5–78.0) |
| 2026 Q4 | 188 | 128 | 60 | 68.1 (61.1–74.3) |
| Total | 1,152 | 960 | 192 | 83.3 |

The fourth quarter of 2026 extends to December 14. Confidence intervals are Wilson intervals.

[^1]: Europe PMC did not return the full text despite repeated requests (1–3 articles per quarter). Because the failures reflected server conditions unrelated to article content, these were treated as missing at random.

[^2]: Six articles had no Generative AI statement section (4 of them in the third quarter of 2025, just before the form was fully adopted), and 1 article contained a funding statement under the section heading, a publication error that made its AI use undeterminable.
