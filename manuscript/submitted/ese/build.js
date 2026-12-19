const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType, ShadingType,
  AlignmentType, PageBreak, Footer, PageNumber, BorderStyle } = require('docx');

const FONT = 'Times New Roman';
const styles = {
  default: { document: { run: { font: FONT, size: 24 }, paragraph: { spacing: { line: 480 } } } },
  paragraphStyles: [
    { id: 'Title', name: 'Title', basedOn: 'Normal', run: { font: FONT, size: 32, bold: true }, paragraph: { spacing: { before: 0, after: 240, line: 360 }, keepNext: true } },
    { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', run: { font: FONT, size: 24, bold: true }, paragraph: { spacing: { before: 240, after: 0, line: 480 }, keepNext: true, outlineLevel: 0 } },
    { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', run: { font: FONT, size: 24, bold: true, italics: true }, paragraph: { spacing: { before: 120, after: 0, line: 480 }, keepNext: true, outlineLevel: 1 } },
  ],
};

// Inline markup: ^1,2^ superscript, *italic*, **bold**
function runs(text, base = {}) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|\^[^^]+\^)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const t = m[0];
    if (t.startsWith('**')) out.push(new TextRun({ text: t.slice(2, -2), bold: true, ...base }));
    else if (t.startsWith('*')) out.push(new TextRun({ text: t.slice(1, -1), italics: true, ...base }));
    else out.push(new TextRun({ text: t.slice(1, -1), superScript: true, ...base }));
    last = m.index + t.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  return out;
}
const P = (t, o = {}) => new Paragraph({ children: runs(t), ...o });
const H1 = t => new Paragraph({ style: 'Heading1', children: [new TextRun(t)] });
const H2 = t => new Paragraph({ style: 'Heading2', children: [new TextRun(t)] });
const BR = () => new Paragraph({ children: [new PageBreak()] });

// ---------- Title page ----------
const TITLE = 'Declining proportion of generative AI non-use declarations under a mandatory disclosure form: a serial cross-sectional study';
const titlePage = [
  new Paragraph({ style: 'Title', children: [new TextRun(TITLE)] }),
  P('**Haeseong Han***'),
  P('Independent researcher, Seoul, Republic of Korea'),
  P('*Corresponding author: Haeseong Han (haeseong.han@gmail.com); ORCID: 0009-0004-4982-1886'),
  P('**Funding:** This study received no funding.'),
  P('**Word count:** main text (Introduction to Discussion) 1,550 words; abstract 224 words; 2 tables; 1 figure; 7 references.'),
  BR(),
];

// ---------- Abstract ----------
const abstractParas = [
  ['Background', 'Disclosure of generative artificial intelligence (AI) use in published articles is rare, and where declarations are optional, non-use cannot be distinguished from non-reporting. Frontiers requires every article to state whether generative AI was used, which provides a complete denominator.'],
  ['Objectives', 'To examine whether the proportion of Frontiers articles declaring non-use of generative AI changed over time.'],
  ['Methods', 'In this serial cross-sectional study, we drew a two-stage random sample of 200 Frontiers articles per quarter from Europe PMC, from the third quarter of 2025 to the fourth quarter of 2026 (through 14 December). Generative AI statements were classified as declaring non-use or use. Quarterly proportions were estimated with Wilson 95% confidence intervals (CIs), and trend was assessed with the Cochran–Armitage test and logistic regression with standard errors clustered by publication day.'],
  ['Results', 'Of 1,152 articles analysed, the proportion declaring non-use fell from 92.6% (95% CI 88.0–95.6) to 68.1% (61.1–74.3) (P for trend < 0.001; odds ratio per quarter 0.65, 95% CI 0.58–0.72). Within 2026, when the form and its wording were unchanged, non-use declarations fell from 86.9% to 68.1%. Because Frontiers’ output grew, the estimated number of non-use declarations still increased.'],
  ['Conclusions', 'Under a mandatory disclosure form, declared AI use rose rapidly, suggesting that non-use declarations are not fixed artefacts of the form. About two-thirds of articles still declared non-use at the end of 2026, leaving room for underreporting.'],
];
const abstract = [
  H1('Abstract'),
  ...abstractParas.map(([h, t]) => new Paragraph({ children: [new TextRun({ text: h + ': ', bold: true }), ...runs(t)] })),
  P('**Keywords:** generative artificial intelligence; disclosure; research integrity; scholarly publishing; meta-research; Frontiers'),
  BR(),
];

