"""Run the code of the model answers in the « Méthodes » tab of Web 2, SD en C and Prog C.

    npx vite-node scripts/dump_methods.ts > scripts/.methods_dump.json
    python scripts/verify_methods_code.py

The ``` blocks are read from the site content itself. Web pages are driven in headless
Chrome with virtual time, C programs are compiled with gcc -Wall -Werror and run,
and the hand traces of SD en C (heap, BST, AVL, traversals) are recomputed.
"""
import html as H, json, os, re, shutil, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
for s in (sys.stdout, sys.stderr):
    s.reconfigure(encoding='utf-8')
M = {m['id']: m for m in json.load(open(os.path.join(HERE, '.methods_dump.json'), encoding='utf-8'))}
CHROME = next((p for p in (r'C:\Program Files\Google\Chrome\Application\chrome.exe', shutil.which('google-chrome') or '') if p and os.path.exists(p)), None)
jobs = []


def blocks(mid, part='answer'):
    return [b.strip('\n') for b in re.findall(r'```\n(.*?)```', M[mid][part], re.S)]


def put(d, name, text):
    with open(os.path.join(d, name), 'w', encoding='utf-8', newline='\n') as f:
        f.write(text + '\n')


def chrome(mid, test, want, extra_css='', pre=''):
    page, css, js = '', extra_css, ''
    for b in blocks(mid):
        if b.lstrip().startswith('<'):
            page += b
        elif re.search(r'\b(const|function|let)\b', b):
            js += b + '\n'
        else:
            css += b + '\n'
    doc = (f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{css}</style></head><body>{page}\n<script>{pre}\n{js}</script>\n'
           '<script>const $ = (i) => document.getElementById(i), click = (i) => $(i).click(), wait = (ms) => new Promise((r) => setTimeout(r, ms));\n'
           f'(async () => {{ const out = []; try {{ {test} }} catch (e) {{ out.push(String(e)); }}\n'
           'const p = document.createElement("pre"); p.id = "OUT"; p.textContent = JSON.stringify(out); document.body.appendChild(p); })();</script></body></html>')
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
        put(d, 'p.html', doc)
        r = subprocess.run([CHROME, '--headless=new', '--disable-gpu', f'--user-data-dir={os.path.join(d, "prof")}', '--virtual-time-budget=60000',
                            '--dump-dom', 'file:///' + os.path.join(d, 'p.html').replace('\\', '/')], capture_output=True, timeout=50)
        m = re.search(r'<pre id="OUT">(.*?)</pre>', r.stdout.decode('utf-8'), re.S)
        got = json.loads(H.unescape(m.group(1))) if m else r.stderr.decode('utf-8', 'replace')[-300:]
    return mid, got, want


def web(mid, test, want, **k):
    jobs.append(lambda: chrome(mid, test, want, **k))


def compile_run(name, src, stdin, want):
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
        put(d, 'a.c', src)
        r = subprocess.run(['gcc', '-std=c99', '-Wall', '-Werror', 'a.c', '-o', 'a.exe'], cwd=d, capture_output=True, text=True, timeout=50)
        if r.returncode:
            return name, r.stderr, want
        r = subprocess.run([os.path.join(d, 'a.exe')], input=stdin.encode(), capture_output=True, timeout=20)
        return name, r.stdout.decode('utf-8').replace('\r\n', '\n'), want


def c(mid, want, stdin='', main='', keep=None):
    b = [x for x in blocks(mid) if keep is None or keep in x]
    inc = '' if '#include' in b[0] else '#include <stdio.h>\n#include <stdlib.h>\n'
    jobs.append(lambda: compile_run(mid, inc + '\n'.join(b) + '\n' + main, stdin, want))


