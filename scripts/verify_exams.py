"""Run the code printed in the model answers of the mock papers.

    npx vite-node scripts/dump_code.ts > scripts/.code_dump.json
    python scripts/verify_exams.py            # all
    python scripts/verify_exams.py os         # ids starting with "os"

The ``` blocks are read from the site content itself, so a typo in a solution fails here.
"""
import json, os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
for s in (sys.stdout, sys.stderr):
    s.reconfigure(encoding='utf-8')
Q = {q['id']: q for q in json.load(open(os.path.join(HERE, '.code_dump.json'), encoding='utf-8'))}
ONLY = sys.argv[1] if len(sys.argv) > 1 else ''
BASH = next((p for p in (r'C:\Program Files\Git\bin\bash.exe',) if os.path.exists(p)), shutil.which('bash'))
fails = 0


def blocks(qid, part='solution'):
    return [b.strip('\n') for b in re.findall(r'```\n(.*?)```', Q[qid][part], re.S)]


def check(name, got, want):
    global fails
    if not name.startswith(ONLY):
        return
    ok = got == want
    fails += not ok
    print(('OK   ' if ok else 'FAIL ') + name + ('' if ok else f'\n  got  {got!r}\n  want {want!r}'))


def run(cmd, cwd, stdin=''):
    r = subprocess.run(cmd, cwd=cwd, input=stdin.encode(), capture_output=True, timeout=30)
    return r.stdout.decode('utf-8').replace('\r\n', '\n'), r.stderr.decode('utf-8', 'replace'), r.returncode


