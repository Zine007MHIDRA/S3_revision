"""Independent computation of every Recherche opérationnelle answer key.

Own exact (Fraction) simplex / Gomory / Ford-Fulkerson code, cross-checked with
scipy (linprog) and sympy.  Then the stored answers of ro-* math questions are
compared with these values.

    npx vite-node scripts/dump_code.ts > scripts/.code_dump.json
    python scripts/verify_ro.py
"""
import itertools, json, math, os, sys
from fractions import Fraction as Fr

import numpy as np
import sympy as sp
from scipy.optimize import linprog

HERE = os.path.dirname(os.path.abspath(__file__))
EXPECT = {}          # id -> exact value (Fraction / int / float)
NOTES = []


def lp(c, A_ub=None, b_ub=None, A_eq=None, b_eq=None, maximize=False, bounds=None):
    c = np.array(c, dtype=float)
    r = linprog(-c if maximize else c, A_ub=A_ub, b_ub=b_ub, A_eq=A_eq, b_eq=b_eq,
                bounds=bounds or [(0, None)] * len(c), method="highs")
    if r.fun is None:                      # infeasible or unbounded: only r.status is meaningful
        return r, None
    return r, (-r.fun if maximize else r.fun)


# ---------------------------------------------------------------- exact tableau simplex (max, <= constraints, b >= 0)
def simplex_max(c, A, b):
    m, n = len(A), len(c)
    T = [[Fr(x) for x in A[i]] + [Fr(1) if j == i else Fr(0) for j in range(m)] + [Fr(b[i])] for i in range(m)]
    z = [Fr(x) for x in c] + [Fr(0)] * m + [Fr(0)]      # reduced costs row, last = -z
    basis = [n + i for i in range(m)]
    log = []
    while True:
        e = max(range(n + m), key=lambda j: z[j])
        if z[e] <= 0:
            break
        ratios = [(T[i][-1] / T[i][e], i) for i in range(m) if T[i][e] > 0]
        if not ratios:
            return "unbounded", log
        rmin = min(r for r, _ in ratios)
        row = min(i for r, i in ratios if r == rmin)
        log.append({"enter": e, "leave": basis[row], "ratios": [(str(r), i) for r, i in ratios], "pivot": T[row][e]})
        p = T[row][e]
        T[row] = [x / p for x in T[row]]
        for i in range(m):
            if i != row and T[i][e] != 0:
                f = T[i][e]
                T[i] = [a - f * bb for a, bb in zip(T[i], T[row])]
        f = z[e]
        z = [a - f * bb for a, bb in zip(z, T[row])]
        basis[row] = e
    x = [Fr(0)] * (n + m)
    for i, bi in enumerate(basis):
        x[bi] = T[i][-1]
    return {"x": x[:n], "slack": x[n:], "z": -z[-1], "basis": basis}, log


# ---------------------------------------------------------------- PL1 : max 3x1+2x2 ; x1+x2<=4 ; x1+3x2<=6 ; x1<=3
res, log = simplex_max([3, 2], [[1, 1], [1, 3], [1, 0]], [4, 6, 3])
EXPECT["ro-s04"] = res["z"]
EXPECT["ro-s05"] = res["x"][1]
EXPECT["ro-s03-enter-index"] = log[0]["enter"]          # 0 -> x1
EXPECT["ro-s03-leave-index"] = log[0]["leave"]          # 4 -> s3 (indices: x1,x2,s1,s2,s3 = 0..4)
NOTES.append(f"PL1 optimum {res['z']} at {res['x']}, first pivot enter {log[0]['enter']} leave {log[0]['leave']} ratios {log[0]['ratios']}, iterations {len(log)}")
r, v = lp([3, 2], A_ub=[[1, 1], [1, 3], [1, 0]], b_ub=[4, 6, 3], maximize=True)
assert abs(v - 11) < 1e-9, v