// ---------- Main text ----------
const body = [
  H1('Introduction'),
  P('Generative artificial intelligence (AI) tools are now widely used in scientific writing. An excess-vocabulary analysis suggests that at least 13.5% of 2024 PubMed abstracts were processed with large language models (LLMs),^1^ and in an international survey of 714 mental health researchers, 69.5% reported using LLMs in their research.^2^ Most journals now require authors to disclose such use, yet explicit disclosures remain rare in published articles.^3^ Even among submitted manuscripts, only 3.3% of those sent to 13 JAMA Network journals and 5.7% of those sent to BMJ journals disclosed AI use.^4,5^'),
  P('Measuring disclosure is harder than it appears. Without a mandatory declaration field, an article with no statement cannot be distinguished from one whose authors did not use AI. A recent analysis of 97,916 medical articles found that 71.1% of explicit non-use statements came from a single publisher, Frontiers, which requires every article to declare whether generative AI was used, and interpreted these statements as products of the submission system rather than of author behaviour.^6^'),
  P('A mandatory form, however, provides a complete denominator, because every article must answer. We therefore examined how the proportion of Frontiers articles declaring non-use of generative AI changed over time. We expected that, if authors continued to declare non-use as AI use grew, the proportion of non-use declarations would remain stable or increase.'),

  H1('Methods'),
  H2('Design and data source'),
  P('We conducted a serial cross-sectional meta-research study with the published article as the unit of analysis. Reporting was adapted from the STROBE guideline for cross-sectional studies (Supplementary File 2).^7^ Data were retrieved from Europe PMC on 14 December 2026. Frontiers articles were identified by their DOI prefix (10.3389) and restricted to those with full text available in Europe PMC.'),
  H2('Study period'),
  P('The share of Frontiers articles containing a “Generative AI statement” section rose from 9% in the fourth quarter of 2024 to 95% in the third quarter of 2025. We therefore analysed the six quarters after the declaration form was established, from the third quarter of 2025 to the fourth quarter of 2026 (through 14 December 2026).'),
  H2('Sampling'),
  P('In each quarter, we used two-stage random sampling: 15 publication days were drawn at random, and 200 articles were then drawn at random from all articles published on those days, using a fixed random seed. The sample size of 200 articles per quarter was chosen pragmatically; at this size, the half-width of the 95% confidence interval (CI) for a proportion is about four percentage points at 90% and seven percentage points at 50%.'),
  H2('Classification'),
  P('We extracted the Generative AI statement section from each article’s full-text XML. Articles whose first sentence stated that generative AI was not used were classified as declaring non-use, and those stating that it was used as declaring use. The 23 articles with uncertain automated classification were classified against the full text by an AI tool (Claude) and, independently and blinded to its judgements, by the author, with articles presented in random order. Agreement was 21 of 23 (91.3%; κ = 0.87), and the two disagreements were resolved by joint review of the full text. Correction notices, articles whose full text could not be retrieved and articles without a declaration section were excluded.'),
  H2('Statistical analysis'),
  P('The outcome was a declaration of generative AI non-use, and the exposure was publication quarter (third quarter of 2025 = 1 to fourth quarter of 2026 = 6). Quarterly proportions were calculated with Wilson 95% CIs, and temporal trend was assessed with the Cochran–Armitage test. Because articles were sampled in clusters of publication days, a sensitivity analysis fitted a logistic regression of non-use on quarter order with standard errors clustered by publication day, and a further model adjusted for article type (research, review or other). To estimate the number of non-use declarations per quarter, we multiplied the total number of Frontiers articles with full text in Europe PMC in that quarter by the sample proportion declaring non-use; these totals include correction notices and articles without a declaration, so the estimates are approximate. A two-sided P value below 0.05 was considered significant. Data retrieval and classification used JavaScript calls to the Europe PMC REST API, and statistical analyses used Python 3.13 and statsmodels 0.15.0.'),
  H2('Use of AI tools'),
  P('Claude (Claude Opus 5.5; Anthropic) was used on 13 and 14 December 2026 to draft literature search strategies and screen records; write and run code for sampling, data retrieval and rule-based classification; classify the 23 uncertain articles as described above; perform statistical calculations; write the plotting code that produced the Figure; and draft and translate the manuscript. Google Gemini (Google) was used to recompute the statistical results independently from the input values. The author made all decisions on the research question and design, interpreted the results, verified every reference against its source and takes full responsibility for the content. The instructions given to the AI tools and a stepwise record of their use are described in Supplementary File 1 and archived with the data.'),
  H2('Ethics'),
  P('The study used only published articles and involved no human participants; ethics approval was therefore not applicable.'),

  H1('Results'),
  P('Of the 1,200 sampled articles, 48 were excluded: 28 correction notices; 13 articles whose full text could not be retrieved despite repeated requests (one to three per quarter), which reflected server conditions unrelated to article content and were treated as missing at random; and seven articles without a declaration section. Of the latter, six lacked the section (four of them in the third quarter of 2025, as the form was being adopted), and one contained a funding statement under the section heading, a publication error that made its AI use undeterminable. This left 1,152 articles for analysis.'),
  P('Research articles accounted for 61.7% of the sample and reviews, including systematic reviews, for 21.6% (Table 2). The proportion declaring non-use fell from 92.6% (95% CI 88.0–95.6) in the third quarter of 2025 to 68.1% (61.1–74.3) in the fourth quarter of 2026 (P for trend < 0.001), while declared use rose from 7.4% to 31.9% (Table 1; Figure 1). The decline was unchanged after accounting for clustering by the 62 publication days (odds ratio per quarter 0.65, 95% CI 0.58–0.72; P < 0.001) and after adjustment for article type (odds ratio 0.65, 95% CI 0.58–0.72).'),
  P('The largest decline occurred in the third quarter of 2026. Within 2026, non-use declarations fell from 86.9% in the first quarter to 68.1% in the fourth. Two articles declared non-use while naming an AI tool in the same statement.'),

  H1('Discussion'),
  P('Contrary to our expectation, the proportion of Frontiers articles declaring non-use of generative AI fell by about 25 percentage points between mid-2025 and late 2026, and declared use more than quadrupled. Because Frontiers’ quarterly output grew about 1.5-fold between the third quarters of 2025 and 2026 (from 19,579 to 29,248 articles with full text in Europe PMC), the estimated number of articles declaring non-use (total articles multiplied by the sample proportion) still increased, from about 18,100 to about 21,100. What declined was the proportion, not the number.'),
  P('Jarrett and colleagues interpreted Frontiers’ non-use statements as artefacts of the submission form.^6^ If non-use declarations were perfunctory responses, the distribution of answers should change little while the form and its wording stay the same. Yet within 2026, when the publisher, form and wording were unchanged, non-use declarations fell by about 19 percentage points, and the largest drop occurred months after the wording change at the start of the year. Because authors’ declarations changed under the same form and wording, the form alone cannot explain this shift. The cause may be increasing AI use or decreasing reluctance to disclose it; these data cannot distinguish the two.'),
  P('Even so, about two-thirds of articles still declared non-use at the end of 2026. This is difficult to reconcile with survey and text-based estimates of AI use^1,2^ and is consistent with persisting underreporting, although these studies differ in population and measurement, so direct comparison is not possible. The two articles that declared non-use while naming an AI tool, and the publication error in a declaration section, also show that templated declarations are not always accurate.'),
  H2('Strengths and limitations'),
  P('A strength of this study is that the mandatory form gives every article an explicit answer, so changes in the proportion reflect changes in declarations rather than in the presence of statements. Data, code and the record of AI use are publicly available. The study also has limitations. First, it covers a single publisher, so the findings may not generalize to other publishing settings, including journals in which declarations are optional. Second, we used publication rather than submission dates, and the fourth quarter of 2026 is partial. Third, the estimates are sample based, and the trend test assumes a linear trend; a sensitivity analysis accounting for clustering by publication day gave the same result. Fourth, we did not verify declarations against manuscript text. Fifth, only articles with full text in Europe PMC were included; because Frontiers articles are open access, coverage is high and any resulting bias is likely small. Sixth, classification used the first sentence of each statement, so some misclassification is possible, although uncertain cases were checked against the full text and statements were almost entirely standardized templates.'),
  H2('Conclusions'),
  P('Under a mandatory disclosure form, the proportion of articles declaring AI use rose rapidly, and non-use declarations do not appear to be fixed artefacts of the form. Mandatory forms offer a rare means of tracking disclosure behaviour; future studies should test declarations against linguistic markers of AI use to assess the accuracy of non-use declarations.'),
];

