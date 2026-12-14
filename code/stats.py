"""Quarterly non-use proportions (Wilson 95% CI) and Cochran-Armitage test for trend.

Input: data/processed/quarterly_results.csv
Expected output: z = -8.62, chi-square = 74.36, p < 0.001
"""
import csv
from math import sqrt
from statistics import NormalDist

rows = list(csv.DictReader(open("data/processed/quarterly_results.csv")))
x = [int(r["non_use"]) for r in rows]
n = [int(r["n"]) for r in rows]
t = [int(r["order"]) for r in rows]


def wilson(k, m, z=1.96):
    p = k / m
    den = 1 + z * z / m
    c = (p + z * z / (2 * m)) / den
    h = z * sqrt(p * (1 - p) / m + z * z / (4 * m * m)) / den
    return c - h, c + h


for r, k, m in zip(rows, x, n):
    lo, hi = wilson(k, m)
    print(f"{r['quarter']}: {100*k/m:.1f}% ({100*lo:.1f}-{100*hi:.1f}), n={m}")

N = sum(n)
pbar = sum(x) / N
T = sum(ti * (xi - ni * pbar) for ti, xi, ni in zip(t, x, n))
V = pbar * (1 - pbar) * (sum(ni * ti**2 for ti, ni in zip(t, n)) - sum(ni * ti for ti, ni in zip(t, n)) ** 2 / N)
z = T / sqrt(V)
print(f"Cochran-Armitage: T={T:.1f}, SE={sqrt(V):.1f}, z={z:.2f}, chi2={z*z:.2f}, p={2*(1-NormalDist().cdf(abs(z))):.2e}")

# R equivalent:
# x <- c(176,185,166,165,140,128); n <- c(190,194,191,195,194,188)
# prop.trend.test(x, n, score = 1:6)
