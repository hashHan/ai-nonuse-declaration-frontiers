const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType, Footer, PageNumber } = require('docx');
const FONT='Times New Roman';
const styles={ default:{ document:{ run:{ font:FONT, size:24 }, paragraph:{ spacing:{ line:360, lineRule:'auto', after:120 } } } },
  paragraphStyles:[
    { id:'Title', name:'Title', basedOn:'Normal', run:{ font:FONT, size:28, bold:true }, paragraph:{ spacing:{ before:0, after:200 }, keepNext:true } },
    { id:'Heading1', name:'Heading 1', basedOn:'Normal', next:'Normal', run:{ font:FONT, size:24, bold:true }, paragraph:{ spacing:{ before:200, after:80 }, keepNext:true, outlineLevel:0 } } ] };
const page={ size:{ width:11906, height:16838 }, margin:{ top:1440, bottom:1440, left:1440, right:1440 } };
const footer=new Footer({ children:[ new Paragraph({ alignment:AlignmentType.CENTER, children:[ new TextRun({ children:[PageNumber.CURRENT] }) ] }) ] });
const P=(c)=>new Paragraph({ children:(Array.isArray(c)?c:[c]).map(t=>typeof t==='string'?new TextRun(t):t) });
const B=t=>new TextRun({ text:t, bold:true });
const T=t=>new Paragraph({ style:'Title', children:[new TextRun(t)] });
const H=t=>new Paragraph({ style:'Heading1', children:[new TextRun(t)] });
const TITLE='Declining proportion of generative AI non-use declarations under a mandatory disclosure form: a serial cross-sectional study';
const DOI='https://doi.org/10.5281/zenodo.25186134';
const doc=(kids)=>new Document({ styles, sections:[{ properties:{ page }, footers:{ default:footer }, children:kids }] });

const s1=doc([
  T('Supplementary File 1. Additional methods and record of AI use'),
  P(['Han H. ', new TextRun({ text:TITLE+'.', italics:true })]),
  H('Sampling'),
  P('For each quarter, 15 publication days were drawn at random, and 200 articles were drawn at random from all Frontiers articles with full text in Europe PMC that were first published on those days (Europe PMC query: DOI:10.3389* AND FIRST_PDATE:<day> AND HAS_FT:y). The random number generator was seeded (seed 20261214) so that the sample can be reproduced.'),
  H('Classification'),
  P('The Generative AI statement section was extracted from the full-text XML of each article. Statements whose first sentence began “The author(s) declare(d)” were classified as declaring non-use if they stated that generative AI was not used, and as declaring use if they stated that it was used. Statements not matching this pattern, and sections captured from article bodies, were reviewed against the full text.'),
  H('AI-assisted review of uncertain classifications'),
  P('On 14 December 2026, Claude (Claude Opus 5.5; Anthropic) opened the full text of each of the 23 articles with uncertain automated classification and classified the author declaration as non-use, use or no statement, using the same first-sentence rule. The author then classified the same 23 articles from the full text without access to Claude’s judgements, with articles presented in random order. Agreement was 21 of 23 (91.3%; κ = 0.87). Both disagreements were articles that declared non-use and discussed AI in the body text; they were resolved as non-use after joint review of the declaration section.'),
  H('Description of AI use and prompts'),
  P('The study was conducted in conversational sessions with Claude (Claude Opus 5.5; Anthropic) on 13 and 14 December 2026, with further sessions for revision and formatting. The author gave instructions in natural language (mostly Korean) at each step. The main instructions were to:'),
  P('(1) draft PubMed search strategies on disclosure of generative AI use and screen the retrieved records;'),
  P('(2) write and run JavaScript code to sample Frontiers articles from Europe PMC with a fixed seed, retrieve full-text XML and classify Generative AI statements using the first-sentence rule;'),
  P('(3) classify the 23 uncertain articles from the full text using the same rule, without the author’s judgements being shared;'),
  P('(4) compute quarterly proportions, Wilson confidence intervals, the Cochran–Armitage test and clustered logistic regression models in Python, and draw the figure;'),
  P('(5) draft the manuscript in Korean, translate it into English and revise it according to the author’s comments.'),
  P('The author decided the research question, design, expected direction and interpretation; checked each reference against its source; classified the 23 uncertain articles independently; and recomputed the statistical results by entering the input values and formulas separately into Google Gemini (Google) without disclosing the expected results. A stepwise log of AI use, including the instructions given, is archived at ' + DOI + ' (docs/ai_use_log.md and docs/conversation_summary.md).'),
  H('Code and data'),
  P('Data retrieval and classification used JavaScript calls to the Europe PMC REST API. Analyses used Python 3.13 and statsmodels 0.15.0. Data and code are available at ' + DOI + '.'),
]);