// ---------- End matter ----------
const endMatter = [
  H1('Competing interests'),
  P('The author is developing a platform for recording AI and author contributions to manuscripts (Auctora). No other competing interests are declared.'),
  H1('Authorship contributions (CRediT)'),
  P('Haeseong Han: conceptualization, methodology, investigation, data curation, formal analysis, visualization, writing – original draft, writing – review and editing.'),
  H1('Acknowledgements'),
  P('Statement on AI-assisted writing and analysis: Claude (Claude Opus 5.5; Anthropic) was used to draft and translate the manuscript text, write and run code for data retrieval, classification and statistical analysis, classify uncertain statements and write the plotting code for Figure 1; Google Gemini (Google) was used to recompute the statistical results. The author reviewed and edited all output and takes full responsibility for the content. Details are given in the Methods (Use of AI tools) and Supplementary File 1. An earlier, shorter version of this manuscript was posted as a preprint on MetaArXiv (https://doi.org/10.31222/osf.io/dbxak_v1).'),
  H1('Data-sharing statement'),
  P('The sample data, classification results, analysis code and record of AI use are openly available under a CC BY 4.0 licence at Zenodo (https://doi.org/10.5281/zenodo.25186134) and GitHub (https://github.com/hashHan/ai-nonuse-declaration-frontiers).'),
  H1('Funding'),
  P('This study received no funding. The author had full access to all data in the study and had final responsibility for the decision to submit for publication.'),
];