# ---------------------------------------------------------------- Web 2
if CHROME:
    # selector card: the statement's rules on elements that match and elements that do not
    rules = blocks('w2-m-selecteurs', 'statement')[0]
    chrome_sel = '''document.body.insertAdjacentHTML("beforeend", '<input name="ville"><input name="villes"><p class="grande note">a</p><p class="notes">b</p><div id="menu"></div><div id="menu-haut"></div><div id="menuhaut"></div><a href="cours.zip">z</a><a href="cours.zip.pdf">y</a><section><h2>T</h2><p>A</p><p>B</p></section>');
      const st = (s, p) => [...document.querySelectorAll(s)].map((e) => getComputedStyle(e)[p]);
      out.push(st("input", "color").map((x) => x === "rgb(0, 0, 128)"), st("body > p", "fontStyle"), st("div", "backgroundColor").map((x) => x === "rgb(128, 128, 128)"), st("a", "fontWeight"), st("section p", "textIndent").map((x) => parseFloat(x) > 30));'''
    web('w2-m-selecteurs', chrome_sel, [[True, False], ['italic', 'normal'], [True, True, False], ['700', '400'], [True, False]], extra_css=rules)
    web('w2-m-zones', '''
      const R = $("cadre").getBoundingClientRect(), at = (x, y) => document.elementFromPoint(R.left + x, R.top + y).id;
      const p = [...document.querySelectorAll(".zone")].map((e) => { const r = e.getBoundingClientRect(); return [r.left - R.left, r.top - R.top]; });
      out.push(p, at(100, 65), at(180, 115), at(240, 150));''', [[[0, 0], [80, 50], [160, 100]], 'z1', 'z2', 'z3'])
    web('w2-m-tableau', '''
      const c = [...document.querySelectorAll("th,td")], r = (t) => c.find((e) => e.textContent === t).getBoundingClientRect();
      out.push(Math.abs(r("Jour").height - r("Horaires").height - r("Matin").height) < 2, Math.abs(r("Horaires").width - r("Matin").width - r("Soir").width) < 2, Math.abs(r("Matin").left - r("Web").left) < 1);
      out.push([...document.styleSheets[0].cssRules].filter((x) => x.selectorText.includes("hover")).map((x) => [...document.querySelectorAll(x.selectorText.replace(":hover", ""))].map((e) => e.cells[0].textContent).join() + " " + x.style.backgroundColor));''',
        [True, True, True, ['Lundi yellow', 'Mardi lightgreen']])
    web('w2-m-formulaire', '''
      const go = () => { $("club").querySelector("[type=submit]").click(); out.push($("message").textContent); };
      go(); $("nom").value = "Salma"; $("age").value = "20"; go(); $("conf").checked = true; go(); $("nom").value = "  "; go();
      $("club").querySelector("[type=reset]").click(); await wait(10); out.push($("message").textContent + $("nom").value + $("age").value, document.querySelector(":checked"));''',
        ['Remplis tous les champs.', 'Remplis tous les champs.', 'Salma, 20 ans, Confirmé', 'Remplis tous les champs.', '', None])
    web('w2-m-texte', '''
      const go = (t, k, b) => { $("source").value = t; $("cle").value = k; click(b); out.push($("resultat").value); };
      go("ZOE 7", 3, "chiffrer"); go("CRH 7", 3, "dechiffrer"); go("Abc-A", -30, "chiffrer"); go("ABC", 53, "dechiffrer"); out.push(-1 % 26);''',
        ['CRH 7', 'ZOE 7', 'Wbc-W', 'ZAB', -1])
    web('w2-m-liste', '''
      for (const v of ["Pain", "  ", "Lait"]) { $("article").value = v; click("ajouter"); out.push($("article").value); } out.push($("code").value);''',
        ['', '  ', '', '<ul>\n  <li>Pain</li>\n  <li>Lait</li>\n</ul>'])
    web('w2-m-diaporama', '''
      const S = () => $("texte").textContent.slice(0, 4) + $("image").getAttribute("src"); out.push(S());
      await wait(4100); out.push(S()); click("pause"); await wait(9000); out.push(S()); click("reprendre"); click("reprendre"); await wait(4100); out.push(S()); await wait(4000); out.push(S());''',
        ['Livrpromo1.png', 'Cahipromo2.png', 'Cahipromo2.png', 'Livrpromo3.png', 'Livrpromo1.png'])
    web('w2-m-hasard', '''
      let ok = true; const seen = new Set();
      for (let k = 0; k < 3000; k++) { const t = tirage(4, 10, 30); t.forEach((x) => seen.add(x)); ok = ok && new Set(t).size === 4 && t.every((x, i) => Number.isInteger(x) && x >= 10 && x <= 30 && (!i || x > t[i - 1])); }
      out.push(ok, seen.size); click("tirer"); out.push([...document.querySelectorAll(".zone")].every((e) => +e.textContent >= 10));''', [True, 21, True])
    web('w2-m-animation', '''
      const B = () => parseInt(cabine.style.bottom || "0"), near = (a, b) => Math.abs(a - b) <= 2;
      click("monter"); click("monter"); await wait(2010); out.push(near(B(), 40)); await wait(15000); out.push(B()); click("descendre"); await wait(1010); out.push(near(B(), 240)); await wait(15000); out.push(B());''',
        [True, 260, True, 0])
    web('w2-m-date', '''
      out.push(enLettres(new Date(2027, 0, 1)), enLettres(new Date(2027, 1, 28)), restant(new Date(2027, 7, 20, 4, 55)), restant(new Date(2027, 8, 1, 8, 0)), restant(new Date(2027, 7, 31, 7, 59)));
      out.push($("date").textContent === enLettres(new Date())); let n = 0, last = ""; for (let i = 0; i < 20; i++) { await wait(100); const v = $("titre").style.visibility; if (v !== last) n++; last = v; } out.push(n >= 3 && n <= 5);''',
        ['vendredi 1 janvier 2027', 'dimanche 28 février 2027', '12 jours, 3 h et 5 mn', "C'est la rentrée", '1 jours, 0 h et 1 mn', True, True])
    web('w2-m-couleur', '''
      const bg = () => getComputedStyle($("zone")).backgroundColor; out.push(bg(), $("rouge").options.length + $("vert").options.length + $("bleu").options.length);
      const s = (i, v) => { $(i).value = v; $(i).dispatchEvent(new Event("change")); }; s("rouge", "33"); s("vert", "CC"); s("bleu", "00"); out.push(bg(), $("code").textContent);''',
        ['rgb(255, 255, 255)', 18, 'rgb(51, 204, 0)', '#33CC00'])
    web('w2-m-qcm', '''
      const go = () => { click("evaluer"); out.push($("score").textContent, $("detail").textContent); }, pick = (q, v) => document.querySelector(`[name=${q}][value=${v}]`).checked = true;
      go(); pick("q1", "a"); pick("q2", "b"); go(); pick("q2", "c"); pick("q3", "b"); go(); go(); out.push(typeof "5");''',
        ['Score : 0 / 9', 'Justes :  | Fausses :  | Sans réponse : 1, 2, 3', 'Score : 2 / 9', 'Justes : 1 | Fausses : 2 | Sans réponse : 3']
        + ['Score : 9 / 9', 'Justes : 1, 2, 3 | Fausses :  | Sans réponse : '] * 2 + ['string'])
    web('w2-m-sommaire', '''
      out.push([...document.querySelectorAll("h2")].map((e) => e.id + e.textContent), [...document.querySelectorAll("#sommaire a")].map((a) => a.getAttribute("href") + a.textContent), $("images").textContent, ". " + 0 + 1);''',
        [['titre11. Introduction', 'titre22. Méthode', 'titre33. Conclusion'], ['#titre11. Introduction', '#titre22. Méthode', '#titre33. Conclusion'], 'Images : 1', '. 01'])
    web('w2-m-sortie', '''
      await wait(50); out.push(LOG, damier(3));''', [['42 2', '[6,4,10]', '[10,100,9]', '8', 'fin'], [[1, 0, 1], [0, 1, 0], [1, 0, 1]]],
        pre='const LOG = []; { const console = { log: (...a) => LOG.push(a.map((x) => typeof x === "object" ? JSON.stringify(x) : String(x)).join(" ")) };\n'
            + blocks('w2-m-sortie', 'statement')[0] + '\n}')