# alternative optima : tables x1 (profit 40), chairs x2 (30); 4x1+3x2<=240 ; 2x1+x2<=100
res2, _ = simplex_max([40, 30], [[4, 3], [2, 1]], [240, 100])
EXPECT["ro-s07"] = res2["z"]
verts = [(0, 0), (50, 0), (0, 80), (30, 40)]
best = [v for v in verts if 40 * v[0] + 30 * v[1] == 2400 and 4 * v[0] + 3 * v[1] <= 240 and 2 * v[0] + v[1] <= 100]
EXPECT["ro-s08"] = len(best)
NOTES.append(f"alt optima value {res2['z']} vertices {best}")

# unbounded: max x1+x2 ; x1-x2<=1
unb, _ = simplex_max([1, 1], [[1, -1]], [1])
assert unb == "unbounded"
r, _ = lp([1, 1], A_ub=[[1, -1]], b_ub=[1], maximize=True)
assert r.status == 3  # unbounded

# ---------------------------------------------------------------- two phases : min 2x1+3x2 ; x1+x2=4 ; x1-x2>=1
r, v = lp([2, 3], A_ub=[[-1, 1]], b_ub=[-1], A_eq=[[1, 1]], b_eq=[4])
EXPECT["ro-p02"] = round(v)
assert abs(v - 8) < 1e-9 and np.allclose(r.x, [4, 0])
EXPECT["ro-p01"] = 2      # artificial variables: one for '=', one for '>='
EXPECT["ro-p04"] = 5      # x1, x2, surplus, 2 artificial

# infeasible check: x1+x2<=1 and x1+x2>=3
r, _ = lp([1, 1], A_ub=[[1, 1], [-1, -1]], b_ub=[1, -3])
assert r.status == 2

# ---------------------------------------------------------------- duality : min 4x1+6x2 ; x1+2x2>=5 ; 3x1+x2>=6
r, vp = lp([4, 6], A_ub=[[-1, -2], [-3, -1]], b_ub=[-5, -6])
rd, vd = lp([5, 6], A_ub=[[1, 3], [2, 1]], b_ub=[4, 6], maximize=True)
assert abs(vp - vd) < 1e-9
EXPECT["ro-d02"] = Fr(vp).limit_denominator(1000)
EXPECT["ro-d03"] = Fr(rd.x[0]).limit_denominator(1000)
NOTES.append(f"dual pair min {vp} x={r.x}  max {vd} y={rd.x}")

# primal max 2x1+3x2 ; x1+2x2<=8 ; 3x1+x2<=9  and its dual
res3, _ = simplex_max([2, 3], [[1, 2], [3, 1]], [8, 9])
r, vd2 = lp([8, 9], A_ub=[[-1, -3], [-2, -1]], b_ub=[-2, -3])
assert Fr(vd2).limit_denominator(100) == res3["z"]
EXPECT["ro-d07"] = res3["z"]
EXPECT["ro-d08"] = Fr(r.x[0]).limit_denominator(1000)
NOTES.append(f"primal2 z={res3['z']} x={res3['x']} dual y={r.x}")

# ---------------------------------------------------------------- Gomory : max 3x1+2x2 ; 2x1+2x2<=9 ; 3x1+x2<=10
relax, _ = simplex_max([3, 2], [[2, 2], [3, 1]], [9, 10])
EXPECT["ro-g01"] = relax["z"]
x1, x2 = relax["x"]
assert (x1, x2) == (Fr(11, 4), Fr(7, 4))
# row of x1 in terms of nonbasic slacks: x1 = 11/4 + s1/4 - s2/2  ->  coefficients a_j in "x1 + sum a_j s_j = b"
a = [Fr(-1, 4), Fr(1, 2)]; b1 = Fr(11, 4)
frac = lambda q: q - math.floor(q)
EXPECT["ro-g02"] = frac(b1)
cut_coeffs = [frac(q) for q in a]                      # (3/4, 1/2)
assert cut_coeffs == [Fr(3, 4), Fr(1, 2)] and frac(b1) == Fr(3, 4)
# substitute s1 = 9-2x1-2x2, s2 = 10-3x1-x2 : cut  3/4 s1 + 1/2 s2 >= 3/4
x1s, x2s = sp.symbols("x1 x2")
cut = sp.Rational(3, 4) * (9 - 2 * x1s - 2 * x2s) + sp.Rational(1, 2) * (10 - 3 * x1s - x2s) - sp.Rational(3, 4)
cut = sp.expand(cut)       # >= 0
# cut >= 0  <=>  3x1 + 2x2 <= 47/4 - 3/4 = 11
assert sp.simplify(cut - (sp.Rational(47, 4) - 3 * x1s - 2 * x2s - sp.Rational(3, 4))) == 0
EXPECT["ro-g03"] = Fr(11)
# integer optimum by brute force
feas = [(i, j) for i in range(0, 6) for j in range(0, 6) if 2 * i + 2 * j <= 9 and 3 * i + j <= 10]
zbest = max(3 * i + 2 * j for i, j in feas)
EXPECT["ro-g05"] = zbest
EXPECT["ro-g05x"] = [p for p in feas if 3 * p[0] + 2 * p[1] == zbest]
# dual simplex ratio after the cut: both |c/a| equal 1 (tie) and new value after one pivot
EXPECT["ro-g10"] = Fr(1)
NOTES.append(f"Gomory: relaxed {relax['z']} {relax['x']}; integer best {zbest} {EXPECT['ro-g05x']}")
assert frac(Fr(-1, 4)) == Fr(3, 4) and frac(Fr(-7, 3)) == Fr(2, 3)
EXPECT["ro-g08"] = frac(Fr(-7, 3))

