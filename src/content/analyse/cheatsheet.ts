export const cheatsheet = `### DL usuels en 0
$e^x=1+x+\\frac{x^2}2+\\frac{x^3}6+\\dots$ ; $\\sin x=x-\\frac{x^3}6+\\frac{x^5}{120}$ ; $\\cos x=1-\\frac{x^2}2+\\frac{x^4}{24}$
$\\frac1{1-x}=1+x+x^2+\\dots$ ; $\\frac1{1+x}=1-x+x^2-\\dots$ ; $\\ln(1+x)=x-\\frac{x^2}2+\\frac{x^3}3-\\dots$
$\\arctan x=x-\\frac{x^3}3+\\frac{x^5}5$ ; $\\tan x=x+\\frac{x^3}3+\\frac{2x^5}{15}$ ; $\\sqrt{1+x}=1+\\frac x2-\\frac{x^2}8+\\frac{x^3}{16}$
$(1+x)^\\alpha=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}2x^2+\\dots$ ; $\\frac1{\\sqrt{1+x}}=1-\\frac x2+\\frac{3x^2}8$
- Produit : tronquer à l'ordre $n$. Composition $g(u(x))$ : seulement si $u\\to0$. Limite : développer jusqu'au **premier terme non nul**.
- $\\lim\\frac{\\tan x-x}{x^3}=\\frac13$ ; $\\frac{\\sin x-x}{x^3}\\to-\\frac16$ ; $\\frac{1-\\cos x}{x^2}\\to\\frac12$ ; $(1+x)^{1/x}=e(1-\\frac x2+\\dots)$.

### Tangente et asymptote
- $f(x_0+h)=a_0+a_1h+a_kh^k+o(h^k)$ : tangente $y=a_0+a_1(x-x_0)$ ; position = signe de $a_k(x-x_0)^k$. $k$ pair : au-dessus si $a_k>0$ ; $k$ impair : **traverse**.
- En $+\\infty$ : $h=\\frac1x$, $f(x)=mx+p+\\frac c{x^k}+\\dots$ : asymptote $y=mx+p$, position = signe de $c$.
- $\\sqrt{x^2+3x}=x+\\frac32-\\frac9{8x}+\\dots$ ; en $-\\infty$ : $\\sqrt{x^2}=-x$.

### Courbes paramétrées
- Point critique $M'(t_0)=\\vec0$. $p$ = 1ᵉʳ ordre $\\ge2$ avec $M^{(p)}\\ne\\vec0$ (**dirige la tangente**) ; $q>p$ avec $\\det(M^{(p)},M^{(q)})\\ne0$.

| $p$ | $q$ | Nature |
|---|---|---|
| impair | pair | ordinaire |
| impair | impair | inflexion |
| pair | impair | rebroussement 1ʳᵉ espèce |
| pair | pair | rebroussement 2ⁿᵈᵉ espèce |

- Branches infinies : $x\\to a$, $y\\to\\infty$ : asymptote verticale ; $y\\to b$ : horizontale ; $\\frac yx\\to0$ : parabolique $(Ox)$ ; $\\to\\infty$ : $(Oy)$ ; $\\to m$ : calculer $y-mx$ (limite $p$ : asymptote $y=mx+p$).

### Suites
- Gendarmes ; bornée × nulle ; monotone bornée converge ; **adjacentes** : même limite ; d'Alembert $\\left|\\frac{u_{n+1}}{u_n}\\right|\\le k<1\\Rightarrow u_n\\to0$.
- $(1+\\frac an)^n\\to e^a$ ; $\\sum_{k=0}^na^k=\\frac{1-a^{n+1}}{1-a}\\to\\frac1{1-a}$.
- $u_{n+1}=f(u_n)$ : intervalle stable ; $f$ **croissante** : suite monotone ; $f$ **décroissante** : $(u_{2n})$ et $(u_{2n+1})$ monotones de sens **contraires** ; limite = **point fixe** $f(\\ell)=\\ell$.

### Continuité, dérivabilité
- **TVI** ; $f(a)f(b)<0\\Rightarrow$ zéro ; image d'un segment $=[m,M]$ ; continue strictement monotone : **bijection** ; $(f^{-1})'(y_0)=\\frac1{f'(f^{-1}(y_0))}$.
- **Rolle**, **TAF**, **IAF** ($|f'|\\le M$) : $|\\arctan x-\\arctan y|\\le|x-y|$. **Hôpital** : $\\frac00$ ou $\\frac\\infty\\infty$. **Leibniz** $(fg)^{(n)}=\\sum\\binom nkf^{(k)}g^{(n-k)}$.
- $x\\sin\\frac1x$ : continue, **non dérivable** en 0 ; $x^2\\sin\\frac1x$ : dérivable, $f'$ non continue.
- Dérivées : $\\arcsin'=\\frac1{\\sqrt{1-x^2}}$, $\\arccos'=-\\frac1{\\sqrt{1-x^2}}$, $\\arctan'=\\frac1{1+x^2}$, $\\operatorname{th}'=1-\\operatorname{th}^2$. $\\operatorname{ch}^2-\\operatorname{sh}^2=1$. Croissances comparées : $\\ln\\ll$ puissances $\\ll\\exp$.
`