else:
    print('SKIP Web 2: Chrome not found')

# ---------------------------------------------------------------- Prog C
cases = re.split(r'/\* Cas \d \*/', blocks('pc-m-trace', 'statement')[0])[1:]
jobs.append(lambda: compile_run('pc-m-trace', '#include <stdio.h>\nint main(void) {\n' + ''.join(
    '{ %s printf("%%g %%d %%g\\n", (double) a, b, (double) c); }\n' % s for s in cases) + 'return 0; }', '', '5 8 4\n8 1 5\n2.5 6 3.5\n'))
c('pc-m-fonction', 'x = H(x) = 3.00\n', '-1\n')
c('pc-m-fonction', 'x = H(x) = 10.00\n', '2\n')
c('pc-m-saisie', 'Entier entre 1 et 100 : ' * 3 + 'Somme = 18\n', '0\n101\n10\n')
c('pc-m-parcours', ''.join(f'Temperature {i} : ' for i in range(1, 6)) + '18, 25, 21, 25, 14\nMoyenne : 20.60\nMaximum : 25 (indice 1)\n', '18 25 21 25 14')
SHOW = 'static void show(int *t, int n) { for (int i = 0; i < n; i++) printf("%d ", t[i]); puts(""); }\n'
c('pc-m-place', '2 3 4 1 \n1 4 3 2 \n5 6 7 \n2 5 5 1 5 \n', main=SHOW + '''int main(void) { int t[] = {1, 2, 3, 4}; rotation_gauche(t, 4); show(t, 4); miroir(t, 4); show(t, 4);
  int o[] = {7, 6, 5}; miroir(o, 3); show(o, 3); int p[] = {9, 6, 1, 5}; printf("%d ", plafonner(p, 4, 5)); show(p, 4); return 0; }''')
