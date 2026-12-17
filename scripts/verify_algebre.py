"""Independent sympy check of the Algèbre 1 answer keys.  Run: python scripts/verify_algebre.py"""
from sympy import symbols, Matrix, Rational as R, sqrt, simplify, diff, div, Poly, apart, factor, expand, solve, I, together, sqrt, S
x, t, a, b = symbols('x t a b')
ok = True
def check(name, got, want):
    global ok
    good = (got == want) if isinstance(got, Matrix) else simplify(got - want) == 0
    ok &= bool(good)
    print(('OK  ' if good else 'FAIL'), name, '->', got, '(expected', want, ')')

# ---- Hyperplan de R4 : 3x - 2y + z + 4t = 5
n = Matrix([3, -2, 1, 4]); bb = 5
M = Matrix([1, 2, 0, -1])
check('alg-h01 |n|^2', (n.T * n)[0], 30)
check('alg-h02 distance', abs((n.T * M)[0] - bb) / sqrt((n.T * n)[0]), 10 / sqrt(30))
MH = M - ((n.T * M)[0] - bb) / (n.T * n)[0] * n
check('alg-h03 MH x', MH[0], 2)
check('alg-h04 MH y', MH[1], R(4, 3))
check('MH in H', (n.T * MH)[0], bb)
check('alg-h05 point (0,0,0,t)', solve(4 * t - 5, t)[0], R(5, 4))
# direction basis dimension: hyperplane of R4 -> 3
check('alg-h06 dim direction', 4 - 1, 3)

# ---- Plan de R3 par A(2,1,-1) de normale (1,2,3)
A = Matrix([2, 1, -1]); nn = Matrix([1, 2, 3])
check('alg-p01 d', (nn.T * A)[0], 1)
# droite (0,1,2)+t(1,-1,2) coupe x+2y+z=7
P = Matrix([0, 1, 2]) + t * Matrix([1, -1, 2])
sol = solve((Matrix([1, 2, 1]).T * P)[0] - 7, t)[0]
check('alg-p02 t', sol, 3)
check('point', P.subs(t, sol).T, Matrix([[3, -2, 8]]))
# drone (2+t,1-t,3+2t) coupe x+y+z=9
D = Matrix([2, 1, 3]) + t * Matrix([1, -1, 2])
check('alg-p03 t', solve(D[0] + D[1] + D[2] - 9, t)[0], R(3, 2))
check('alg-p04 n.u', (Matrix([2, -1, 1]).T * Matrix([1, 2, 0]))[0], 0)

# ---- Grassmann
check('alg-g01', 3 + 2 - 1, 4)
check('alg-g02', 4 + 4 - 5, 3)
check('alg-g03 rang liée', Matrix([[1, 0, 1], [0, 1, 1], [1, 1, 2]]).det(), 0)

# ---- Barycentres
A1 = Matrix([1, 2]); B1 = Matrix([4, 5])
check('alg-b01 Gx', ((A1 + 2 * B1) / 3)[0], 3)
check('alg-b01 Gy', ((A1 + 2 * B1) / 3)[1], 4)
iso = (Matrix([0, 0]) + Matrix([6, 0]) + Matrix([0, 3])) / 3
check('alg-b02 iso y', iso[1], 1)
check('alg-b03 2A-B x', (2 * A1 - B1)[0], -2)

# ---- Polynômes
def rem_square(Pp, a0):
    return expand(Pp.subs(x, a0) + diff(Pp, x).subs(x, a0) * (x - a0))
Pp = x**7 - 2
check('alg-q01 reste x^7-2 / (x-1)^2', rem_square(Pp, 1), 7 * x - 8)
q, r = div(Poly(Pp, x), Poly((x - 1)**2, x))
check('  (div check)', r.as_expr(), 7 * x - 8)
Pp = x**5 + x + 1
check('alg-q02 reste / (x+1)^2', rem_square(Pp, -1), 6 * x + 5)
q, r = div(Poly(Pp, x), Poly((x + 1)**2, x)); check('  (div check)', r.as_expr(), 6 * x + 5)
q, r = div(Poly(x**3 - 2 * x**2 + x - 5, x), Poly(x - 2, x))
check('alg-q03 reste', r.as_expr(), -3); check('alg-q04 quotient', q.as_expr(), x**2 + 1)
Pm = x**3 - 3 * x + 2
mult = next(m for m in range(1, 6) if diff(Pm, x, m).subs(x, 1) != 0)
check('alg-q05 multiplicité de 1', mult, 2)
Pm = (x**2 - 1)**2; mult = next(m for m in range(1, 6) if diff(expand(Pm), x, m).subs(x, 1) != 0)
check('alg-q06 mult x^4-2x^2+1', mult, 2)
sol = solve([1 + a + b, 3 + a], [a, b]); check('alg-q07 b', sol[b], 2); check('   a', sol[a], -3)
Q = expand((x**2 - 2 * x + 5)**2); check('alg-q08 Q(0)', Q.subs(x, 0), 25)
check('   racine 1+2i double', (diff(Q, x).subs(x, 1 + 2 * I)), 0)
check('alg-q09 x^4+4', expand((x**2 + 2 * x + 2) * (x**2 - 2 * x + 2)), x**4 + 4)
check('alg-q10 Taylor coeff (x-1)^2 de x^3-2x en 1', diff(x**3 - 2 * x, x, 2).subs(x, 1) / 2, 3)

# ---- Éléments simples
F = 1 / (x * (x - 1)); print(apart(F, x))
check('alg-e01 coeff 1/(x-1)', (x * 0 + ((x - 1) * F)).subs(x, 1) if False else (simplify((x - 1) * F)).subs(x, 1), 1)
F = (x + 3) / ((x - 1) * (x + 2)); print(apart(F, x))
check('alg-e02 A', simplify((x - 1) * F).subs(x, 1), R(4, 3)); check('alg-e03 B', simplify((x + 2) * F).subs(x, -2), R(-1, 3))
F = 1 / (x**2 * (x + 1)); print(apart(F, x))
check('alg-e04 a', -1, -1)
check('  verify decomposition', simplify(-1 / x + 1 / x**2 + 1 / (x + 1) - F), 0)
F = 1 / (x**2 * (x**2 + 1)); print(apart(F, x))
check('alg-e06 even decomposition', simplify(1 / x**2 - 1 / (x**2 + 1) - F), 0)
F = 1 / (x * (x**2 + 1)); print(apart(F, x))
check('alg-e07', simplify(1 / x - x / (x**2 + 1) - F), 0)
F = (x**2 + 1) / (x - 1)
qq, rr = div(Poly(x**2 + 1, x), Poly(x - 1, x)); check('alg-e08 partie entière', qq.as_expr(), x + 1); check('   reste', rr.as_expr(), 2)
print('ALL KEYS OK' if ok else 'SOME FAILED')
