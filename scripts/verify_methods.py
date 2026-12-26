"""Recompute every result used in the model answers of src/content/*/methods.ts.

Usage: python scripts/verify_methods.py
"""
import sys
from fractions import Fraction as Fr
from itertools import permutations, product
from math import comb, exp, factorial, log, sqrt

import numpy as np
import sympy as sp
from scipy import stats
from scipy.optimize import linprog

sys.stdout.reconfigure(encoding="utf-8")
failures = 0
count = 0


def check(name, ok):
    global failures, count
    count += 1
    if not bool(ok):
        failures += 1
        print("FAIL", name)


def near(name, value, expected, places=2):
    check(f"{name}: {value} vs {expected}", abs(value - expected) <= 0.5 * 10**-places + 1e-9)


x, y, t, n, h = sp.symbols("x y t n h", real=True)
R = sp.Rational
Phi = stats.norm.cdf


def analyse():
    u = 1.0
    for _ in range(60):
        v = sqrt(3 * u + 4)
        check("suite croissante et bornee", 0 <= u <= v + 1e-12 and v <= 4 + 1e-12)
        u = v
    near("limite de la suite", u, 4, 8)
    k = sp.symbols("k", positive=True)
    check("adjacentes", sp.simplify(1 / (k + 1) ** 2 + 1 / (k + 1) - 1 / k + 1 / (k * (k + 1) ** 2)) == 0)
    check("gendarmes", sp.limit((k - 1) / (k + 2), k, sp.oo) == 1 == sp.limit((k + 1) / (k + 2), k, sp.oo))
    f = sp.exp(x) + 2 * x - 3
    check("TVI", f.subs(x, R(1, 2)).evalf() < 0 < f.subs(x, 1).evalf())
    f = x + sp.log(x)
    check("reciproque", f.subs(x, 1) == 1 and 1 / sp.diff(f, x).subs(x, 1) == R(1, 2))
    for a in np.logspace(-3, 3, 50):
        check("TAF", a / (1 + a) < log(1 + a) < a)
    f = (sp.exp(x) - 1) / x
    check("prolongement f(0)", sp.limit(f, x, 0) == 1)
    check("prolongement f'(0)", sp.limit((f - 1) / x, x, 0) == R(1, 2))
    check("classe C1", sp.limit(sp.diff(f, x), x, 0) == R(1, 2))
    check("limite DL", sp.limit((x * sp.cos(x) - sp.sin(x)) / (x**2 * sp.log(1 + x)), x, 0) == -R(1, 3))
    dl = sp.series(sp.exp(-x) * sp.sqrt(1 + x), x, 0, 3).removeO()
    check("DL tangente", sp.expand(dl - (1 - x / 2 - x**2 / 8)) == 0)
    p = sp.symbols("p", positive=True)
    g = sp.sqrt(p**2 + 2 * p + 3)
    check("asymptote +oo", sp.limit((g - p - 1) * p, p, sp.oo) == 1)
    g = sp.sqrt(p**2 - 2 * p + 3)  # x = -p
    check("asymptote -oo", sp.limit((g - p + 1) * p, p, sp.oo) == 1)
    X, Y = t**2 - 2 * t, t**3 - 3 * t
    d = lambda e, i: sp.diff(e, t, i).subs(t, 1)
    check("stationnaire", (d(X, 0), d(Y, 0), d(X, 1), d(Y, 1)) == (-1, -2, 0, 0))
    check("p=2 q=3", (d(X, 2), d(Y, 2)) == (2, 6) and d(X, 2) * d(Y, 3) - d(Y, 2) * d(X, 3) == 12)
    check("tangente y=3x+1", 3 * d(X, 0) + 1 == d(Y, 0))
    X, Y = t**2 / (t - 1), t**2 / (t**2 - 1)
    check("branche y=1", sp.limit(Y, t, sp.oo) == 1 and sp.limit(X, t, sp.oo) == sp.oo)
    check("branche x=-1/2", X.subs(t, -1) == -R(1, 2) and sp.limit(abs(Y), t, -1) == sp.oo)
    check("branche oblique", sp.limit(Y / X, t, 1) == R(1, 2) and sp.limit(Y - X / 2, t, 1) == R(3, 4) - 1)