c('pc-m-compter', '0 2 1 2 \n1\n3 3 1 2 \n', main=SHOW + '''int main(void) { int t[] = {3, 1, 3, 2, 1}, f[4]; frequences(t, 5, f, 3); show(f, 4); printf("%d\\n", plus_frequent(f, 3));
  int k = supprimer_doublons(t, 5); printf("%d ", k); show(t, k); return 0; }''')
c('pc-m-pointeurs', '8 9 4 2\n9 5 8 3 9 4 7 36\n', main='int main(void) {\n' + blocks('pc-m-pointeurs', 'statement')[0]
  + '''printf("%d %d %d %d\\n", *p + 3, *(p + 3), (int) (&t[4] - p), *(p + *(p + 2))); p = p + 2; (*p)++; p++;
  printf("%d ", *p); for (int i = 0; i < 6; i++) printf("%d ", t[i]); printf("%d\\n", somme(t, 6)); return 0; }''')
c('pc-m-adresse', '4 9\nMoyenne 11.25, admis 2\n')
c('pc-m-malloc', 'N = N = 2 7 8 12 \n', '0\n4\n2 5 1 4\n')
c('pc-m-fusion', '1 2 2 4 7 8 9 \n3 5 \n3 3 9 1 4 10 20 15 \n', main=SHOW + '''int main(void) { int a[] = {2, 4, 9}, b[] = {1, 2, 7, 8}; int *r = fusion(a, 3, b, 4); show(r, 7); free(r);
  r = fusion(a, 0, (int[]) {3, 5}, 2); show(r, 2); free(r);
  int t[] = {9, 10, 1, 20, 15, 4}; int *p, *g, np, ng; separer(t, 6, 10, &p, &np, &g, &ng); printf("%d %d ", np, ng); for (int i = 0; i < np; i++) printf("%d ", p[i]); show(g, ng); free(p); free(g); return 0; }''')
c('pc-m-fonctions', 'x = -12.00\n5.00\n2.00\nSomme = -5.00\nD(2, 3) = 7.00\n2.0 5.0 10.0\n', '-2\n')
c('pc-m-struct', 'Nom et prix : ' * 3 + '\nMoyenne : 30.00\nlampe\n', 'stylo 10\ncahier 20\nlampe 60\n')
c('pc-m-recursif', '1 1 2 5\n3 : ensemble 1\n1 : ensemble 2\n4 : ensemble 2\n2 : ensemble 1\n' + 'partition impossible\n' * 2,
  main='''int main(void) { int ch[4]; printf("%d %d %d %d\\n", nb_chiffres(0), nb_chiffres(9), nb_chiffres(10), nb_chiffres(12345));
  partition((int[]) {3, 1, 4, 2}, 4, ch); partition((int[]) {1, 1, 6}, 3, ch); partition((int[]) {1, 2}, 2, ch); return 0; }''')

# ---------------------------------------------------------------- SD en C
def sd(mid, want, main, pre='', types=True, stdin=''):
    """The type of the card (formulas), course primitives, the answer's functions, then a test main."""
    ty = [x for x in blocks(mid, 'formulas') if 'typedef' in x] if types else []
    code = [x for x in blocks(mid) if '{' in x]
    src = '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n'
    if 'typedef int Element' not in ''.join(ty + code) and 'typedef char Element' not in pre:
        src += 'typedef int Element;\n'
    src += '\n'.join(ty) + '\n' + pre + '\n' + '\n'.join(code) + '\n' + main
    jobs.append(lambda: compile_run(mid, src, stdin, want))