# binary knapsack : max 5x1+4x2+3x3 ; 2x1+3x2+x3<=5 ; 0<=x<=1
r, v = lp([5, 4, 3], A_ub=[[2, 3, 1]], b_ub=[5], maximize=True, bounds=[(0, 1)] * 3)
EXPECT["ro-g06"] = Fr(v).limit_denominator(1000)
bz = max(5 * a1 + 4 * a2 + 3 * a3 for a1, a2, a3 in itertools.product([0, 1], repeat=3) if 2 * a1 + 3 * a2 + a3 <= 5)
EXPECT["ro-g07"] = bz
NOTES.append(f"binary relaxed {v} integer {bz}")

# ---------------------------------------------------------------- PNL
x, y = sp.symbols("x y", real=True)
f = x**2 + 2*y**2 + 2*x*y
H = sp.hessian(f, (x, y))
EXPECT["ro-n01"] = H.det()
assert H.det() == 4 and H.is_positive_definite
g = x**2 + y**2 - 4*x*y
assert sp.hessian(g, (x, y)).det() == -12 and not sp.hessian(g, (x, y)).is_positive_semidefinite
f3 = (x - 1)**2 + (y + 2)**2 - 5
sol = sp.solve([sp.diff(f3, x), sp.diff(f3, y)], [x, y]); EXPECT["ro-n03"] = f3.subs(sol)
assert sol == {x: 1, y: -2}
f4 = x**3 - 3*x + y**2
crit = sp.solve([sp.diff(f4, x), sp.diff(f4, y)], [x, y], dict=True)
EXPECT["ro-n05"] = f4.subs({x: 1, y: 0})
for pt in crit:
    Hm = sp.hessian(f4, (x, y)).subs(pt)
    NOTES.append(f"crit {pt}: eig {list(Hm.eigenvals())}")
lam = sp.symbols("lam")
# min x^2+y^2 s.t. x+y=2
L = x**2 + y**2 + lam * (x + y - 2)
s = sp.solve([sp.diff(L, x), sp.diff(L, y), x + y - 2], [x, y, lam], dict=True)[0]
EXPECT["ro-n07"] = (x**2 + y**2).subs(s)
# max xy s.t. x+2y=8
L = x * y + lam * (x + 2*y - 8)
s2 = sp.solve([sp.diff(L, x), sp.diff(L, y), x + 2*y - 8], [x, y, lam], dict=True)[0]
EXPECT["ro-n08"] = (x * y).subs(s2); EXPECT["ro-n08x"] = s2[x]
# KKT : min (x-3)^2+(y-2)^2 s.t. x+y<=4
mu = sp.symbols("mu")
obj = (x - 3)**2 + (y - 2)**2
s3 = sp.solve([sp.diff(obj, x) + mu, sp.diff(obj, y) + mu, x + y - 4], [x, y, mu], dict=True)[0]
EXPECT["ro-n09"] = s3[mu]; EXPECT["ro-n10"] = obj.subs(s3)
assert s3[mu] >= 0
# check by brute force numeric
from scipy.optimize import minimize
rr = minimize(lambda v: (v[0]-3)**2 + (v[1]-2)**2, [0, 0], constraints=[{"type": "ineq", "fun": lambda v: 4 - v[0] - v[1]}])
assert abs(rr.fun - 0.5) < 1e-6