def algebre():
    X = sp.symbols("X")
    M = sp.Matrix
    fam = M([[1, 1, 0], [0, 1, 1], [1, 0, 1]])
    check("base", fam.det() != 0 and M([[1, 2, 1]]) * fam == M([[2, 3, 3]]))
    w = M([1, 1, -1, -1])
    F = M(M([[1, 1, 1, 1]]).nullspace()).reshape(3, 4)
    G = M([[1, 1, 0, 0], [0, 0, 1, 1]])
    check("Grassmann", F.rank() == 3 and G.rank() == 2 and F.col_join(G).rank() == 4)
    check("intersection", sum(w) == 0 and G.col_join(w.T).rank() == 2)
    B = M([[2, 1, 0, 0], [-3, 0, 1, 0], [1, 0, 0, 1]])
    check("hyperplan", B * M([1, -2, 3, -1]) == sp.zeros(3, 1) and B.rank() == 3)
    check("plan ABC", all(p[0] - p[1] + 2 * p[2] == 3 for p in [(1, 0, 1), (2, 1, 1), (0, 1, 2)]))
    A, nn, u, u2 = M([1, 2, -1]), M([1, 1, 3]), M([2, -1, 1]), M([1, 2, -1])
    I = A + 2 * u
    check("droite et plan", list(I) == [5, 0, 1] and nn.dot(I) == 8 and nn.dot(u2) == 0 and nn.dot(A) != 8)
    nn, P0 = M([2, -1, 2]), M([3, 1, 4])
    MH = P0 - R(nn.dot(P0) - 4, nn.dot(nn)) * nn
    check("projection", list(MH) == [1, 2, 2] and (P0 - MH).norm() == 3)
    a, b, c = M([1, 0, 2]), M([3, 1, -1]), M([0, 5, 1])
    g = (2 * a + b + c) / 4
    check("barycentre", list(g) == [R(5, 4), R(3, 2), 1] and g == (a + (b + c) / 2) / 2)
    check("division", sp.div(X**4 - 3 * X**2 + 2 * X + 1, X**2 - X + 1, X) == (X**2 + X - 3, -2 * X + 4))
    for m in range(2, 9):
        check("reste X^n", sp.expand(sp.rem(X**m, (X - 1) * (X - 2), X) - ((2**m - 1) * X + 2 - 2**m)) == 0)
    P = X**4 - 5 * X**3 + 9 * X**2 - 7 * X + 2
    check("multiplicite", [sp.diff(P, X, i).subs(X, 1) for i in range(4)] == [0, 0, 0, -6] and sp.expand((X - 1) ** 3 * (X - 2) - P) == 0)
    P = X**4 - 3 * X**3 + 2 * X**2 + 2 * X - 4
    check("factorisation", sp.expand((X**2 - 2 * X + 2) * (X - 2) * (X + 1) - P) == 0 and sp.expand(P.subs(X, 1 + sp.I)) == 0)
    check("elements simples F", sp.simplify((3 * X**2 - X + 2) / ((X - 1) * (X**2 + 1)) - 2 / (X - 1) - X / (X**2 + 1)) == 0)
    check("elements simples G", sp.simplify((X**3 + 1) / (X * (X - 1) ** 2) - 1 - 1 / X - 1 / (X - 1) - 2 / (X - 1) ** 2) == 0)


SERIE = [(0, 10, 6), (10, 20, 12), (20, 30, 16), (30, 50, 12), (50, 70, 4)]