PILE = '''Pile pile_vide(void) { Pile p; p.sommet = -1; return p; }
int %s(Pile p) { return p.sommet == -1; }
Pile empiler(Pile p, Element e) { if (p.sommet >= MAX_PILE - 1) exit(3); p.elements[++p.sommet] = e; return p; }
Pile depiler(Pile p) { if (p.sommet == -1) exit(4); p.sommet--; return p; }
Element sommet(Pile p) { if (p.sommet == -1) exit(5); return p.elements[p.sommet]; }
'''
FILE = '''File file_vide(void) { File f; f.tete = f.queue = 0; return f; }
int %s(File f) { return f.tete == f.queue; }
File enfiler(File f, Element e) { if ((f.queue + 1) %% MAX_FILE == f.tete) exit(6); f.queue = (f.queue + 1) %% MAX_FILE; f.tab[f.queue] = e; return f; }
File defiler(File f) { if (f.tete == f.queue) exit(7); f.tete = (f.tete + 1) %% MAX_FILE; return f; }
Element tete(File f) { if (f.tete == f.queue) exit(8); return f.tab[(f.tete + 1) %% MAX_FILE]; }
'''
T_PILE = blocks('sd-m-pile-fonctions', 'formulas')[0] + '\n'
T_FILE = blocks('sd-m-file-circulaire', 'formulas')[0].replace('100', '6') + '\n'
T_ARBRE = blocks('sd-m-arbre-fonctions', 'formulas')[0] + '\n'
NOEUD = 'static Arbre_Binaire N(Element v, Arbre_Binaire g, Arbre_Binaire d) { Noeud *n = malloc(sizeof(Noeud)); n->valeur = v; n->fg = g; n->fd = d; return n; }\n'
LISTE = 'static void show(Liste l) { for (; l; l = l->suivant) printf("%d ", l->valeur); puts(""); }\n'
T_LISTE = '\n'.join(blocks('sd-m-liste-rang', 'formulas')[:1]) + '\n'

jobs.append(lambda: compile_run('sd-m-tad', re.sub(r'#include "panier.h"\n', '', '\n'.join(blocks('sd-m-tad'))), '', '2 articles\nstylo : 4.00\n'))
sd('sd-m-simuler', '3\n2 0 30 3\n8\n', T_PILE.replace('typedef int Element;\n', '') + PILE % 'est_vide' + T_FILE.replace('6', '5') + FILE % 'file_est_vide' + '''int main(void) {
  Pile p = pile_vide(); p = empiler(p, 8); p = empiler(p, 3); p = empiler(p, 5); p = depiler(p); p = empiler(p, 9); p = empiler(p, 1); p = depiler(p); p = depiler(p); printf("%d\\n", sommet(p));
  File f = file_vide(); f = enfiler(f, 10); f = enfiler(f, 20); f = enfiler(f, 30); f = defiler(f); f = defiler(f); f = enfiler(f, 40); f = enfiler(f, 50);
  printf("%d %d %d %d\\n", f.tete, f.queue, tete(f), (f.queue - f.tete + MAX_FILE) % MAX_FILE);
  int v[] = {4, 6, 8, 2}, l[4]; for (int i = 0; i < 4; i++) l[3 - i] = v[i]; printf("%d\\n", l[1]); return 0; }''', types=False)
sd('sd-m-liste-rang', '12 23 10 \n12 23 25 10 \n12 25 10 \n25 10 \n25 10 7 \n25 10 \n\n', LISTE + '''int main(void) { Liste l = NULL; l = inserer(l, 1, 12); l = inserer(l, 2, 10); l = inserer(l, 2, 23); show(l);
  l = inserer(l, 3, 25); show(l); l = supprimer(l, 2); show(l); l = supprimer(l, 1); show(l); l = inserer(l, 3, 7); show(l); l = supprimer(l, 3); show(l); l = supprimer(l, 1); l = supprimer(l, 1); show(l); return 0; }''')
