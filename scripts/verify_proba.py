"""Independent computation of every Probabilité et Statistique answer key.

Exact Fractions for descriptive statistics, counting and discrete laws; scipy.stats
for the lois usuelles; sympy for the densities. The stored answers of pr-* math
questions are then compared with these values.

    npx vite-node scripts/dump_code.ts > scripts/.code_dump.json
    python scripts/verify_proba.py
"""
import json, math, os, sys
from fractions import Fraction as Fr
from itertools import product

import numpy as np
import sympy as sp
from scipy import stats

HERE = os.path.dirname(os.path.abspath(__file__))
EXPECT = {}
NOTES = []

# ------------------------------------------------------------------ statistique descriptive (convention du cours : variance en 1/n)
data = [4, 8, 6, 5, 3, 8, 9, 7]
n = len(data)
xs = sorted(data)
mean = Fr(sum(data), n)
var = Fr(sum(x * x for x in data), n) - mean ** 2


def quantile(p):
    """Course rule: np integer -> (x_(np)+x_(np+1))/2 ; otherwise x_(ceil(np))."""
    npv = Fr(n) * p
    if npv.denominator == 1:
        k = int(npv)
        return Fr(xs[k - 1] + xs[k], 2)
    return Fr(xs[math.ceil(npv) - 1])


EXPECT["pr-s01"] = round(1 + 3.3 * math.log10(100))          # Sturges, n = 100
EXPECT["pr-s02"] = mean
EXPECT["pr-s03"] = quantile(Fr(1, 2))
EXPECT["pr-s04"] = var
EXPECT["pr-s05"] = quantile(Fr(1, 4))
EXPECT["pr-s06"] = quantile(Fr(3, 4)) - quantile(Fr(1, 4))
EXPECT["pr-s07"] = max(data) - min(data)
EXPECT["pr-s08"] = max(set(data), key=data.count)
NOTES.append(f"mean {mean} var {var} sd {float(var)**.5:.4f} Q1 {quantile(Fr(1,4))} Q3 {quantile(Fr(3,4))}")
assert abs(float(var) - np.var(data)) < 1e-12 and float(mean) == np.mean(data)
EXPECT["pr-s09"] = 3 ** 2 * 9              # Var(3X - 5) with Var X = 9
EXPECT["pr-s10"] = Fr(4, 20)               # coefficient of variation sigma/mean
# regression
X = [1, 2, 3, 4, 5]; Y = [2, 4, 5, 4, 5]
mx, my = Fr(sum(X), 5), Fr(sum(Y), 5)
cov = sum((a - mx) * (b - my) for a, b in zip(X, Y)) / 5
vx = sum((a - mx) ** 2 for a in X) / 5
vy = sum((b - my) ** 2 for b in Y) / 5
slope = cov / vx; icpt = my - slope * mx
EXPECT["pr-s11"] = cov; EXPECT["pr-s12"] = slope; EXPECT["pr-s13"] = icpt
EXPECT["pr-s14"] = icpt + slope * 6
r = float(cov) / math.sqrt(float(vx) * float(vy))
EXPECT["pr-s15"] = r
lr = stats.linregress(X, Y)
assert abs(lr.slope - float(slope)) < 1e-12 and abs(lr.intercept - float(icpt)) < 1e-12 and abs(lr.rvalue - r) < 1e-12
assert abs(r - math.sqrt(0.6)) < 1e-12

# ------------------------------------------------------------------ dénombrement
C = math.comb; A = lambda n_, k: math.perm(n_, k)
EXPECT["pr-c01"] = C(10, 3); EXPECT["pr-c02"] = A(10, 3)
EXPECT["pr-c03"] = math.factorial(5) // (math.factorial(2) * math.factorial(2))   # MAMAN
EXPECT["pr-c04"] = 10 ** 4
EXPECT["pr-c05"] = C(3 + 5 - 1, 5)
EXPECT["pr-c06"] = C(7, 3)
EXPECT["pr-c07"] = sum(C(6, k) for k in range(7))
EXPECT["pr-c08"] = math.factorial(5)
EXPECT["pr-c09"] = C(5, 2) * C(4, 2)
EXPECT["pr-c10"] = 26 ** 3 * 10 ** 2
# brute-force checks
assert len({"".join(p) for p in __import__("itertools").permutations("MAMAN")}) == 30
assert sum(1 for _ in product(range(10), repeat=4)) == 10 ** 4

