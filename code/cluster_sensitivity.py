"""Sensitivity analysis: logistic regression of non-use on quarter (1-6),
with standard errors clustered by publication date.

Builds the analytic sample (n = 1,152) from the raw CSV and the manual recheck,
then compares ordinary and cluster-robust standard errors.
"""
import csv
import collections
import pandas as pd
import statsmodels.formula.api as smf

raw = list(csv.DictReader(open("data/raw/frontiers_ai_statement_sample_2025Q3-2026Q4.csv", encoding="utf-8-sig")))
recheck = {r["pmcid"]: r["final_judgment"] for r in csv.DictReader(open("data/processed/recheck_23.csv", encoding="utf-8-sig"))}
order = {"2025Q3": 1, "2025Q4": 2, "2026Q1": 3, "2026Q2": 4, "2026Q3": 5, "2026Q4": 6}

rows = []
for r in raw:
    if r["article_type"] == "correction" or r["final_class"] == "FETCHFAIL":
        continue
    cls = r["final_class"]
    if r["pmcid"] in recheck:
        cls = {"미사용": "NEG", "사용": "POS", "선언 없음": "NOSTMT"}[recheck[r["pmcid"]]]
    if cls not in ("NEG", "POS"):
        continue
    rows.append({"quarter": r["quarter"], "t": order[r["quarter"]], "day": r["pub_date"], "nonuse": int(cls == "NEG")})

df = pd.DataFrame(rows)
print("n =", len(df), "| days =", df.day.nunique())
print(df.groupby("quarter").nonuse.agg(["sum", "count"]))

m = smf.logit("nonuse ~ t", data=df)
plain = m.fit(disp=0)
clus = m.fit(disp=0, cov_type="cluster", cov_kwds={"groups": pd.factorize(df.day)[0]})
for name, f in (("ordinary", plain), ("clustered by day", clus)):
    b, se, z, p = f.params["t"], f.bse["t"], f.tvalues["t"], f.pvalues["t"]
    lo, hi = f.conf_int().loc["t"]
    print(f"{name:17s} OR per quarter = {__import__("math").exp(b):.3f} "
          f"(95% CI {__import__('math').exp(lo):.3f}-{__import__('math').exp(hi):.3f}), SE = {se:.4f}, z = {z:.2f}, p = {p:.2e}")
print(f"SE inflation (clustered / ordinary) = {clus.bse['t'] / plain.bse['t']:.2f}; design effect ~ {(clus.bse['t'] / plain.bse['t'])**2:.2f}")

# Article type adjustment (research / review incl. systematic / other), clustered by day
type_of = {r["pmcid"]: r["article_type"] for r in raw}
grp = []
for r in raw:
    if r["article_type"] == "correction" or r["final_class"] == "FETCHFAIL":
        continue
    cls = r["final_class"]
    if r["pmcid"] in recheck:
        cls = {"미사용": "NEG", "사용": "POS", "선언 없음": "NOSTMT"}[recheck[r["pmcid"]]]
    if cls in ("NEG", "POS"):
        t_ = r["article_type"]
        grp.append("research" if t_ == "research-article" else "review" if t_ in ("review-article", "systematic-review") else "other")
df["type"] = grp
print(pd.crosstab(df.quarter, df.type, margins=True))
print(df.groupby("type").nonuse.mean().round(3))
adj = smf.logit("nonuse ~ t + C(type)", data=df).fit(disp=0, cov_type="cluster", cov_kwds={"groups": pd.factorize(df.day)[0]})
lo, hi = adj.conf_int().loc["t"]
m_ = __import__("math")
print(f"type-adjusted OR per quarter = {m_.exp(adj.params['t']):.3f} ({m_.exp(lo):.3f}-{m_.exp(hi):.3f}), p = {adj.pvalues['t']:.2e}")
