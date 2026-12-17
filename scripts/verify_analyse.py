"""Independent check of the Analyse answer keys with sympy (dev tool, not shipped to the site).
Run:  python scripts/verify_analyse.py
"""
from sympy import symbols, exp, sin, cos, tan, atan, log, sqrt, series, limit, Rational, E, diff, simplify, Matrix, oo, S

x, t = symbols('x t')
ok = True
def check(name, got, want):
    global ok
    good = simplify(got - want) == 0
    ok &= good
    print(('OK  ' if good else 'FAIL'), name, '->', got, '(expected', want, ')')

def coeff(f, n, order):
    return series(f, x, 0, order + 1).removeO().coeff(x, n)

check('dl-01', coeff(exp(x) * log(1 + x), 3, 3), Rational(1, 3))
check('dl-02', coeff(cos(x) / (1 + x), 2, 2), Rational(1, 2))
check('dl-03', coeff(sqrt(1 + 2 * x), 2, 2), Rational(-1, 2))
check('dl-04', coeff(exp(sin(x)), 3, 3), 0)
check('dl-05', coeff(1 / sqrt(1 + x), 2, 2), Rational(3, 8))
poly = series(log(1 + x) * cos(x), x, 0, 3).removeO()
check('dl-06', poly, x - x**2 / 2)

check('lim-01', limit((tan(x) - x) / x**3, x, 0), Rational(1, 3))
check('lim-02', limit((atan(x) - x) / x**3, x, 0), Rational(-1, 3))
check('lim-03', limit((cos(x) - 1 + x**2 / 2) / x**4, x, 0), Rational(1, 24))
check('lim-04', limit(((1 + x)**(1 / x) - E) / x, x, 0), -E / 2)
check('lim-05', limit((exp(x) - 1 - x) / x**2, x, 0), Rational(1, 2))

# tangente
s1 = series(x - sin(x), x, 0, 5).removeO(); print('tan-01 series', s1)
s2 = series(exp(x) - sin(x), x, 0, 5).removeO(); print('tan-02 series', s2)
s3 = series(log(1 + x) - x + x**2 / 2, x, 0, 5).removeO(); print('tan-03 series', s3)

# asymptote  (x -> +oo): substitute x = 1/h
h = symbols('h', positive=True)
f = sqrt(x**2 + 3 * x)
print('asy-01/02', series(f.subs(x, 1 / h), h, 0, 2))   # expect 1/h + 3/2 - 9h/8
g = (x**2 + 1) / (x + 1)
print('asy-03', series(g.subs(x, 1 / h), h, 0, 2))      # expect 1/h - 1 + 2h
# -oo: sqrt(x^2+3x) with x = -1/h
print('asy-04', series(f.subs(x, -1 / h), h, 0, 2))     # expect 1/h - 3/2 ... i.e. -x - 3/2

# courbes: p, q
def pq(X, Y, t0=0, maxk=8):
    M = [(diff(X, t, k).subs(t, t0), diff(Y, t, k).subs(t, t0)) for k in range(0, maxk)]
    for k in range(1, 2):
        assert M[k] == (0, 0), ('not critical', M[k])
    p = next(k for k in range(2, maxk) if M[k] != (0, 0))
    q = next(k for k in range(p + 1, maxk) if Matrix([M[p], M[k]]).det() != 0)
    return p, q
print('cp-01', pq(t**2, t**3), 'want (2,3)')
print('cp-02', pq(t**3, t**5), 'want (3,5)')
print('cp-03', pq(t**2, t**4 + t**5), 'want (2,4)')
print('cp-04', pq(t**3, t**4), 'want (3,4)')
print('cp-05', pq(t - sin(t), 1 - cos(t)), 'want (2,3)')
# branches
print('cp-06 y/x', limit(t / exp(t), t, oo), 'want 0')
X, Y = 1 / (t - 1), t**2 / (t - 1)
print('cp-07 m', limit(simplify(Y / X), t, 1), 'want 1')
print('cp-08 p', limit(simplify(Y - X), t, 1), 'want 2')

# cours
print('th-04', series(atan(x), x, 0, 7).removeO().coeff(x, 5), 'want 1/5')
print('th-05', series(tan(x), x, 0, 7).removeO().coeff(x, 5), 'want 2/15')
print('ALL KEYS OK' if ok else 'SOME FAILED')