sd('sd-m-liste-parcours', '1 1 0 0\n1 2 3 4 5 \n1 2 3 \n4 5 \n3 2 1 \n1 2 3 4 5 \n\n4 5 \n', LISTE + '''int main(void) { Liste a = NULL, b = NULL; for (int i = 3; i; i--) { Cellule *c = malloc(sizeof *c); c->valeur = i; c->suivant = a; a = c; }
  for (int i = 5; i > 3; i--) { Cellule *c = malloc(sizeof *c); c->valeur = i; c->suivant = b; b = c; }
  printf("%d %d %d %d\\n", appartient(a, 1), appartient(a, 3), appartient(a, 9), appartient(NULL, 1)); Liste r = concatener(a, b); show(r); show(a); show(b);
  a = inverser(a); show(a); show(r); show(inverser(NULL)); show(concatener(NULL, b)); return 0; }''', pre=T_LISTE.replace('typedef int Element;\n', ''))
sd('sd-m-double', '12 23 10 | 10 23 12 \n12 33 23 10 | 10 23 33 12 \n5 12 33 23 10 | 10 23 33 12 5 \n5 12 23 10 | 10 23 12 5 \n12 23 10 | 10 23 12 \n12 23 | 23 12 \n', '''static void show(ListeD l) { CelluleD *d = NULL; for (; l; l = l->suivant) { printf("%d ", l->valeur); d = l; } printf("| "); for (; d; d = d->precedent) printf("%d ", d->valeur); puts(""); }
int main(void) { CelluleD *dix = calloc(1, sizeof *dix); dix->valeur = 10; ListeD l = dix; l = inserer_avant(l, dix, 23); CelluleD *c23 = dix->precedent; l = inserer_avant(l, c23, 12); CelluleD *c12 = l; show(l);
  l = inserer_avant(l, c23, 33); show(l); l = inserer_avant(l, c12, 5); show(l); l = supprimer_place(l, c23->precedent); show(l); l = supprimer_place(l, l); show(l); l = supprimer_place(l, dix); show(l); return 0; }''')
sd('sd-m-pile-fonctions', '2 0 0\n3 7 3 1 | 3 7 3 1 \n1 0 1 1 0\n', '''static void show(Pile p) { while (!est_vide(p)) { printf("%d ", sommet(p)); p = depiler(p); } }
int main(void) { Pile p = pile_vide(); printf("%d ", compter(empiler(empiler(p, 3), 3), 3)); p = empiler(p, 1); p = empiler(p, 3); p = empiler(p, 7); p = empiler(p, 3); printf("%d %d\\n", compter(p, 9), compter(pile_vide(), 3));
  Pile c = creer_copie(p); show(c); printf("| "); show(p); printf("\\n%d %d %d %d %d\\n", est_palindrome("kayak"), est_palindrome("pile"), est_palindrome(""), est_palindrome("abba"), est_palindrome("ab")); return 0; }''', pre=PILE % 'est_vide')
sd('sd-m-pile-expression', '1 1 0 0 0 1\n21 7 -4\n', '''int main(void) { printf("%d %d %d %d %d %d\\n", parenthesage("(1+2)*(3-4)"), parenthesage("((a))"), parenthesage(")("), parenthesage("(("), parenthesage("(1))"), parenthesage(""));
  printf("%d %d %d\\n", evaluer("82-35*+"), evaluer("7"), evaluer("15-")); return 0; }''', pre=T_PILE.replace('typedef int Element;\n', '') + PILE % 'est_vide')
sd('sd-m-file-circulaire', '2 2 0 0\n6.25 0.00\n1\n', '''int main(void) { File f = file_vide(), v = f; int i; f = enfiler(f, 7); f = enfiler(f, 7); f = enfiler(f, 7); f = defiler(f); f = defiler(f); f = defiler(f); /* 7s stay in unused cells */
  f = enfiler(f, 4); f = enfiler(f, 8); f = enfiler(f, 4); f = enfiler(f, 9); i = f.queue < f.tete;
  printf("%d %d %d %d\\n", nombre_occurrences(f, 4), nombre_occurrences_v2(f, 4), nombre_occurrences(f, 7), nombre_occurrences(v, 4)); printf("%.2f %.2f\\n%d\\n", moyenne(f), moyenne(v), i); return 0; }'''.replace('/* 7s stay in unused cells */', ''),
   pre='#undef MAX_FILE\n#define MAX_FILE 6\n' + FILE % 'est_vide')