const rows=[
  ['Title and abstract','1','Indicate the study design; informative abstract','Title; Abstract'],
  ['Introduction','2','Scientific background and rationale','Introduction, paragraphs 1–2'],
  ['','3','Specific objectives, including prespecified hypotheses','Introduction, paragraph 3'],
  ['Methods','4','Key elements of study design','Methods, Design and data source'],
  ['','5','Setting, locations and relevant dates','Methods, Design and data source; Study period'],
  ['','6','Eligibility criteria and sources and methods of selection','Methods, Sampling; Classification; Supplementary File 1'],
  ['','7','Define outcomes, exposures and other variables','Methods, Statistical analysis'],
  ['','8','Data sources and measurement','Methods, Classification; Supplementary File 1'],
  ['','9','Efforts to address potential sources of bias','Methods, Classification (blinded reclassification)'],
  ['','10','How the study size was arrived at','Methods, Sampling'],
  ['','11','Handling of quantitative variables','Methods, Statistical analysis (quarter as ordinal)'],
  ['','12','Statistical methods, missing data, sampling strategy, sensitivity analyses','Methods, Statistical analysis; Results, paragraph 1'],
  ['Results','13','Numbers at each stage and reasons for exclusion','Results, paragraph 1'],
  ['','14','Characteristics of the sample; missing data','Results, paragraph 2; Table 2'],
  ['','15','Numbers of outcome events or summary measures','Table 1'],
  ['','16','Unadjusted and adjusted estimates with precision','Results, paragraph 2; Table 1; Figure 1'],
  ['','17','Other analyses (subgroups, sensitivity analyses)','Results, paragraph 2 (clustered and article-type-adjusted models)'],
  ['Discussion','18','Summarize key results','Discussion, paragraph 1'],
  ['','19','Limitations','Discussion, Strengths and limitations'],
  ['','20','Cautious overall interpretation','Discussion, paragraphs 2–3; Conclusions'],
  ['','21','Generalizability','Discussion, Strengths and limitations'],
  ['Other information','22','Funding','Funding'],
];
const W=[1600,700,3760,2966];
const cell=(t,w,h)=>new TableCell({ width:{ size:w, type:WidthType.DXA }, shading:h?{ type:ShadingType.CLEAR, fill:'E7E6E6', color:'auto' }:undefined, margins:{ top:60, bottom:60, left:100, right:100 }, children:[ new Paragraph({ spacing:{ line:240, lineRule:'auto', after:0 }, children:[ new TextRun({ text:t, bold:!!h, size:20 }) ] }) ] });
const tbl=new Table({ width:{ size:9026, type:WidthType.DXA }, columnWidths:W, rows:[
  new TableRow({ tableHeader:true, children:['Section','Item','Recommendation (abbreviated)','Location in manuscript'].map((t,i)=>cell(t,W[i],true)) }),
  ...rows.map(r=>new TableRow({ cantSplit:true, children:r.map((t,i)=>cell(t,W[i],false)) })) ] });
const s2=doc([ T('Supplementary File 2. STROBE checklist (cross-sectional studies)'), P(TITLE),
  P('Reporting was adapted from the STROBE statement for a serial cross-sectional meta-research study in which published articles are the unit of analysis.'), tbl ]);

const L=t=>new Paragraph({ spacing:{ line:276, lineRule:'auto', after:160 }, children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new TextRun(x):x) });
const cover=new Document({ styles, sections:[{ properties:{ page }, children:[
  L('[Date of submission]'), L('The Editor'), L('European Science Editing'),
  L([B('Re: Original article submission, “'+TITLE+'”')]),
  L('Dear Editor,'),
  L('I am submitting the enclosed original article for consideration in European Science Editing.'),
  L('Most journals now ask authors to disclose the use of generative artificial intelligence (AI), yet where disclosure is optional, an article without a statement cannot be distinguished from one whose authors did not use AI. Frontiers requires every article to declare whether generative AI was used, which provides a complete denominator. In a random sample of 1,152 Frontiers articles published from July 2025 to December 2026, the proportion declaring non-use fell from 92.6% to 68.1% (P for trend < 0.001), including within 2026, when the form and its wording were unchanged. This suggests that mandatory declarations capture a real change in author behaviour rather than a fixed artefact of the form, which is directly relevant to editors who design and monitor AI disclosure policies.'),
  L('An earlier, shorter version of this work (a research letter) was posted as a preprint on MetaArXiv (https://doi.org/10.31222/osf.io/dbxak_v1). The present manuscript is an expanded version with a structured abstract, fuller methods and results, and an additional table. The shorter version was previously submitted to JAMA and declined without external peer review; it is not under consideration elsewhere. The manuscript has not been published, and no other related manuscripts have been published or submitted. If accepted, I will update the preprint with a link to the published article.'),
  L('The author is developing a platform for recording AI and author contributions to manuscripts (Auctora); this is disclosed in the manuscript. The study received no funding. Use of generative AI is described in the Methods and in Supplementary File 1. Data and code are openly available at '+DOI+'.'),
  L('Thank you for considering this submission.'),
  L('Sincerely,'),
  new Paragraph({ spacing:{ line:276, after:0 }, children:[B('Haeseong Han, MD')] }),
  new Paragraph({ spacing:{ line:276, after:0 }, children:[new TextRun('Independent researcher, Seoul, Republic of Korea')] }),
  new Paragraph({ spacing:{ line:276, after:0 }, children:[new TextRun('haeseong.han@gmail.com · ORCID: 0009-0004-4982-1886')] }),
]}]});

(async()=>{ for (const [n,d] of [['Supplementary File 1 - Methods and AI use.docx',s1],['Supplementary File 2 - STROBE checklist.docx',s2],['Cover Letter - ESE.docx',cover]]) fs.writeFileSync('/home/claude/ese/'+n, await Packer.toBuffer(d)); })();
