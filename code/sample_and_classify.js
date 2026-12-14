// Frontiers generative AI declaration sampling and classification
// Run in a browser console on a page at https://www.ebi.ac.uk (same origin as the Europe PMC REST API).
// Written and run by Claude (Anthropic) on 2026-12-14 through Claude in Chrome. Results are stored in window.J.res
// and in localStorage('J_res'). Reconstructed here from the code that was executed.

window.J = { pool: {}, sample: {}, res: [] };

(async () => {
  // Seeded PRNG (mulberry32), seed 20261214, for a reproducible sample
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const rnd = mulberry(20261214);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const Q = {
    '2025Q3': ['2025-07-01', '2025-09-30'], '2025Q4': ['2025-10-01', '2025-12-31'],
    '2026Q1': ['2026-01-01', '2026-03-31'], '2026Q2': ['2026-04-01', '2026-06-30'],
    '2026Q3': ['2026-07-01', '2026-09-30'], '2026Q4': ['2026-10-01', '2026-12-14']
  };
  const api = '/europepmc/webservices/rest/';
  const getJ = async u => { for (let k = 0; k < 3; k++) { try { const r = await fetch(u); if (r.ok) return await r.json(); } catch (e) {} await new Promise(s => setTimeout(s, 2000)); } throw 'fail'; };

  // Stage 1: 15 random days per quarter; Stage 2: 200 random articles from all articles on those days
  for (const [q, [s, e]] of Object.entries(Q)) {
    const days = [];
    for (let d = new Date(s + 'T00:00:00Z'); d <= new Date(e + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) days.push(d.toISOString().slice(0, 10));
    const pick = shuffle(days.slice()).slice(0, 15);
    let pool = [];
    await Promise.all(pick.map(async day => {
      const j = await getJ(api + 'search?format=json&pageSize=1000&resultType=idlist&query=' + encodeURIComponent(`DOI:10.3389* AND FIRST_PDATE:${day} AND HAS_FT:y`));
      pool = pool.concat(j.resultList.result.filter(r => r.pmcid).map(r => ({ id: r.pmcid, day })));
    }));
    pool.sort((a, b) => a.id < b.id ? -1 : 1);
    J.pool[q] = pool.length;
    J.sample[q] = shuffle(pool).slice(0, 200);
  }

  // Classification of the "Generative AI statement" section
  const neg = /(\bno\b[^.]{0,40}\b(gen(erative)?\s*-?\s*ai|artificial intelligence|ai)\b[^.]{0,40}\b(was|were)\s+used)|((was|were)\s+not\s+used)|(did\s+not\s+use)|(\bnot\s+used\b)/i;
  const tools = /chatgpt|\bgpt-?\d|claude|gemini|bard|grammarly|deepl|copilot|quillbot|deepseek|perplexity|doubao|kimi|qwen|ernie|llama|writefull|paperpal|wordvice|curie|trinka/i;
  const tasks = []; for (const [q, arr] of Object.entries(J.sample)) arr.forEach(o => tasks.push({ q, ...o }));
  let idx = 0;
  async function worker() {
    while (idx < tasks.length) {
      const t = tasks[idx++]; const rec = { q: t.q, id: t.id, day: t.day };
      let txt = null;
      for (let k = 0; k < 4 && txt === null; k++) { try { const r = await fetch(api + t.id + '/fullTextXML'); if (r.ok) txt = await r.text(); } catch (e) {} if (txt === null) await new Promise(s => setTimeout(s, 2000)); }
      if (txt === null) { rec.cat = 'FETCHFAIL'; }
      else {
        const d = new DOMParser().parseFromString(txt, 'text/xml');
        rec.type = (d.querySelector('article') || { getAttribute: () => '' }).getAttribute('article-type');
        let sec = '';
        d.querySelectorAll('sec,fn-group,fn,notes,ack').forEach(n => { const ti = n.querySelector(':scope > title'); if (!sec && ti && /(generative|gen)\s*-?\s*ai|artificial intelligence/i.test(ti.textContent)) sec = n.textContent.replace(/\s+/g, ' ').trim(); });
        if (!sec) rec.cat = 'NOSTMT';
        else { const body = sec.replace(/^.*?statement\s*/i, ''); rec.txt = body.slice(0, 300); const isNeg = neg.test(body.split(/[.]/)[0] + '.'); rec.cat = isNeg ? 'NEG' : 'POS'; rec.tool = tools.test(body); rec.contra = isNeg && tools.test(body); }
      }
      J.res.push(rec);
    }
  }
  await Promise.all(Array.from({ length: 12 }, worker));

  // Final class: only statements beginning "The author(s) declare(d) ..." are classified;
  // otherwise OTHER (an AI-topic body section was captured), rechecked by hand.
  const first = s => (s || '').split(/(?<=\.)\s|(?<=manuscript\.)/)[0];
  J.res.forEach(r => {
    if (r.cat !== 'NEG' && r.cat !== 'POS') { r.c2 = r.cat; return; }
    const f = first(r.txt);
    if (!/^the author(\(s\)|s)? declare/i.test(f) || /financial support/i.test(f)) { r.c2 = 'OTHER'; return; }
    r.c2 = /(not used|\bno\s+(gen(erative)?\s*ai|ai)\b)/i.test(f) ? 'NEG' : (/(was|were) used/i.test(f) ? 'POS' : 'OTHER');
  });
  localStorage.setItem('J_res', JSON.stringify(J.res));
})();