def proba():
    a, b = sp.symbols("a b")
    s = sp.solve([b - a - 70, 6 * (a + 10) / 2 + 180 + 400 + 480 + 4 * (50 + b) / 2 - 1330], [a, b])
    check("bornes", s == {a: 0, b: 70})
    N = sum(c for *_, c in SERIE)
    dens = [c / N / (hi - lo) for lo, hi, c in SERIE]
    check("histogramme", np.allclose(dens, [0.012, 0.024, 0.032, 0.012, 0.004]))
    mean = sum((lo + hi) / 2 * c for lo, hi, c in SERIE) / N
    var = sum(((lo + hi) / 2) ** 2 * c for lo, hi, c in SERIE) / N - mean**2
    near("moyenne", mean, 26.6)
    near("variance", var, 221.44)
    near("ecart-type", sqrt(var), 14.88)
    near("CV", sqrt(var) / mean, 0.56)

    def quant(p):
        cum = 0
        for lo, hi, c in SERIE:
            if cum + c >= p * N:
                return lo + (hi - lo) * (p * N - cum) / c
            cum += c

    q1, me, q3 = quant(0.25), quant(0.5), quant(0.75)
    near("Q1", q1, 15.42); near("Me", me, 24.38); near("Q3", q3, 35.83)
    near("EIQ", q3 - q1, 20.42)
    near("moustache inf", q1 - 1.5 * (q3 - q1), -15.21)
    near("moustache sup", q3 + 1.5 * (q3 - q1), 66.46)
    near("Yule", (q3 + q1 - 2 * me) / (q3 - q1), 0.12)

    X, Y = np.array([1, 2, 4, 6, 7]), np.array([15, 11, 11, 8, 5])
    check("sommes", [X.sum(), Y.sum(), (X * X).sum(), (Y * Y).sum(), (X * Y).sum()] == [20, 50, 106, 556, 164])
    fit = stats.linregress(X, Y)
    near("r", fit.rvalue, -0.94); near("pente", fit.slope, -1.38); near("ordonnee", fit.intercept, 15.54)
    near("estimation", fit.slope * 5 + fit.intercept, 8.6, 1)

    check("denombrement", (12 * 11 * 10, comb(12, 4), comb(7, 2) * comb(5, 2), comb(12, 4) - comb(7, 4)) == (1320, 495, 210, 460))
    pD = Fr(1, 2) * Fr(2, 100) + Fr(3, 10) * Fr(4, 100) + Fr(1, 5) * Fr(5, 100)
    check("Bayes", pD == Fr(32, 1000) and Fr(1, 100) / pD == Fr(3125, 10000))

    law = [Fr(comb(3, i) * comb(7, 3 - i), comb(10, 3)) for i in range(4)]
    check("hypergeometrique", law == [Fr(35, 120), Fr(63, 120), Fr(21, 120), Fr(1, 120)] and sum(law) == 1)
    E = sum(i * p for i, p in enumerate(law)); E2 = sum(i * i * p for i, p in enumerate(law))
    check("E V", (E, E2, E2 - E * E) == (Fr(9, 10), Fr(13, 10), Fr(49, 100)))

    near("binomiale", 1 - stats.binom.cdf(1, 10, 0.03), 0.0345, 4)
    near("binom Poisson", stats.poisson.cdf(2, 3), 0.42)
    near("8.5 e^-3", 8.5 * exp(-3), 0.42)
    near("sqrt npq", sqrt(29.1), 5.39)
    near("z", 8.5 / sqrt(29.1), 1.58)
    near("Phi(1.58)", Phi(1.58), 0.9429, 4)
    near("normale 38.5", Phi(8.5 / sqrt(29.1)), 0.94)
    for a_, p_ in [(1.33, 0.9082), (0.92, 0.8212), (1.25, 0.8944)]:
        near(f"Phi({a_})", Phi(a_), p_, 4)
    near("Phi(1.645)", Phi(1.645), 0.95, 3); near("Phi(1.28)", Phi(1.28), 0.90)

    near("Poisson", 4 * exp(-3), 0.20)
    near("z1", 6.5 / sqrt(24), 1.33); near("z2", 4.5 / sqrt(24), 0.92)
    near("intervalle", Phi(6.5 / sqrt(24)) - Phi(-4.5 / sqrt(24)), 0.73)
    near("borne k", 23.5 + 1.645 * sqrt(24), 31.56)
    ks = [k for k in range(60) if 1 - Phi((k + 0.5 - 24) / sqrt(24)) <= 0.05]
    check("seuil k=32", ks[0] == 32)
    near("seuil 1.645*4.90", 23.5 + 1.645 * 4.90, 31.56)

    f = R(3, 2) * (1 - x**2)
    I = lambda e: sp.integrate(e, (x, 0, 1))
    check("densite", (I(f), I(x * f), I(x * x * f), I(x * x * f) - I(x * f) ** 2) == (1, R(3, 8), R(1, 5), R(19, 320)))
    F = sp.integrate(f, (x, 0, y))
    check("F", sp.expand(F - (3 * y - y**3) / 2) == 0 and 1 - F.subs(y, R(1, 2)) == R(5, 16))
    near("19/320", 19 / 320, 0.06); near("5/16", 5 / 16, 0.31)
    rng = np.random.default_rng(1)
    sample = -np.log(np.sqrt(rng.random(200000)))
    check("Y=-ln X ~ Exp(2)", stats.kstest(sample, "expon", args=(0, 0.5)).statistic < 0.005)

    near("exp 6", exp(-1.5), 0.22); near("exp 4", exp(-1), 0.37); near("mediane", 4 * log(2), 2.77)
    near("normale 110", Phi(1.25), 0.89); near("normale 90-110", 2 * Phi(1.25) - 1, 0.79)
    near("seuil s", 100 + 8 * 1.28, 110.24)


def lp(c, Aub, bub, maximize=True, **kw):
    r = linprog([-v for v in c] if maximize else c, A_ub=Aub, b_ub=bub, **kw)
    return r.x, (-r.fun if maximize else r.fun)