# ------------------------------------------------------------------ probabilités
EXPECT["pr-p01"] = Fr(sum(1 for a, b in product(range(1, 7), repeat=2) if a + b == 7), 36)
EXPECT["pr-p02"] = Fr(5, 8) * Fr(4, 7)
EXPECT["pr-p03"] = Fr(5, 10) + Fr(4, 10) - Fr(7, 10)          # P(A∩B)
assert EXPECT["pr-p03"] == Fr(5, 10) * Fr(4, 10)               # independent
pm, sens, fp = Fr(1, 100), Fr(95, 100), Fr(5, 100)
ptest = pm * sens + (1 - pm) * fp
EXPECT["pr-p04"] = pm * sens / ptest
EXPECT["pr-p05"] = ptest
EXPECT["pr-p06"] = Fr(12, 100) / Fr(4, 10)
EXPECT["pr-p07"] = 1 - Fr(5, 6) ** 3
assert EXPECT["pr-p07"] == Fr(sum(1 for t in product(range(1, 7), repeat=3) if 6 in t), 216)
EXPECT["pr-p08"] = Fr(3, 10) + Fr(5, 10)

# ------------------------------------------------------------------ variables discrètes
vals = [0, 1, 2]; pr = [Fr(2, 10), Fr(5, 10), Fr(3, 10)]
EX = sum(v * p for v, p in zip(vals, pr)); EX2 = sum(v * v * p for v, p in zip(vals, pr))
EXPECT["pr-d01"] = EX; EXPECT["pr-d02"] = EX2 - EX ** 2
EXPECT["pr-d03"] = 2 * EX + 1; EXPECT["pr-d04"] = EX2
EXPECT["pr-d05"] = Fr(25, 100)                                   # Bienaymé-Tchebychev: sigma^2 / t^2
EXPECT["pr-d06"] = Fr(10) * Fr(3, 10); EXPECT["pr-d07"] = 10 * Fr(3, 10) * Fr(7, 10)
EXPECT["pr-d08"] = stats.binom.pmf(2, 10, 0.3)
EXPECT["pr-d09"] = Fr(3, 4) ** 2 * Fr(1, 4)                      # G(1/4): P(X=3) = q^2 p, X = number of trials
assert abs(float(EXPECT["pr-d09"]) - stats.geom.pmf(3, 0.25)) < 1e-12
EXPECT["pr-d10"] = Fr(1, 1) / Fr(1, 4)                           # E = 1/p
EXPECT["pr-d11"] = stats.poisson.pmf(0, 2)
EXPECT["pr-d12"] = 1 - stats.poisson.pmf(0, 2)
EXPECT["pr-d13"] = stats.poisson.pmf(2, 2)
EXPECT["pr-d14"] = Fr(7, 2); EXPECT["pr-d15"] = Fr(35, 12)
assert abs(np.var(range(1, 7)) - 35 / 12) < 1e-12 and np.mean(range(1, 7)) == 3.5
EXPECT["pr-d16"] = 12 * Fr(4, 10)                               # B(5,.4)+B(7,.4) = B(12,.4)
EXPECT["pr-d17"] = stats.poisson.pmf(0, 4)                      # P(1.5)+P(2.5) = P(4)
EXPECT["pr-d18"] = Fr(3, 10) * Fr(7, 10)
EXPECT["pr-d19"] = stats.poisson.pmf(1, 2)                      # B(100,0.02) ~ P(2): P(X=1)
NOTES.append(f"binom exact P(X=1) for B(100,.02): {stats.binom.pmf(1,100,0.02):.5f}, poisson approx {EXPECT['pr-d19']:.5f}")
EXPECT["pr-d20"] = Fr(1, 4)    # geometric variance q/p^2 for p=1/2 ... placeholder replaced below
EXPECT["pr-d20"] = Fr(1, 2) / Fr(1, 4)      # q/p^2 with p=1/2: (1/2)/(1/4) = 2