# ---------------------------------------------------------------- flows
def max_flow(cap, s, t, flow=None):
    """Ford-Fulkerson with BFS labelling (forward arcs f<c, backward arcs f>0)."""
    nodes = {u for e in cap for u in e}
    f = {e: 0 for e in cap} if flow is None else dict(flow)
    total_steps = []
    while True:
        label = {s: None}
        queue = [s]
        for u in queue:
            for (i, j), c in cap.items():
                if i == u and j not in label and f[(i, j)] < c:
                    label[j] = (u, "+", (i, j)); queue.append(j)
                if j == u and i not in label and f[(i, j)] > 0:
                    label[i] = (u, "-", (i, j)); queue.append(i)
        if t not in label:
            break
        # bottleneck
        path, v = [], t
        delta = math.inf
        while v != s:
            u, sign, e = label[v]
            delta = min(delta, cap[e] - f[e] if sign == "+" else f[e])
            path.append((e, sign)); v = u
        for e, sign in path:
            f[e] += delta if sign == "+" else -delta
        total_steps.append(delta)
    value = sum(v for (i, j), v in f.items() if i == s) - sum(v for (i, j), v in f.items() if j == s)
    reach = set(label)
    cutcap = sum(c for (i, j), c in cap.items() if i in reach and j not in reach)
    return value, f, cutcap, total_steps, reach


N1 = {("s", "a"): 4, ("s", "b"): 3, ("a", "b"): 1, ("a", "t"): 2, ("b", "t"): 5}
v1, f1, cut1, steps1, S1 = max_flow(N1, "s", "t")
EXPECT["ro-w01"] = v1; EXPECT["ro-w02"] = cut1
assert v1 == cut1 == 6 and S1 == {"s", "a"}, (v1, cut1, S1)
cut_s = sum(c for (i, j), c in N1.items() if i == "s")
EXPECT["ro-w03"] = cut_s                                   # capacity of cut ({s}, rest)

N2 = {("s", "1"): 7, ("s", "2"): 5, ("1", "2"): 3, ("1", "3"): 4, ("2", "t"): 6, ("3", "t"): 5}
f0 = {("s", "1"): 4, ("s", "2"): 3, ("1", "2"): 1, ("1", "3"): 3, ("2", "t"): 4, ("3", "t"): 3}
init_val = 7
v2, f2, cut2, steps2, S2 = max_flow(N2, "s", "t", f0)
EXPECT["ro-w04"] = v2
EXPECT["ro-w05"] = cut2
# scipy cross-check of the max flow value through an LP
def lp_maxflow(cap, s, t):
    arcs = list(cap); nodes = sorted({u for e in cap for u in e} - {s, t})
    c = [-(1 if i == s else 0) + (1 if j == s else 0) for (i, j) in arcs]
    A = [[(1 if j == nd else 0) - (1 if i == nd else 0) for (i, j) in arcs] for nd in nodes]
    r = linprog(c, A_eq=A, b_eq=[0] * len(nodes), bounds=[(0, cap[e]) for e in arcs], method="highs")
    return -r.fun
assert abs(lp_maxflow(N1, "s", "t") - 6) < 1e-9
assert abs(lp_maxflow(N2, "s", "t") - v2) < 1e-9
NOTES.append(f"N2 max flow {v2} from initial {init_val}, step sizes {steps2}, cut {cut2} S={S2}")