sd('sd-m-file-pile', '3 2 1 \n1 0 0 0 1\n', '''int main(void) { File f = file_vide(), r; Pile p = pile_vide(), q; for (int i = 1; i < 4; i++) f = enfiler(f, i); for (int i = 3; i; i--) p = empiler(p, i);
  for (r = inverser_file(f); !file_est_vide(r); r = defiler(r)) printf("%d ", tete(r));
  puts(""); q = empiler(pile_vide(), 3);
  printf("%d %d %d %d %d\\n", memes_elements(p, f), memes_elements(p, inverser_file(f)), memes_elements(p, defiler(f)), memes_elements(q, f), memes_elements(pile_vide(), file_vide())); return 0; }''',
   pre=T_PILE.replace('typedef int Element;\n', '') + PILE % 'pile_est_vide' + T_FILE + FILE % 'file_est_vide')
sd('sd-m-file-chainee', '1 2 3 \n2 3 \n1 1\n9 \n', '''static void show(File f) { for (Cellule *c = f.tete; c; c = c->suivant) printf("%d ", c->valeur); puts(""); }
int main(void) { File f = file_vide(); f = enfiler(f, 1); f = enfiler(f, 2); f = enfiler(f, 3); show(f); f = defiler(f); show(f); f = defiler(f); f = defiler(f); printf("%d %d\\n", f.tete == NULL, f.queue == NULL); f = enfiler(f, 9); show(f); return 0; }''')
sd('sd-m-arbre-fonctions', '-1 0 2\n1 1 0 0\n0 1 3\n', NOEUD + '''int main(void) { Arbre_Binaire a = N(8, N(3, N(1, NULL, NULL), N(6, NULL, NULL)), N(10, NULL, N(2, NULL, NULL))), f = N(1, NULL, NULL);
  printf("%d %d %d\\n%d %d %d %d\\n", hauteur(NULL), hauteur(f), hauteur(a), chercher(a, 2), chercher(a, 8), chercher(a, 7), chercher(NULL, 1)); printf("%d %d %d\\n", nb_feuilles(NULL), nb_feuilles(f), nb_feuilles(a)); return 0; }''')
sd('sd-m-parcours', 'D B E G A C F ', NOEUD + '''int main(void) { parcours_infixe(N('A', N('B', N('D', NULL, NULL), N('E', NULL, N('G', NULL, NULL))), N('C', NULL, N('F', NULL, NULL)))); return 0; }''', pre='typedef char Element;\n' + T_ARBRE)
sd('sd-m-abr-code', '20 30 35 40 45 50 60 65 70 80 \n1 1 0 0 80\n', '''static void inf(Arbre_Binaire a) { if (a) { inf(a->fg); printf("%d ", a->valeur); inf(a->fd); } }
int main(void) { int v[] = {50, 30, 70, 20, 40, 60, 80, 35, 45, 65, 40}; Arbre_Binaire a = NULL; for (int i = 0; i < 11; i++) a = ajouter(a, v[i]); inf(a);
  printf("\\n%d %d %d %d %d\\n", chercher_iterative(a, 65), chercher_iterative(a, 50), chercher_iterative(a, 66), chercher_iterative(NULL, 1), maximum(a)); return 0; }''', pre=T_ARBRE)
sd('sd-m-tas', '52 40 47 18 25 30 33 \n9 5 1 \n', '''static void show(Tas t) { for (int i = 0; i < t.taille; i++) printf("%d ", t.tableau[i]); puts(""); }
int main(void) { Tas t = {6, {52, 40, 33, 18, 25, 30}}, v; v.taille = 0; show(ajouter(t, 47)); v = ajouter(v, 1); v = ajouter(v, 5); v = ajouter(v, 9); printf("%d ", v.tableau[0]); printf("%d %d \\n", v.tableau[2], v.tableau[1]); return 0; }''')


# hand traces, recomputed here and looked up in the text of the answer
def clean(mid):
    return re.sub(r'\*\*', '', M[mid]['answer'])


def rows(mid, wanted):
    text = clean(mid)
    jobs.append(lambda: (mid + ' (trace)', [w for w in wanted if w not in text], []))


def entasser(t, n, i):
    while 2 * i + 1 < n:
        k = max((j for j in (2 * i + 1, 2 * i + 2) if j < n), key=lambda j: t[j])
        if t[k] <= t[i]:
            return
        t[i], t[k] = t[k], t[i]
        i = k