def tableau(rows, cons, cost, basis, z):
    """rows: tableau lines (coefs..., b); cons: original equalities; cost: objective; basis: columns."""
    A = sp.Matrix([[R(v) for v in r[:-1]] for r in cons]); b = sp.Matrix([r[-1] for r in cons])
    Bi = A[:, basis].inv()
    T = (Bi * A).row_join(Bi * b)
    c = sp.Matrix([cost])
    cb = sp.Matrix([[cost[j] for j in basis]])
    body, red = rows[:-1], rows[-1]
    want = sp.Matrix([[R(str(v)) for v in r] for r in body])
    delta = c - cb * Bi * A
    return T == want and list(delta) == [R(str(v)) for v in red] and (cb * Bi * b)[0] == R(str(z))


def ro():
    A, b = [[2, 1], [1, 2]], [10, 11]
    s, z = lp([4, 5], A, b)
    check("simplexe", np.allclose(s, [3, 4]) and np.isclose(z, 32))
    cons, cost = [[2, 1, 1, 0, 10], [1, 2, 0, 1, 11]], [4, 5, 0, 0]
    check("tableau 2", tableau([["3/2", 0, 1, "-1/2", "9/2"], ["1/2", 1, 0, "1/2", "11/2"], ["3/2", 0, 0, "-5/2"]], cons, cost, [2, 1], "55/2"))
    check("tableau 3", tableau([[1, 0, "2/3", "-1/3", 3], [0, 1, "-1/3", "2/3", 4], [0, 0, -1, -2]], cons, cost, [0, 1], 32))

    s, z = lp([2, 3], [[-1, -1], [-1, -3]], [-4, -6], maximize=False)
    check("deux phases", np.allclose(s, [3, 1]) and np.isclose(z, 9))
    cons = [[1, 1, -1, 0, 1, 0, 4], [1, 3, 0, -1, 0, 1, 6]]
    w = [0, 0, 0, 0, 1, 1]
    check("phase 1 T1", tableau([[1, 1, -1, 0, 1, 0, 4], [1, 3, 0, -1, 0, 1, 6], [-2, -4, 1, 1, 0, 0]], cons, w, [4, 5], 10))
    # Column a2 dropped after it leaves: rebuild T2 with an explicit elimination.
    T = sp.Matrix(cons + [[-2, -4, 1, 1, 0, 0, -10]])
    T[1, :] = T[1, :] / 3; T[0, :] = T[0, :] - T[1, :]; T[2, :] = T[2, :] + 4 * T[1, :]
    keep = [0, 1, 2, 3, 4, 6]
    check("phase 1 T2", T[:, keep] == sp.Matrix([[R(2, 3), 0, -1, R(1, 3), 1, 2], [R(1, 3), 1, 0, -R(1, 3), 0, 2], [-R(2, 3), 0, 1, -R(1, 3), 0, -2]]))
    check("phase 2", tableau([[1, 0, "-3/2", "1/2", 3], [0, 1, "1/2", "-1/2", 1], [0, 0, "3/2", "1/2"]], [[1, 1, -1, 0, 4], [1, 3, 0, -1, 6]], [2, 3, 0, 0], [0, 1], 9))

    # Dual: same optimal value as the primal (strong duality).
    p = linprog([-3, -2, 1], A_ub=[[1, 1, 1], [-2, 1, 0]], b_ub=[10, -3], A_eq=[[1, 0, 3]], b_eq=[6])
    d = linprog([10, 3, 6], A_ub=[[-1, -2, -1], [-1, 1, 0], [-1, 0, -3]], b_ub=[-3, -2, 1], bounds=[(0, None), (None, 0), (None, None)])
    check("dual", p.status == d.status == 0 and np.isclose(-p.fun, d.fun))

    s, z = lp([3, 1, 4], [[1, 1, 1], [2, 1, 2], [1, 0, 2]], [10, 24, 14])
    check("exclusion primal", np.isclose(z, 34) and 3 * 6 + 4 * 4 == 34 and 10 * 2 + 14 == 34)
    yy = (2, 0, 1)
    check("exclusion dual", yy[0] + 2 * yy[1] + yy[2] == 3 and yy[0] + yy[1] >= 1 and yy[0] + 2 * yy[1] + 2 * yy[2] == 4)

    cons, cost = [[1, 2, 1, 0, 7], [2, 1, 0, 1, 9]], [2, 3, 0, 0]
    check("Gomory relaxe", tableau([[1, 0, "-1/3", "2/3", "11/3"], [0, 1, "2/3", "-1/3", "5/3"], [0, 0, "-4/3", "-1/3"]], cons, cost, [0, 1], "37/3"))
    cons = [[1, 2, 1, 0, 0, 7], [2, 1, 0, 1, 0, 9], [0, 0, -R(2, 3), -R(2, 3), 1, -R(2, 3)]]
    check("Gomory final", tableau([[1, 0, -1, 0, 1, 3], [0, 1, 1, 0, "-1/2", 2], [0, 0, 1, 1, "-3/2", 1], [0, 0, -1, 0, "-1/2"]], cons, [2, 3, 0, 0, 0], [0, 1, 3], 12))
    best = max((2 * i + 3 * j, i, j) for i in range(10) for j in range(10) if i + 2 * j <= 7 and 2 * i + j <= 9)
    check("Gomory entier", best == (12, 3, 2))
    check("coupe x1+x2<=5", all((R(2, 3) * (7 - i - 2 * j) + R(2, 3) * (9 - 2 * i - j) >= R(2, 3)) == (i + j <= 5) for i in range(8) for j in range(8)))

    f = x**3 + y**3 - 6 * x * y
    crit = {s for s in sp.solve([sp.diff(f, x), sp.diff(f, y)], [x, y])}
    check("points critiques", {c for c in crit if all(v.is_real for v in c)} == {(0, 0), (2, 2)})
    H = sp.hessian(f, (x, y))
    check("nature", H.subs({x: 0, y: 0}).det() == -36 and H.subs({x: 2, y: 2}).det() == 108 and f.subs({x: 2, y: 2}) == -8)

    xs = np.linspace(-20, 3, 230001)
    vals = xs**2 + 2 * (6 - xs) ** 2
    check("KKT", np.isclose(vals.min(), 27) and np.isclose(xs[vals.argmin()], 3))
    check("KKT multiplicateurs", 2 * 3 - 12 + 6 == 0 and 4 * 3 - 12 == 0 and 2 * 4 - 8 == 0 == 4 * 2 - 8)

    arcs = ["ea", "eb", "ab", "as", "bs"]
    cap = dict(zip(arcs, [4, 3, 2, 3, 4])); cost = dict(zip(arcs, [1, 3, 1, 4, 1]))
    flows = [dict(zip(arcs, v)) for v in product(*(range(cap[a] + 1) for a in arcs))]
    flows = [f for f in flows if f["ea"] == f["ab"] + f["as"] and f["eb"] + f["ab"] == f["bs"]]
    val = lambda f: f["ea"] + f["eb"]
    C = lambda f: sum(cost[a] * f[a] for a in arcs)
    check("flot max", max(map(val, flows)) == 7)
    for v, vals in [(2, (2, 0, 2, 0, 2)), (4, (4, 0, 2, 2, 2)), (6, (4, 2, 2, 2, 4)), (7, (4, 3, 1, 3, 4))]:
        f = dict(zip(arcs, vals)); check(f"Ford v={v}", f in flows and val(f) == v)
    steps = [((2, 3, 0, 2, 3), 22), ((2, 3, 1, 1, 4), 20), ((3, 2, 2, 1, 4), 19)]
    for vals, c in steps:
        f = dict(zip(arcs, vals)); check(f"Klein cout {c}", f in flows and val(f) == 5 and C(f) == c)
    check("Klein optimal", min(C(f) for f in flows if val(f) == 5) == 19)
    f = dict(zip(arcs, steps[-1][0]))
    res = {(a[0], a[1]): cost[a] for a in arcs if f[a] < cap[a]} | {(a[1], a[0]): -cost[a] for a in arcs if f[a] > 0}
    check("graphe d'ecart", res == {("e", "a"): 1, ("e", "b"): 3, ("a", "s"): 4, ("a", "e"): -1, ("b", "e"): -3, ("b", "a"): -1, ("s", "a"): -4, ("s", "b"): -1})
    circ = {}
    for k in (3, 4):
        for p in permutations("eabs", k):
            e = list(zip(p, p[1:] + p[:1]))
            if p[0] == min(p) and all(u in res for u in e):
                circ["".join(p)] = sum(res[u] for u in e)
    check(f"circuits {circ}", sorted(circ.values()) == [1, 1, 2])


for part in (analyse, algebre, proba, ro):
    before = failures
    part()
    print(part.__name__, "OK" if failures == before else "ECHEC")
print(f"{count} controles, {failures} echec(s)")
sys.exit(1 if failures else 0)