# ------------------------------------------------------------------ variables continues
x = sp.symbols("x", positive=True)
f = 3 * x ** 2
assert sp.integrate(f, (x, 0, 1)) == 1
EXPECT["pr-k01"] = sp.integrate(x * f, (x, 0, 1))
EXPECT["pr-k02"] = sp.integrate(x ** 2 * f, (x, 0, 1)) - sp.integrate(x * f, (x, 0, 1)) ** 2
EXPECT["pr-k03"] = sp.integrate(f, (x, sp.Rational(1, 2), 1))
EXPECT["pr-k04"] = sp.Rational(1, 2) ** 3                            # F(1/2) = x^3
c = sp.symbols("c")
EXPECT["pr-k05"] = sp.solve(sp.integrate(c * x, (x, 0, 2)) - 1, c)[0]
EXPECT["pr-k06"] = Fr(2 + 8, 2); EXPECT["pr-k07"] = Fr((8 - 2) ** 2, 12); EXPECT["pr-k08"] = Fr(4 - 2, 8 - 2)
EXPECT["pr-k09"] = Fr(1) / Fr(1, 2); EXPECT["pr-k10"] = Fr(1) / Fr(1, 2) ** 2
EXPECT["pr-k11"] = math.exp(-0.5 * 3)
EXPECT["pr-k12"] = stats.expon.sf(3, scale=2)                            # memoryless: P(X>5 | X>2) = P(X>3)
cond = stats.expon.sf(5, scale=2) / stats.expon.sf(2, scale=2)
assert abs(cond - EXPECT["pr-k12"]) < 1e-12
Nrm = stats.norm
EXPECT["pr-k13"] = Nrm.cdf(1)                                            # X ~ N(10,4): P(X<=12) = Phi(1)
EXPECT["pr-k14"] = Nrm.cdf(1) - Nrm.cdf(-1)
EXPECT["pr-k15"] = 1 - Nrm.cdf(1.5)
EXPECT["pr-k16"] = 10 + 1.96 * 2
assert abs(Nrm.ppf(0.975) - 1.96) < 1e-3
EXPECT["pr-k17"] = Fr(13)                                                # N(3,4)+N(5,9): variance 13
EXPECT["pr-k18"] = Nrm.cdf((55.5 - 50) / 5)                              # B(100,.5) ~ N(50,25), correction
EXPECT["pr-k19"] = Nrm.cdf((40.5 - 36) / 6)                              # P(36) ~ N(36,36)
EXPECT["pr-k20"] = Fr(65 - 50, 10)
EXPECT["pr-k21"] = 2 ** 2 * 4 + 3 ** 2 * 1
EXPECT["pr-k22"] = Nrm.cdf(-1)
NOTES.append(f"exact binom P(X<=55) {stats.binom.cdf(55,100,.5):.4f} vs approx {EXPECT['pr-k18']:.4f}; exact poisson P(X<=40) {stats.poisson.cdf(40,36):.4f} vs approx {EXPECT['pr-k19']:.4f}")
EXPECT["pr-k23"] = 5 / 2          # uniform on [0,5]: P(X<=2.5) etc placeholder removed below
del EXPECT["pr-k23"]


def to_number(expr):
    e = expr.replace("^", "**")
    return float(sp.sympify(e, locals={"e": sp.E, "pi": sp.pi}).evalf())


def main():
    for t in NOTES: print("note:", t)
    data_ = json.load(open(os.path.join(HERE, ".code_dump.json"), encoding="utf-8"))
    by_id = {q["id"]: q for q in data_}
    bad = cnt = 0
    for qid, want in EXPECT.items():
        q = by_id.get(qid)
        if q is None or q["type"] != "math":
            continue
        got = to_number(q["answer"]); w = float(want)
        tol = 1e-9 * max(1, abs(w))
        ok = abs(got - w) <= tol
        # decimal answers are allowed to be a rounded table value (the question has a tol)
        if not ok and q["answer"].replace(".", "", 1).replace("-", "", 1).isdigit() and abs(got - w) <= 6e-4:
            ok = True
        cnt += 1; bad += 0 if ok else 1
        print(("OK   " if ok else "FAIL ") + qid + ("" if ok else f"  stored {q['answer']} ({got}) != computed {w}"))
    missing = [k for k in EXPECT if k not in by_id]
    if missing: print("computed but no question:", missing)
    print(f"{cnt - bad}/{cnt} Proba math answers match the independent computation")
    sys.exit(1 if bad else 0)


main()