// ---------- References (Vancouver) ----------
const refs = [
  'Kobak D, González-Márquez R, Horvát EÁ, et al. Delving into LLM-assisted writing in biomedical publications through excess vocabulary. *Sci Adv* 2025;11(27):eadt3813. https://doi.org/10.1126/sciadv.adt3813',
  'Linardon J, Messer M, Anderson C, et al. Role of large language models in mental health research: an international survey of researchers’ practices and perspectives. *BMJ Ment Health* 2025;28(1):e301787. https://doi.org/10.1136/bmjment-2025-301787',
  'He Y, Bu Y. Academic journals’ AI policies fail to curb the surge in AI-assisted academic writing. *Proc Natl Acad Sci U S A* 2026;123(9):e2526734123. https://doi.org/10.1073/pnas.2526734123',
  'Perlis RH, Flanagin A, Kendall-Taylor J, et al. Author disclosure of use of AI in submissions to 13 JAMA Network journals. *JAMA* 2026;335(8):717–719. https://doi.org/10.1001/jama.2025.25300',
  'AlFayyad I, Zeegers MP, Bouter L, et al. Self-disclosed use of AI in research submissions to BMJ journals. *JAMA* 2026;335(8):719–721. https://doi.org/10.1001/jama.2025.25688',
  'Jarrett P, Farooqi S, Quinn G, et al. Artificial intelligence transparency statements and publication governance in medical literature: cross-sectional analysis of 97,916 articles, 2015–2026. *Res Integr Peer Rev* 2026. Published online 13 October 2026. https://doi.org/10.1186/s41073-026-00260-9',
  'von Elm E, Altman DG, Egger M, et al. Strengthening the Reporting of Observational Studies in Epidemiology (STROBE) statement: guidelines for reporting observational studies. *BMJ* 2007;335(7624):806–808. https://doi.org/10.1136/bmj.39335.541782.AD',
];
const references = [H1('References'), ...refs.map((r, i) => P(`${i + 1}. ${r}`))];