# min cost flow (Klein) : (cap, cost)
N3 = {("s", "a"): (2, 1), ("s", "b"): (2, 3), ("a", "b"): (1, 1), ("a", "t"): (2, 4), ("b", "t"): (3, 1)}
arcs = list(N3)
def mincost(v0):
    c = [N3[e][1] for e in arcs]
    nodes = ["a", "b"]
    A = [[(1 if j == nd else 0) - (1 if i == nd else 0) for (i, j) in arcs] for nd in nodes]
    A.append([(1 if i == "s" else 0) - (1 if j == "s" else 0) for (i, j) in arcs])
    r = linprog(c, A_eq=A, b_eq=[0, 0, v0], bounds=[(0, N3[e][0]) for e in arcs], method="highs")
    return r.fun, dict(zip(arcs, np.round(r.x, 6)))
cost3, flow3 = mincost(3)
EXPECT["ro-w06"] = round(cost3); NOTES.append(f"N3 min cost v=3: {cost3} {flow3}")
# initial feasible flow of value 3 : s-a 2, s-b 1, a-t 2, b-t 1
finit = {("s", "a"): 2, ("s", "b"): 1, ("a", "b"): 0, ("a", "t"): 2, ("b", "t"): 1}
cost_init = sum(finit[e] * N3[e][1] for e in arcs)
EXPECT["ro-w07"] = cost_init
# residual negative cycle : s->a? compute Bellman-Ford on the residual graph
resid = []
for (i, j), (cap_, c_) in N3.items():
    if finit[(i, j)] < cap_: resid.append((i, j, c_, cap_ - finit[(i, j)]))
    if finit[(i, j)] > 0: resid.append((j, i, -c_, finit[(i, j)]))
nodes = ["s", "a", "b", "t"]
def find_neg_cycle():
    for start in nodes:
        dist = {n_: math.inf for n_ in nodes}; dist[start] = 0; pred = {}
        for _ in range(len(nodes)):
            upd = None
            for (i, j, c_, _cap) in resid:
                if dist[i] + c_ < dist[j] - 1e-12:
                    dist[j] = dist[i] + c_; pred[j] = (i, j, c_); upd = j
            if upd is None: break
        else:
            v_ = upd
            for _ in range(len(nodes)): v_ = pred[v_][0]
            cyc = []; u = v_
            while True:
                cyc.append(pred[u]); u = pred[u][0]
                if u == v_: break
            return list(reversed(cyc))
    return None
cyc = find_neg_cycle()
NOTES.append(f"Klein: init cost {cost_init}; negative cycle {cyc}; cost {sum(c for _,_,c in cyc) if cyc else None}")
EXPECT["ro-w08"] = sum(c for _, _, c in cyc)
EXPECT["ro-w09"] = 1  # conservation: inputs 3 and 2, outputs 4 and x -> x = 1

# ---- extra derived keys used by questions ----
EXPECT["ro-s01"] = 3                       # slack variables for PL1
EXPECT["ro-s06"] = 3                       # basis size = number of constraints
EXPECT["ro-d01"] = 2                       # constraints of the dual = variables of the primal
EXPECT["ro-w12"] = steps2[0]               # first augmenting chain bottleneck
EXPECT["ro-w13"] = init_val + steps2[0]    # flow value after the first augmentation
EXPECT["ro-s03-unused"] = 0


# ---------------------------------------------------------------- compare with stored answers
def to_number(expr):
    e = expr.replace("^", "**")
    return float(sp.sympify(e, locals={"e": sp.E, "pi": sp.pi}).evalf())


def main():
    for n in NOTES: print("note:", n)
    data = json.load(open(os.path.join(HERE, ".code_dump.json"), encoding="utf-8"))
    bad = n = 0
    for q in data:
        if q["id"] not in EXPECT or q["type"] != "math":
            continue
        got = to_number(q["answer"]); want = float(EXPECT[q["id"]])
        ok = abs(got - want) <= 1e-9 * max(1, abs(want))
        n += 1; bad += 0 if ok else 1
        print(("OK   " if ok else "FAIL ") + q["id"] + ("" if ok else f"  stored {q['answer']} ({got}) != computed {want}"))
    missing = [k for k in EXPECT if k.startswith("ro-") and k not in {q['id'] for q in data} and not k.endswith(('-index', 'x'))]
    if missing: print("computed but no question yet:", missing)
    print(f"{n - bad}/{n} RO math answers match the independent computation")
    sys.exit(1 if bad else 0)


main()