J = lambda t, s=', ': s.join(map(str, t))
t = [18, 42, 27, 60, 35]
want = [J(t)]
for i in range(len(t) // 2 - 1, -1, -1):
    entasser(t, len(t), i)
    want.append(J(t))
for n in range(len(t) - 1, 0, -1):
    t[0], t[n] = t[n], t[0]
    entasser(t, n, 0)
    want.append(J(t[:n]) + ' \\| ' + J(t[n:]))
rows('sd-m-tri-tas', want + [J(t)])
t = [30, 40, 33, 18, 25]
entasser(t, 5, 0)
rows('sd-m-tas', [J(t)])


def ins(a, v):  # [value, left, right]
    if a is None:
        return [v, None, None]
    a[1 if v < a[0] else 2] = ins(a[1 if v < a[0] else 2], v)
    return a


def rem(a, v):
    if v != a[0]:
        k = 1 if v < a[0] else 2
        a[k] = rem(a[k], v)
        return a
    if a[2] is None or a[1] is None:
        return a[1] or a[2]
    p = a[1]
    while p[2]:
        p = p[2]
    a[1] = rem(a[1], p[0])
    a[0] = p[0]
    return a


H_ = lambda a: -1 if a is None else 1 + max(H_(a[1]), H_(a[2]))
inf = lambda a: [] if a is None else inf(a[1]) + [a[0]] + inf(a[2])
levels = lambda q: [] if not q else [a[0] for a in q] + levels([c for a in q for c in a[1:] if c])
drawn = lambda b: [int(x) for x in re.findall(r'\d+', b)]


def rot(a, k):  # child k goes up
    c = a[k]
    a[k], c[3 - k] = c[3 - k], a
    return c


def avl(a, v):
    if a is None:
        return [v, None, None]
    k = 1 if v < a[0] else 2
    a[k] = avl(a[k], v)
    if abs(H_(a[1]) - H_(a[2])) > 1:
        if (v < a[k][0]) != (k == 1):
            a[k] = rot(a[k], 3 - k)
        a = rot(a, k)
    return a


a = None
for v in (50, 30, 70, 20, 40, 60, 80, 35, 45, 65):
    a = ins(a, v)
d = [levels([a])]
rows('sd-m-abr-trace', [J(inf(a), ' ')])
for v in (20, 60, 50):
    a = rem(a, v)
d.append(levels([a]))
rows('sd-m-abr-trace', [J(inf(a), ' '), 'droite 45'])
jobs.append(lambda: ('sd-m-abr-trace (dessins)', [drawn(b) for b in blocks('sd-m-abr-trace')], d))
a, e = None, []
for v in (40, 20, 10, 50, 60, 30):
    a = avl(a, v)
    if v in (10, 60, 30):
        e.append(levels([a]))
jobs.append(lambda: ('sd-m-avl (dessins)', [drawn(b) for b in blocks('sd-m-avl')], e))
g = ['A', ['B', ['D', None, None], ['E', None, ['G', None, None]]], ['C', None, ['F', None, None]]]
pre_ = lambda a: [] if a is None else [a[0]] + pre_(a[1]) + pre_(a[2])
post = lambda a: [] if a is None else post(a[1]) + post(a[2]) + [a[0]]
rows('sd-m-parcours', ['Préfixe | ' + J(pre_(g), ' '), 'Infixe | ' + J(inf(g), ' '), 'Postfixe | ' + J(post(g), ' '), 'Largeur | ' + J(levels([g]), ' '), f'Hauteur : {H_(g)}', f'Taille : {len(inf(g))}'])
E_ = [(0, 1), (1, 2), (2, 0), (2, 3)]
rows('sd-m-graphe', ['| %d | %s |' % (i, ' | '.join('1' if (i, j) in E_ else '0' for j in range(4))) for i in range(4)]
     + ['Sortant | ' + ' | '.join(str(sum(x == i for x, _ in E_)) for i in range(4)), 'Entrant | ' + ' | '.join(str(sum(y == i for _, y in E_)) for i in range(4))])

fails = 0
with ThreadPoolExecutor(4) as pool:
    for name, got, want in pool.map(lambda j: j(), jobs):
        ok = got == want
        fails += not ok
        print(('OK   ' if ok else 'FAIL ') + name + ('' if ok else f'\n  got  {got!r}\n  want {want!r}'))
print(f'{len(jobs)} controles, {fails} echec(s)')
sys.exit(bool(fails))