// ---------- Tables ----------
const SINGLE = { line: 276 };
const cell = (t, w, head) => new TableCell({
  width: { size: w, type: WidthType.DXA },
  shading: head ? { type: ShadingType.CLEAR, fill: 'E7E6E6', color: 'auto' } : undefined,
  margins: { top: 60, bottom: 60, left: 100, right: 100 },
  children: [new Paragraph({ spacing: SINGLE, children: [new TextRun({ text: t, bold: !!head, size: 22 })] })],
});
function table(W, rows) {
  return new Table({ width: { size: W.reduce((a, b) => a + b), type: WidthType.DXA }, columnWidths: W,
    rows: rows.map((r, i) => new TableRow({ tableHeader: i === 0, children: r.map((t, j) => cell(t, W[j], i === 0)) })) });
}
const t1 = table([1500, 1700, 1900, 1800, 2400], [
  ['Quarter', 'Articles, n', 'Declared non-use, n', 'Declared use, n', 'Non-use, % (95% CI)'],
  ['2025 Q3', '190', '176', '14', '92.6 (88.0–95.6)'],
  ['2025 Q4', '194', '185', '9', '95.4 (91.4–97.5)'],
  ['2026 Q1', '191', '166', '25', '86.9 (81.4–91.0)'],
  ['2026 Q2', '195', '165', '30', '84.6 (78.9–89.0)'],
  ['2026 Q3', '194', '140', '54', '72.2 (65.5–78.0)'],
  ['2026 Q4', '188', '128', '60', '68.1 (61.1–74.3)'],
  ['Total', '1,152', '960', '192', '83.3'],
]);
const t2 = table([1500, 1900, 1900, 1900, 1400], [
  ['Quarter', 'Research, n (%)', 'Review, n (%)', 'Other, n (%)', 'Total, n'],
  ['2025 Q3', '129 (67.9)', '39 (20.5)', '22 (11.6)', '190'],
  ['2025 Q4', '116 (59.8)', '49 (25.3)', '29 (14.9)', '194'],
  ['2026 Q1', '115 (60.2)', '34 (17.8)', '42 (22.0)', '191'],
  ['2026 Q2', '123 (63.1)', '39 (20.0)', '33 (16.9)', '195'],
  ['2026 Q3', '118 (60.8)', '44 (22.7)', '32 (16.5)', '194'],
  ['2026 Q4', '110 (58.5)', '44 (23.4)', '34 (18.1)', '188'],
  ['Total', '711 (61.7)', '249 (21.6)', '192 (16.7)', '1,152'],
  ['Declaring non-use, %', '85.2', '79.9', '80.7', '83.3'],
]);
const tables = [
  BR(),
  P('**Table 1.** Generative AI declarations in Frontiers articles by quarter', { keepNext: true }),
  t1,
  P('CI, confidence interval. The fourth quarter of 2026 extends through 14 December. CIs are Wilson intervals.', { spacing: SINGLE }),
  BR(),
  P('**Table 2.** Article types in the analytic sample by quarter', { keepNext: true }),
  t2,
  P('Reviews include narrative and systematic reviews; other includes case reports, editorials, brief reports, methods articles and commentaries.', { spacing: SINGLE }),
];

// ---------- Figure ----------
const img = fs.readFileSync('figure.png');
const figure = [
  BR(),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { line: 240, lineRule: 'auto' }, children: [new ImageRun({ type: 'png', data: img, transformation: { width: 576, height: 369 } })] }),
  P('**Figure 1.** Proportion of Frontiers articles declaring non-use of generative AI by quarter. Points show the percentage of articles declaring non-use; error bars indicate Wilson 95% confidence intervals. Europe PMC random sample of 1,152 Frontiers articles, third quarter of 2025 to fourth quarter of 2026 (through 14 December). The figure was produced with Python plotting code written with the assistance of an AI tool (Claude; Anthropic) and checked by the author.'),
];

const footer = new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT] })] })] });
const page = { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } };

// word counts
const strip = s => s.replace(/\^[^^]+\^/g, '').replace(/\*/g, '');
const bodyTexts = []; // filled by re-parsing source strings
module.exports = { TITLE };

(async () => {
  const doc = new Document({ styles, sections: [{ properties: { page }, footers: { default: footer },
    children: [...titlePage, ...abstract, ...body, ...endMatter, ...references, ...tables, ...figure] }] });
  let buf = await Packer.toBuffer(doc);
  fs.writeFileSync('Manuscript - Han.docx', buf);
})();
