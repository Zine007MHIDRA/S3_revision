"""Sympy check of the Analyse 'cours' answer keys.  Run: python scripts/verify_analyse_cours.py"""
from sympy import *
x, n = symbols('x n')
ok = True
def check(name, got, want):
    global ok
    d = got - want
    good = simplify(d) == 0 or abs(N(d, 30)) < 1e-20
    ok &= bool(good)
    print(('OK  ' if good else 'FAIL'), name, '->', got, '(expected', want, ')')

# suites
l = symbols('l', positive=True)
check('c-s01 point fixe sqrt(2+l)', solve(Eq(l**2, 2 + l), l)[0] if solve(Eq(l**2, 2 + l), l)[0] > 0 else solve(Eq(l**2, 2 + l), l)[1], 2)
check('c-s02 point fixe l/2+3/l', solve(Eq(l, l/2 + 3/l), l)[0], sqrt(6))
check('c-s03 (1+2/n)^n', limit((1 + 2/n)**n, n, oo), exp(2))
check('c-s04 n(sqrt(n^2+1)-n)', limit(n*(sqrt(n**2 + 1) - n), n, oo), Rational(1, 2))
check('c-s05 ratio n/2^n', limit(((n + 1)/2**(n + 1)) / (n/2**n), n, oo), Rational(1, 2))
check('c-s06 sum (1/2)^k', summation(Rational(1, 2)**symbols('k', integer=True, nonnegative=True), (symbols('k', integer=True, nonnegative=True), 0, oo)), 2)
check('c-s07 n!/n^n ratio', limit(((n + 1)**(-(n + 1)) * factorial(n + 1)) / (factorial(n) / n**n), n, oo), exp(-1))
# continuité
check('c-c01 (e^{2x}-1)/x', limit((exp(2*x) - 1)/x, x, 0), 2)
check('c-c02 (1-cos x)/x^2', limit((1 - cos(x))/x**2, x, 0), Rational(1, 2))
check('c-c03 x ln x', limit(x*log(x), x, 0, '+'), 0)
# f(x)=x^3+x-1 sur [0,1]
f = x**3 + x - 1; check('c-c04 f(0)f(1)<0', f.subs(x, 0)*f.subs(x, 1) + 1, 0)
g = exp(x) + x; check('c-c05 (f^-1)\'(1)=1/f\'(0)', 1/diff(g, x).subs(x, 0), Rational(1, 2))
check('c-u01 arctan 2 + arctan 1/2', atan(2) + atan(Rational(1, 2)), pi/2)
check('c-u02 arcsin\'(1/2)', diff(asin(x), x).subs(x, Rational(1, 2)), 2/sqrt(3))
check('c-u03 arctan\'(1)', diff(atan(x), x).subs(x, 1), Rational(1, 2))
check('c-u04 th\'(0)', diff(tanh(x), x).subs(x, 0), 1)
check('c-u05 ch^2-sh^2', simplify((cosh(x)**2 - sinh(x)**2).rewrite(exp)), 1)
# dérivabilité
h = x**3 - 3*x
check('c-d01 Rolle f(+-sqrt3)=0', h.subs(x, sqrt(3)) + h.subs(x, -sqrt(3)), 0)
check('c-d02 c>0 solves f\'=0', solve(diff(h, x), x)[1] if solve(diff(h, x), x)[1] > 0 else solve(diff(h, x), x)[0], 1)
check('c-d03 (tan x - sin x)/x^3', limit((tan(x) - sin(x))/x**3, x, 0), Rational(1, 2))
check('c-d04 (x - sin x)/x^3', limit((x - sin(x))/x**3, x, 0), Rational(1, 6))
check('c-d05 ln x/(x-1) en 1', limit(log(x)/(x - 1), x, 1), 1)
check('c-d06 Leibniz (x^2 e^x)^(3) at 0', diff(x**2*exp(x), x, 3).subs(x, 0), 6)
check('c-d07 (x ln x)\' at 1', diff(x*log(x), x).subs(x, 1), 1)
check('c-d08 (x ln x)\' at e', diff(x*log(x), x).subs(x, E), 2)
check('c-d09 x^2 e^-x en oo', limit(x**2*exp(-x), x, oo), 0)
check('c-d10 ln^3 x / sqrt x en oo', limit(log(x)**3/sqrt(x), x, oo), 0)
print('ALL KEYS OK' if ok else 'SOME FAILED')