def bash(script, cwd, *args, stdin=''):
    with open(os.path.join(cwd, '_s.sh'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(script + '\n')
    return run([BASH, '_s.sh', *args], cwd, stdin)


def put(d, name, text):
    with open(os.path.join(d, name), 'w', encoding='utf-8', newline='\n') as f:
        f.write(text + '\n')


def os_papers():
    with tempfile.TemporaryDirectory() as d:
        put(d, 'livraisons.txt', blocks('os-ex1-20', 'context')[0])
        fns = '\n'.join(b for i in ('20', '21', '22') for b in blocks('os-ex1-' + i)) + '\n'
        total, main = blocks('os-ex1-23')
        fns += total + '\n'
        out, err, rc = bash(fns + main, d, 'livraisons.txt')
        check('os-ex1-23 main', (out, rc), ('Livraisons : 6\nTotal Amina : 260\n', 0))
        out, err, rc = bash(fns + main, d, 'absent.txt')
        check('os-ex1-20 missing file', (out, 'Erreur' in err, rc), ('', True, 1))
        out, _, _ = bash(fns + 'plus_gros "$1"; cat top.txt; livreurs "$1"; montants "$1"; montants "$1"; cat montants.txt; '
                         'total_livreur "$1" Karim; total_livreur "$1" Zed', d, 'livraisons.txt')
        check('os-ex1-21/22', out,
              'Salma Fes 20 12\nAmina Fes 12 15\nAmina Meknes 8 10\nAmina\nKarim\nSalma\n'
              'Amina Fes 180\nKarim Rabat 100\nAmina Meknes 80\nSalma Fes 240\nKarim Fes 75\nSalma Rabat 126\n175\n0\n')
    with tempfile.TemporaryDirectory() as d:
        put(d, 'a', 'contenu')
        for n, c, scr, f in (('1', 'cat a b > s', 'E', 'A'), ('2', 'cat a b 2> s', 'A', 'E'),
                             ('3', 'cat a b >> s 2>&1', '', 'oldAE'), ('4', 'cat < a > s', '', 'A')):
            put(d, 's', 'old')
            out, err, _ = bash(c, d)
            def tag(t): return ('old' if 'old' in t else '') + ('A' if 'contenu' in t else '') + ('E' if 'No such' in t else '')
            check(f'os-ex1-15.{n}', (tag(out + err), tag(open(os.path.join(d, 's')).read())), (scr, f))
        put(d, 'f', 'b\na\nb\nb\na')
        one = lambda c: bash(c, d)[0].strip()
        check('os-ex1-5', one('echo "f : $(wc -l < f)"'), 'f : 5')
        check('os-ex1-6', one('uniq f | wc -l'), '4')
        check('os-ex1-7', one("echo 'x ab@cd, e@f.' | grep -oE '[a-z]+@[a-z]+'"), 'ab@cd\ne@f')
        put(d, 'n', '123\n1234\n12345\na1234')
        check('os-ex1-8', [one(f"grep -cE '{r}' n") for r in ('^[0-9]{4,}$', '[0-9]{4,}', '^[0-9][0-9][0-9][0-9]+$', '^[0-9]{4}$')], ['2', '3', '2', '1'])
        check('os-ex1-9', one('n=1 ; echo 8 | read n ; echo $n'), '1')
        put(d, 'f', '3 a\n5 b\n2 c')
        check('os-ex2-1', one("awk '{ s += $1 } END { print s }' f"), '10')
        put(d, 'f', '1\n2\n3\n4\n5\n6')
        check('os-ex2-2', [one(c).split() for c in ('head -n 4 f | tail -n 3', 'tail -n +2 f | head -n 3', 'head -n 2 f | tail -n 4', 'tail -n 4 f | head -n 2')],
              [['2', '3', '4'], ['2', '3', '4'], ['1', '2'], ['3', '4']])
        check('os-ex2-4', one('false || echo A && echo B'), 'A\nB')
        check('os-ex2-5', bash('echo "$# $2"', d, 'un', 'deux trois', 'quatre')[0], '3 deux trois\n')
    with tempfile.TemporaryDirectory() as d:
        out, _, _ = bash(blocks('os-ex2-7', 'prompt')[0] + '\ncd ..; find projet | LC_ALL=C sort', d)
        check('os-ex2-7', out.strip(), blocks('os-ex2-7')[0])
    f, dr = 0o666 & ~0o026, 0o777 & ~0o026
    check('os-ex2-8', [oct(x)[2:] for x in (f, dr, f | 0o020 | 0o004, (dr & ~0o200 & ~0o070) | 0o050)], ['640', '751', '664', '551'])
    with tempfile.TemporaryDirectory() as d:
        s = blocks('os-ex2-9', 'context')[0]
        check('os-ex2-9', bash(s, d, stdin='4\n7\n10\n3\n0\n9\n')[0].strip(), blocks('os-ex2-9')[0])
        check('os-ex2-10', bash(s, d, stdin='0\n')[0].replace(' \n', '\n').strip('\n'), blocks('os-ex2-10')[0])
    with tempfile.TemporaryDirectory() as d:
        s = blocks('os-ex2-11')[0]
        check('os-ex2-11 usage', bash(s, d)[2], 1)
        check('os-ex2-11 not dir', bash(s, d, 'nope')[2], 2)
        os.makedirs(os.path.join(d, 'r', 'x')); os.makedirs(os.path.join(d, 'r', 'y z')); os.makedirs(os.path.join(d, 'vide'))
        for n in ('1', '2', '3 3'):
            put(os.path.join(d, 'r'), n, '')
        check('os-ex2-11', bash(s, d, 'r')[0], 'Sous-répertoires : 2\nFichiers : 3\n')
        check('os-ex2-11 empty', bash(s, d, 'vide')[0], 'Sous-répertoires : 0\nFichiers : 0\n')
    with tempfile.TemporaryDirectory() as d:
        put(d, 'etudiants.txt', blocks('os-ex2-12', 'context')[0])
        got = [bash(c, d)[0] for c in blocks('os-ex2-12')[0].split('\n')]
        check('os-ex2-12', got, ['Alaoui:14\nBennani:9\nChraibi:17\nDaoudi:11\nAlaoui:12\nFassi:8\n',
                                 '103:Chraibi:Fes:17\n104:Daoudi:Meknes:11\n',
                                 '103:Chraibi:Fes:17\n101:Alaoui:Fes:14\n105:Alaoui:Rabat:12\n104:Daoudi:Meknes:11\n102:Bennani:Rabat:9\n106:Fassi:Fes:8\n',
                                 '3\n'])
        b = blocks('os-ex2-13')
        check('os-ex2-13', [bash(c, d)[0].strip() for c in b[0].split('\n') + [b[1]]], ['Chraibi', '3', '71', '71'])



# ---------------------------------------------------------------- SD en C
INC = '#include <stdio.h>\n#include <stdlib.h>\n'
LISTE_C = r"""
static Liste mk(int n, const int *v) { Liste l = NULL, q = NULL; for (int i = 0; i < n; i++) {
  Cellule *c = malloc(sizeof *c); c->valeur = v[i]; c->suivant = NULL; c->precedent = q; if (q) q->suivant = c; else l = c; q = c; } return l; }
static void show(Liste l) { Cellule *q = NULL; for (Cellule *c = l; c; c = c->suivant) { printf("%d ", c->valeur); if (c->precedent != q) printf("BAD "); q = c; } puts("."); }
int main(void) { int v[] = {1, 2, 3, 2}; show(supprimer(mk(4, v), 1)); show(supprimer(mk(4, v), 2)); show(supprimer(mk(3, v), 3));
  show(supprimer(mk(4, v), 9)); show(supprimer(NULL, 1)); show(supprimer(mk(1, v), 1)); return 0; }
"""
FILE_C = r"""
int main(void) { File f = {{0}, 5, 5}; int v[] = {-9, -3, -7, -4}; for (int i = 0; i < 4; i++) { f.queue = (f.queue + 1) % MAX_FILE; f.tab[f.queue] = v[i];
  printf("%d ", maximum(f)); } printf("%d %d\n", f.tete, f.queue); return 0; }
"""
PILE_C = r"""
Pile pile_vide(void) { Pile p; p.sommet = -1; return p; }
int est_vide(Pile p) { return p.sommet == -1; }
Pile empiler(Pile p, char e) { p.elements[++p.sommet] = e; return p; }
Pile depiler(Pile p) { p.sommet--; return p; }
char sommet(Pile p) { return p.elements[p.sommet]; }
"""
PILE_MAIN = r"""
int main(void) { const char *t[] = {"(a[i]+2)", "(a[i)]", "((", ")(", "", "[()]()", "]"}; for (int i = 0; i < 7; i++) printf("%d ", bien_parenthesee(t[i])); return 0; }
"""
ABR_C = r"""
static Arbre ins(Arbre a, int x) { if (!a) { a = calloc(1, sizeof *a); a->valeur = x; } else if (x < a->valeur) a->fg = ins(a->fg, x); else a->fd = ins(a->fd, x); return a; }
int main(void) { int v[] = {50, 30, 80, 20, 40, 70, 90, 35}; Arbre a = NULL; for (int i = 0; i < 8; i++) a = ins(a, v[i]);
  for (int x = 10; x <= 90; x += 5) { int n = 0; for (int i = 0; i < 8; i++) n += v[i] > x; if (compter_superieurs(a, x) != n) puts("BAD"); } puts("ok"); return 0; }
"""


def cc(name, src, want):
    if not name.startswith(ONLY):
        return
    with tempfile.TemporaryDirectory() as d:
        put(d, 'a.c', INC + src)
        r = subprocess.run(['gcc', '-std=c99', '-Wall', '-Werror', 'a.c', '-o', 'a.exe'], cwd=d, capture_output=True, text=True)
        check(name, run([os.path.join(d, 'a.exe')], d)[0] if r.returncode == 0 else r.stderr, want)


def up(t, x):
    t = t + [x]; i = len(t) - 1
    while i and t[(i - 1) // 2] < t[i]:
        t[i], t[(i - 1) // 2] = t[(i - 1) // 2], t[i]; i = (i - 1) // 2
    return t


def down(t, n, i):
    while 2 * i + 1 < n:
        k = 2 * i + 1
        if k + 1 < n and t[k + 1] > t[k]: k += 1
        if t[i] >= t[k]: break
        t[i], t[k] = t[k], t[i]; i = k


def bst(v):
    r = None
    for x in v:
        n = [x, None, None]
        if r is None: r = n; continue
        p = r
        while True:
            s = 1 if x < p[0] else 2
            if p[s] is None: p[s] = n; break
            p = p[s]
    return r


def walk(t, o):
    if t is None: return []
    g, d = walk(t[1], o), walk(t[2], o)
    return {'pre': [t[0]] + g + d, 'in': g + [t[0]] + d, 'post': g + d + [t[0]]}[o]


def height(t): return -1 if t is None else 1 + max(height(t[1]), height(t[2]))


def good(qid): return [Q[qid]['choices'][i].strip('`') for i in Q[qid]['answer']]


def sdc_papers():
    cc('sdc-ex1-16', blocks('sdc-ex1-16', 'context')[0] + '\n' + blocks('sdc-ex1-16')[0] + LISTE_C, '2 3 2 .\n1 3 2 .\n1 2 .\n1 2 3 2 .\n.\n.\n')
    cc('sdc-ex1-17', blocks('sdc-ex1-17', 'context')[0] + '\n' + blocks('sdc-ex1-17')[0] + FILE_C, '-9 -3 -3 -3 5 1\n')
    cc('sdc-ex2-16', blocks('sdc-ex2-16', 'context')[0] + PILE_C + blocks('sdc-ex2-16')[0] + PILE_MAIN, '1 0 0 0 1 1 0 ')
    cc('sdc-ex2-17', blocks('sdc-ex2-17', 'context')[0] + '\n' + blocks('sdc-ex2-17')[0] + ABR_C, 'ok\n')
    j = lambda v: ' '.join(map(str, v))
    check('sdc-ex1-1', good('sdc-ex1-1'), [str(up([50, 30, 40, 10, 20], 45))])
    t = [40, 30, 45, 10, 20]; down(t, 5, 0)
    check('sdc-ex1-2', good('sdc-ex1-2'), [str(t)])
    check('sdc-ex1-7', good('sdc-ex1-7'), [j(walk(bst([40, 20, 60, 10, 30, 50]), 'post'))])
    check('sdc-ex1-11', good('sdc-ex1-11'), [str(height(bst([1, 2, 3, 4, 5])))])
    heaps = [c for c in Q['sdc-ex2-1']['choices'] if all(v[(i - 1) // 2] >= v[i] for v in [json.loads(c.strip('`'))] for i in range(1, len(v)))]
    check('sdc-ex2-1', [h.strip('`') for h in heaps], good('sdc-ex2-1'))
    check('sdc-ex2-4', good('sdc-ex2-4'), [j(walk(bst([50, 30, 20, 40, 70, 60]), 'in'))])
    check('sdc-ex2-4 prefix', walk(bst([50, 30, 20, 40, 70, 60]), 'pre'), [50, 30, 20, 40, 70, 60])
    for qid, qid2, t in (('sdc-ex1-18', 'sdc-ex1-19', [12, 7, 25, 9, 30]), ('sdc-ex2-18', 'sdc-ex2-19', [8, 21, 5, 17, 30, 11])):
        n = len(t); rows = []
        for i in range(n // 2 - 1, -1, -1):
            down(t, n, i); rows.append(', '.join(map(str, t)))
        flat = Q[qid]['solution'].replace('**', '')
        check(qid, [r in flat for r in rows], [True] * len(rows))
        rows = []
        for k in range(n - 1, 0, -1):
            t[0], t[k] = t[k], t[0]; down(t, k, 0)
            rows.append(f"| {', '.join(map(str, t[:k]))} | {', '.join(map(str, t[k:]))} |")
        check(qid2, [r in Q[qid2]['solution'] for r in rows], [True] * len(rows))


# ---------------------------------------------------------------- RO
def has(qid, *texts):
    """The stated results are really the ones printed in the solution."""
    check(qid + ' text', [t for t in texts if t not in Q[qid]['solution']], [])


def close(name, got, want, tol=1e-6):
    import numpy as np
    check(name, bool(np.allclose(got, want, atol=tol)), True) if np.shape(got) == np.shape(want) else check(name, got, want)


def ro_papers():
    import itertools
    import numpy as np
    from scipy.optimize import linprog, minimize
    B = [(0, None)] * 2
    r = linprog([-2, -3], A_ub=[[-1, -1], [1, 2], [3, 1]], b_ub=[-2, 10, 15], bounds=B)
    close('ro-ex1-1', [*r.x, -r.fun], [4, 3, 17]); has('ro-ex1-1', 'x^*=(4,3)', 'z^*=17')
    d = linprog([2, 10, 15], A_ub=[[-1, -1, -3], [-1, -2, -1]], b_ub=[-2, -3], bounds=[(None, 0), (0, None), (0, None)])
    close('ro-ex1-2', [*d.x, d.fun], [0, 1.4, .2, 17])
    r = linprog([-1, -3], A_ub=[[1, 0], [-1, 1]], b_ub=[4, 4], A_eq=[[1, 1]], b_eq=[6], bounds=B)
    close('ro-ex2-1', [*r.x, -r.fun], [1, 5, 16]); has('ro-ex2-1', 'x^*=(1,5)', 'z^*=16')
    d = linprog([6, 4, 4], A_ub=[[-1, -1, 1], [-1, 0, -1]], b_ub=[-1, -3], bounds=[(None, None), (0, None), (0, None)])
    close('ro-ex2-2', [*d.x, d.fun], [2, 0, 1, 16])
    # every table printed for an exercise is equivalent to its constraints: check rows against the full system
    num = lambda s: eval(s.replace('−', '-').replace('*', ''), {})
    def tables(qid, part='solution'):
        out, cur = [], []
        for line in (Q[qid][part] + '\n').split('\n'):
            if line.startswith('|'): cur.append([c.strip() for c in line.strip('|').split('|')])
            elif cur:
                if cur[0][0] == 'Base': out.append(cur)
                cur = []
        return out
    def rows_ok(name, tabs, names, A, b, c):
        for k, t in enumerate(tabs):
            cols = [h.strip('$') for h in t[0][1:-1]]
            body = [r for r in t[2:] if r[0] != '$c-z$']
            M = np.array([[num(x) for x in r[1:]] for r in body], float)
            base = [r[0].strip('$') for r in body]
            full = np.array([[A[i][names.index(n)] for n in cols] + [b[i]] for i in range(len(A))], float)
            S = full[:, [cols.index(x) for x in base]]
            cb = np.array([c.get(x, 0) for x in base], float)
            red = [c.get(n, 0) - cb @ M[:, j] for j, n in enumerate(cols)]
            z = next(r for r in t[2:] if r[0] == '$c-z$')
            zval = num(z[-1].strip('$').split('=')[1])
            close(f'{name} table {k + 1}', np.r_[np.linalg.solve(S, full).ravel(), red, cb @ M[:, -1]],
                  np.r_[M.ravel(), [num(x) for x in z[1:-1]], zval])
        check(name + ' tables found', len(tabs) > 0, True)
    rows_ok('ro-ex1-1', tables('ro-ex1-1'), ['x_1', 'x_2', 'e_1', 's_2', 's_3'], [[1, 1, -1, 0, 0], [1, 2, 0, 1, 0], [3, 1, 0, 0, 1]], [2, 10, 15], {'x_1': 2, 'x_2': 3})
    rows_ok('ro-ex2-1', tables('ro-ex2-1'), ['x_1', 'x_2', 's_2', 's_3'], [[1, 1, 0, 0], [1, 0, 1, 0], [-1, 1, 0, 1]], [6, 4, 4], {'x_1': 1, 'x_2': 3})
    for qid, A, b, c, cut, sol in (('ro-ex1-3', [[3, 2], [2, 4]], [17, 16], [4, 3], [-.75, -.375, 1, -.75], (5, 1, 23)),
                                   ('ro-ex2-3', [[1, 2], [3, 2]], [14, 15], [5, 4], [-.75, -.75, 1, -.75], (1, 6, 29))):
        best = max((c[0] * x + c[1] * y, x, y) for x in range(20) for y in range(20) if all(a[0] * x + a[1] * y <= v for a, v in zip(A, b)))
        check(qid, (best[1], best[2], best[0]), sol)
        C = {'x_1': c[0], 'x_2': c[1]}
        rows_ok(qid + ' relaxed', tables(qid, 'context'), ['x_1', 'x_2', 's_1', 's_2'], [A[0] + [1, 0], A[1] + [0, 1]], b, C)
        rows_ok(qid, tables(qid), ['x_1', 'x_2', 's_1', 's_2', 't'], [A[0] + [1, 0, 0], A[1] + [0, 1, 0], [0, 0] + cut[:3]], b + [cut[3]], C)
    f1 = lambda p: p[0]**2 + p[1]**2 - p[0] * p[1] - 6 * p[0]
    f2 = lambda p: p[0]**2 + 2 * p[1]**2 - 8 * p[0] - 12 * p[1]
    for qid, f, g, free, sol in (('ro-ex1-4', f1, [lambda p: 4 - p[0] - p[1]], (4, 2, -12), (3, 1, -11)),
                                 ('ro-ex2-4', f2, [lambda p: 6 - p[0] - p[1], lambda p: 2 - p[0]], (4, 3, -34), (2, 3, -30))):
        u = minimize(f, [0, 0]); v = minimize(f, [0, 0], constraints=[{'type': 'ineq', 'fun': h} for h in g], method='SLSQP')
        close(qid, [*u.x, u.fun, *v.x, v.fun], [*free, *sol], 1e-3)
    sys.path.insert(0, HERE)
    import draw_figures as D
    nets = []
    D.network = lambda *a: nets.append(a)
    D.ro()
    for (_, f, cap, cost), qid, vmax, c0, cmin in zip(nets, ('ro-ex1', 'ro-ex2'), (11, 8), (104, 93), (89, 87)):
        A = [[(a[0] == n) - (a[1] == n) for a in D.ARCS] for n in 'abcd']
        out = [(a[0] == 'e') * 1 for a in D.ARCS]
        bd = [(0, k) for k in cap]
        check(qid + '-5 start', ([int(x) for x in np.dot(A, f)], all(x <= k for x, k in zip(f, cap))), ([0] * 4, True))
        close(qid + '-5 max', -linprog([-x for x in out], A_eq=A, b_eq=[0] * 4, bounds=bd).fun, vmax)
        g = dict(re.findall(r'\$(\w\w)=(\d+)\$', Q[qid + '-6']['prompt']))
        g = [int(g[a]) for a in D.ARCS]
        g5 = dict(re.findall(r'\$(\w\w)=(\d+)\$', Q[qid + '-5']['solution']))
        check(qid + '-5 flow', [int(g5[a]) for a in D.ARCS], g)
        check(qid + '-6 flow', ([int(x) for x in np.dot(A, g)], all(x <= k for x, k in zip(g, cap)), int(np.dot(out, g))), ([0] * 4, True, vmax))
        check(qid + '-6 cost', int(np.dot(g, cost)), c0)
        close(qid + '-6 min', linprog(cost, A_eq=A + [out], b_eq=[0] * 4 + [vmax], bounds=bd).fun, cmin)
        cuts = min(sum(k for a, k in zip(D.ARCS, cap) if a[0] in W and a[1] not in W)
                   for n in range(5) for W in [('e',) + x for x in itertools.combinations('abcd', n)])
        check(qid + '-5 cut', (cuts, sum(k for a, k in zip(D.ARCS, cap) if a[0] in 'eabc' and a[1] not in 'eabc')), (vmax, vmax))


# ---------------------------------------------------------------- Proba
def proba_papers():
    import numpy as np
    from scipy.integrate import quad
    from scipy.stats import binom, norm, poisson
    fr = lambda v: f'{round(v + 1e-12, 2):g}'.replace('.', '{,}')
    def grouped(b, n):
        b, n = np.array(b, float), np.array(n, float); N = n.sum(); m = (b[1:] + b[:-1]) / 2
        mu = n @ m / N; V = n @ m**2 / N - mu**2; C = np.r_[0, n.cumsum()]
        def q(p):
            i = np.searchsorted(C, p * N) - 1
            return b[i] + (b[i + 1] - b[i]) * (p * N - C[i]) / n[i]
        return mu, V, q(.25), q(.5), q(.75), n @ m**2, n / np.diff(b)
    mu, V, q1, me, q3, s2, dens = grouped([4, 10, 20, 30, 50, 70], [10, 22, 26, 14, 8])
    close('pr-ex1-1', mu, 26.125)
    check('pr-ex1-2 modal', int(dens.argmax()), 2); has('pr-ex1-2', fr(me), fr(q1), fr(q3))
    check('pr-ex1-3 sum', round(s2), 72890)
    has('pr-ex1-3', fr(q3 - q1), fr(q1 - 1.5 * (q3 - q1)), fr(q3 + 1.5 * (q3 - q1)), fr(V), fr(V**.5), fr(V**.5 / mu), fr((q1 + q3 - 2 * me) / (q3 - q1)))
    mu, V, q1, me, q3, s2, dens = grouped([0, 2, 4, 6, 10, 16], [9, 24, 30, 12, 5])
    close('pr-ex2-1', mu, 4.9); check('pr-ex2-1 modal', int(dens.argmax()), 2)
    check('pr-ex2-2 sum', round(s2), 2588)
    has('pr-ex2-2', fr(q1), fr(me), fr(q3), fr(V), fr(V**.5), fr(V**.5 / mu), fr(q3 - q1), '10{,}13')
    x, y = np.array([1, 3, 4, 6, 8, 8]), np.array([6, 8, 10, 11, 14, 17])
    cov = np.cov(x, y, bias=True); a, b = np.polyfit(x, y, 1)
    close('pr-ex2-3', [x.mean(), y.mean(), cov[0, 1], a, b, 7 * a + b], [5, 11, 9, 1.35, 4.25, 13.7])
    has('pr-ex2-3', fr(cov[0, 0]), fr(cov[1, 1]), fr(np.corrcoef(x, y)[0, 1]))
    I = lambda g, lo, hi: quad(g, lo, hi)[0]
    f = lambda t: .75 * t * (2 - t)
    close('pr-ex1-4', [I(f, 0, 2), I(lambda t: t * f(t), 0, 2), I(lambda t: t * t * f(t), 0, 2) - 1, I(f, 1.5, 2) / I(f, 1, 2)], [1, 1, .2, .3125])
    g = lambda u: 3 / 8 * (2 - u**.5)
    close('pr-ex1-5', [I(g, 0, v) for v in (.5, 1, 2, 4)], [I(f, 0, v**.5) for v in (.5, 1, 2, 4)])
    f = lambda t: 1.5 / t**2
    m = I(lambda t: t * f(t), 1, 3)
    close('pr-ex2-4', [I(f, 1, 3), m, I(f, 1, 1.5), I(lambda t: t * t * f(t), 1, 3)], [1, 1.5 * np.log(3), .5, 3])
    has('pr-ex2-4', fr(m), fr(3 - m * m))
    close('pr-ex2-5', [I(f, 1 / v, 3) for v in (.4, .6, .9)], [1.5 * v - .5 for v in (.4, .6, .9)])
    has('pr-ex1-6', fr(poisson.pmf(0, 2)), fr(poisson.cdf(2, 2)), fr(poisson.pmf(4, 5)))
    s = 20**.5
    close('pr-ex1-7', [norm.cdf(4.5 / s) - norm.cdf(-5.5 / s), poisson.cdf(24, 20) - poisson.cdf(14, 20)], [.734, .738], 1e-3)
    check('pr-ex1-8', next(k for k in range(60) if 1 - norm.cdf((k + .5 - 20) / s) < .05), 27)
    close('tables', norm.cdf([1.01, 1.23, 1.645, 1.26, 2]), [.8438, .8907, .95, .8962, .9772], 6e-5)
    close('pr-ex2-6', [.6 * .03 + .4 * .08, .032 / .05], [.05, .64])
    has('pr-ex2-7', fr(binom.sf(1, 10, .05)), '0{,}90')
    close('pr-ex2-7', [binom.pmf(0, 10, .05), binom.pmf(1, 10, .05), norm.cdf(5.5 / 19**.5)], [.599, .315, .8962], 6e-4)


# ---------------------------------------------------------------- Web 2 (headless Chrome)
CHROME = next((p for p in (r'C:\Program Files\Google\Chrome\Application\chrome.exe', shutil.which('google-chrome') or '') if p and os.path.exists(p)), None)


def page(name, qid, test, want, pre='', css=True):
    if not name.startswith(ONLY):
        return
    b = blocks(qid)
    html, style, js = b[0], b[1], (b[2] if len(b) > 2 else '')
    doc = (f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{style}</style></head><body>{html}\n<script>{pre}\n{js}</script>\n'
           '<script>const $ = (i) => document.getElementById(i), click = (i) => $(i).click(), wait = (ms) => new Promise((r) => setTimeout(r, ms));\n'
           f'(async () => {{ const out = []; try {{ {test} }} catch (e) {{ out.push(String(e)); }}\n'
           'const p = document.createElement("pre"); p.id = "OUT"; p.textContent = JSON.stringify(out); document.body.appendChild(p); })();</script></body></html>')
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
        put(d, 'p.html', doc)
        r = subprocess.run([CHROME, '--headless=new', '--disable-gpu', f'--user-data-dir={os.path.join(d, "prof")}', '--virtual-time-budget=200000',
                            '--dump-dom', 'file:///' + os.path.join(d, 'p.html').replace('\\', '/')], capture_output=True, timeout=120)
        m = re.search(r'<pre id="OUT">(.*?)</pre>', r.stdout.decode('utf-8'), re.S)
        import html as H
        check(name, json.loads(H.unescape(m.group(1))) if m else r.stderr.decode('utf-8', 'replace')[-300:], want)


def web_papers():
    if not CHROME:
        print('SKIP web papers: Chrome not found'); return
    page('w2-ex1-3', 'w2-ex1-3', '''
      const t = (v, b) => { $("texte").value = v; click(b); out.push($("resultat").textContent); };
      t("bonjour", "inverser"); t("Été Y Aout", "compter"); t("   ", "inverser"); t("", "compter");''',
         ['ruojnob', 'Voyelles : 4', 'Saisis un texte.', 'Saisis un texte.'])
    page('w2-ex1-4', 'w2-ex1-4', '''
      const X = () => parseInt($("balle").style.left || "0"), xs = [];
      new MutationObserver(() => xs.push(X())).observe($("balle"), { attributes: true });
      click("demarrer"); click("demarrer"); click("demarrer"); await wait(520); click("arreter"); const a = X(); await wait(500);
      out.push(a === 50 || a === 45 || a === 55, X() === a); click("demarrer"); await wait(9000); click("arreter");
      out.push(Math.max(...xs), Math.min(...xs) >= 0, xs.every((v, i) => !i || Math.abs(v - xs[i - 1]) === 5), getComputedStyle($("balle")).borderRadius);''',
         [True, True, 360, True, True, '50%'])
    page('w2-ex1-5', 'w2-ex1-5', '''
      const T = $("temps"), S = () => T.textContent + "|" + T.className + "|" + T.style.visibility;
      for (const v of ["", "0", "2.5", "181"]) { $("duree").value = v; click("lancer"); out.push($("erreur").textContent !== "" && T.textContent === "00:00"); }
      out.push(format(309), format(7200)); $("duree").value = "1"; click("lancer"); click("lancer"); out.push($("erreur").textContent, S());
      await wait(49500); out.push(S()); await wait(1000); out.push(S()); await wait(1000); out.push(S()); await wait(9000); out.push(S()); await wait(3000); out.push(S());''',
         [True] * 4 + ['05:09', '120:00', '', '01:00||visible', '00:11||visible', '00:10|urgent|visible', '00:09|urgent|hidden', 'Terminé|urgent|visible', 'Terminé|urgent|visible'])
    page('w2-ex2-3', 'w2-ex2-3', '''
      const R = document.querySelector(".cadre").getBoundingClientRect();
      for (const c of [".un", ".deux", ".trois", ".etiquette"]) { const r = document.querySelector(c).getBoundingClientRect(); out.push([r.left - R.left - 1, r.top - R.top - 1, r.width, r.height]); }
      const at = (x, y) => document.elementFromPoint(R.left + 1 + x, R.top + 1 + y).className; out.push(at(200, 80), at(160, 150), at(200, 120), at(100, 50));''',
         [[70, 20, 140, 140], [190, 20, 140, 140], [130, 100, 140, 140], [160, 100, 80, 40], 'disque deux', 'disque trois', 'etiquette', 'disque un'])
    page('w2-ex2-4', 'w2-ex2-4', '''
      const add = (v) => { $("tache").value = v; click("ajouter"); };
      add("lire"); add("   "); add("<b>coder</b>"); out.push($("compteur").textContent); click("voir"); out.push($("code").value);
      $("liste").firstChild.click(); out.push($("compteur").textContent, $("liste").textContent); $("tache").value = "x"; click("ajouter"); out.push($("tache").value);''',
         ['Tâches : 2', '<li>lire</li><li>&lt;b&gt;coder&lt;/b&gt;</li>', 'Tâches : 1', '<b>coder</b>', ''])
    page('w2-ex2-5', 'w2-ex2-5', '''
      const s = (v) => { $("recherche").value = v; $("recherche").dispatchEvent(new Event("input")); out.push([...$("corps").rows].map((r) => r.cells[0].textContent).join(" ") + "|" + $("moyenne").textContent); };
      out.push($("corps").rows.length, $("moyenne").textContent, [...document.querySelectorAll(".faible")].map((e) => e.textContent).join()); s("OU"); s("a"); s("zz"); s("ben");''',
         [4, 'Moyenne : 12.50', '8', 'Alaoui Daoudi|Moyenne : 12.50', 'Alaoui Bennani Chraibi Daoudi|Moyenne : 12.50', '|Aucun résultat', 'Bennani|Moyenne : 8.00'],
         pre=blocks('w2-ex2-5', 'prompt')[0])


if __name__ == '__main__':
    os_papers()
    sdc_papers()
    ro_papers()
    proba_papers()
    web_papers()
    print('SOME FAILED' if fails else 'ALL MOCK-PAPER CODE VERIFIED')
    sys.exit(bool(fails))
