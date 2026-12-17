"""Compile and run every C code-completion question.

For each question the blanks are filled with the FIRST accepted answer, a small
test harness is attached, the result is compiled with gcc and the program output
is compared with the expected text.

    npx vite-node scripts/dump_code.ts > scripts/.code_dump.json
    python scripts/verify_c.py            # all C questions
    python scripts/verify_c.py sdc-l01    # one question
"""
import json, subprocess, sys, tempfile, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
INC = "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n"

LIST_PRE = """typedef int Element;
typedef struct Cellule { Element valeur; struct Cellule *suivant; } Cellule;
typedef Cellule *Liste;
static Liste ins(Liste l, Element e) { Cellule *c = malloc(sizeof(Cellule)); c->valeur = e; c->suivant = l; return c; }
static void show(Liste l) { for (; l; l = l->suivant) printf("%d ", l->valeur); printf("\\n"); }
"""
PILE_PRE = """#define MAX_PILE 8
typedef int Element;
typedef struct { Element elements[MAX_PILE]; int sommet; } Pile;
"""
FILE_PRE = """#define MAX_FILE 5
typedef int Element;
typedef struct { Element tab[MAX_FILE]; int tete; int queue; } File;
"""
TREE_PRE = """typedef int Element;
typedef struct arbre { Element valeur; struct arbre *fg, *fd; } Noeud;
typedef Noeud *Arbre_Binaire;
static Noeud *mk(Element v, Noeud *g, Noeud *d) { Noeud *n = malloc(sizeof(Noeud)); n->valeur = v; n->fg = g; n->fd = d; return n; }
/* 8 ; 3[1, 6] ; 10[-, 14] */
static Noeud *sample(void) { return mk(8, mk(3, mk(1, NULL, NULL), mk(6, NULL, NULL)), mk(10, NULL, mk(14, NULL, NULL))); }
"""
# questions that define the Element/Noeud types themselves need a prelude without them
TREE_FUNCS = """static Noeud *mk(Element v, Noeud *g, Noeud *d) { Noeud *n = malloc(sizeof(Noeud)); n->valeur = v; n->fg = g; n->fd = d; return n; }
static Noeud *sample(void) { return mk(8, mk(3, mk(1, NULL, NULL), mk(6, NULL, NULL)), mk(10, NULL, mk(14, NULL, NULL))); }
"""
DESC = """void descendre(int t[], int n, int i) {
    while (2 * i + 1 < n) {
        int j = 2 * i + 1;
        if (j + 1 < n && t[j + 1] > t[j]) j++;
        if (t[i] >= t[j]) break;
        int tmp = t[i]; t[i] = t[j]; t[j] = tmp;
        i = j;
    }
}
"""

# id -> (prelude placed before the snippet, code placed after, expected stdout)
H = {
    "sdc-t03": ("", 'int main(void){ printf("ok\\n"); return 0; }', "ok\n"),
    "sdc-s04": ("int main(void){\n", 'printf("%d\\n", n != NULL); return 0; }', "1\n"),
    "sdc-l01": ("", 'int main(void){ Liste l = NULL; l = inserer_tete(l, 1); l = inserer_tete(l, 2); '
                    'for (Cellule *p = l; p; p = p->suivant) printf("%d ", p->valeur); printf("\\n"); return 0; }', "2 1 \n"),
    "sdc-l02": (LIST_PRE, 'int main(void){ Liste l = ins(ins(ins(NULL,1),2),3); l = supprimer_tete(l); show(l); '
                          'l = supprimer_tete(supprimer_tete(l)); printf("%d\\n", l == NULL); return 0; }', "2 1 \n1\n"),
    "sdc-l03": (LIST_PRE, 'int main(void){ Liste l = ins(ins(ins(NULL,1),2),3); '
                          'printf("%d %d\\n", appartient(l,2), appartient(l,9)); return 0; }', "1 0\n"),
    "sdc-l04": (LIST_PRE, 'int main(void){ Liste l = ins(ins(ins(NULL,1),2),3); '
                          'printf("%d %d\\n", longueur(l), longueur(NULL)); return 0; }', "3 0\n"),
    "sdc-l05": (LIST_PRE, 'int main(void){ Liste l = NULL; l = inserer_fin(l,1); l = inserer_fin(l,2); l = inserer_fin(l,3); show(l); return 0; }', "1 2 3 \n"),
    "sdc-l06": (LIST_PRE, 'int main(void){ Liste l = ins(ins(ins(NULL,3),2),1); show(l); l = inverser(l); show(l); return 0; }', "1 2 3 \n3 2 1 \n"),
    "sdc-l12": ("", 'int main(void){ DCell a = {1,NULL,NULL}, b = {3,NULL,NULL}, n = {2,NULL,NULL}; '
                    'a.suivant = &b; b.precedent = &a; inserer_apres(&a, &n); '
                    'for (DCell *p = &a; p; p = p->suivant) printf("%d ", p->val); printf("| %d %d\\n", b.precedent->val, n.precedent->val); return 0; }',
                "1 2 3 | 2 1\n"),
    "sdc-p03": ("", 'int main(void){ Pile p; p.sommet = -1; for (int i = 0; i < 9; i++) p = empiler(p, i); '
                    'printf("%d %d\\n", p.sommet, p.elements[7]); return 0; }', "pile pleine\n7 7\n"),
    "sdc-p04": (PILE_PRE, 'int main(void){ Pile p; p.sommet = -1; int a = est_vide(p); p.elements[0] = 5; p.sommet = 0; '
                          'printf("%d %d %d\\n", a, est_vide(p), sommet(p)); return 0; }', "1 0 5\n"),
    "sdc-p05": ("", 'int main(void){ printf("%d %d %d %d\\n", parenthesage("(2+6) / (9-3)"), parenthesage("((3+6) / (5+9)"), '
                    'parenthesage(")("), parenthesage("")); return 0; }', "1 0 0 1\n"),
    "sdc-p06": ("", 'int main(void){ printf("%d %d %d\\n", evaluer("34+2*"), evaluer("52-"), evaluer("512+4*+3-")); return 0; }', "14 3 14\n"),
    "sdc-f05": ("", 'int main(void){ File f; f.tete = 0; f.queue = 0; for (int i = 1; i <= 5; i++) f = enfiler(f, i); '
                    'printf("%d %d %d %d\\n", f.queue, f.tab[1], f.tab[4], f.tete); return 0; }', "file pleine\n4 1 4 0\n"),
    "sdc-f06": (FILE_PRE, 'int main(void){ File f; f.tete = 0; f.queue = 2; f = defiler(f); printf("%d ", f.tete); f = defiler(f); '
                          'printf("%d ", f.tete); f = defiler(f); printf("%d ", f.tete); f.tete = 4; f.queue = 1; f = defiler(f); printf("%d\\n", f.tete); return 0; }',
                "1 2 2 0\n"),
    "sdc-f07": (FILE_PRE, 'int main(void){ File f = {{10,20,30,40,50}, 4, 2}; File g = {{10,20,30,40,50}, 1, 3}; '
                          'printf("%d %d\\n", tete(f), tete(g)); return 0; }', "10 30\n"),
    "sdc-a10": (TREE_FUNCS.replace("static Noeud *mk", "static Noeud *mk"), "", None),  # special-cased below
    "sdc-a11": (TREE_PRE, 'int main(void){ printf("%d %d %d\\n", hauteur(sample()), hauteur(NULL), hauteur(mk(5,NULL,NULL))); return 0; }', "2 -1 0\n"),
    "sdc-a12": (TREE_PRE, 'int main(void){ Noeud *s = sample(); printf("%d %d %d\\n", feuille(s), feuille(s->fg->fg), feuille(NULL)); return 0; }', "0 1 0\n"),
    "sdc-a13": (TREE_PRE, 'int main(void){ infixe(sample()); printf("\\n"); return 0; }', "1 3 6 8 10 14 \n"),
    "sdc-b06": (TREE_PRE, 'int main(void){ Noeud *s = sample(); printf("%d %d %d\\n", chercher_iterative(s, 6), chercher_iterative(s, 7), chercher_iterative(NULL, 1)); return 0; }', "1 0 0\n"),
    "sdc-b07": (TREE_PRE, 'static void inf(Arbre_Binaire a) { if (a) { inf(a->fg); printf("%d ", a->valeur); inf(a->fd); } }\n'
                          'int main(void){ Arbre_Binaire a = NULL; int v[] = {8,3,10,1,6,14,4,3}; for (int i = 0; i < 8; i++) a = inserer(a, v[i]); inf(a); printf("\\n"); return 0; }',
                "1 3 4 6 8 10 14 \n"),
    "sdc-h05": ("", 'int main(void){ int t[] = {9,7,8,3,5,6,12}; remonter(t, 6); for (int i = 0; i < 7; i++) printf("%d ", t[i]); printf("\\n"); return 0; }', "12 7 9 3 5 6 8 \n"),
    "sdc-h06": ("", 'int main(void){ int t[] = {1,5,3,4}; descendre(t, 4, 0); for (int i = 0; i < 4; i++) printf("%d ", t[i]); printf("\\n"); return 0; }', "5 4 3 1 \n"),
    "sdc-h07": (DESC, 'int main(void){ int t[] = {4,10,3,5,1}; tri_par_tas(t, 5); for (int i = 0; i < 5; i++) printf("%d ", t[i]); printf("\\n"); return 0; }', "1 3 4 5 10 \n"),
}

# ---- Prog C (S1) code questions ----
MAIN_OPEN = "int main(void){\n"
H.update({
    "pc-b12": (MAIN_OPEN, "return 0; }", "La moyenne est 3.50\n"),
    "pc-c10": ("", 'int main(void){ printf("%d %d\\n", somme_pairs(10), somme_pairs(1)); return 0; }', "20 0\n"),
    "pc-f02": ("", 'int main(void){ int x = 1, y = 2; echanger(&x, &y); printf("%d %d\\n", x, y); return 0; }', "2 1\n"),
    "pc-f03": ("", 'int main(void){ printf("%d %d %d\\n", factorielle(5), factorielle(1), factorielle(0)); return 0; }', "120 1 1\n"),
    "pc-f08": ("", 'int main(void){ printf("%.2f\\n", aire_cercle(2.0)); return 0; }', "12.56\n"),
    "pc-f09": ("", 'int main(void){ printf("%d %d\\n", pgcd(12, 18), pgcd(7, 0)); return 0; }', "6 7\n"),
    "pc-t04": ("", 'int main(void){ int a[] = {10,12,14}, b[] = {1,2}; printf("%.2f %.2f\\n", calcul_moyenne(a,3), calcul_moyenne(b,2)); return 0; }', "12.00 1.50\n"),
    "pc-t05": ("", 'int main(void){ int a[] = {3,9,2,7}; printf("%d\\n", max_tab(a, 4)); return 0; }', "9\n"),
    "pc-t06": ("", 'int main(void){ int a[] = {1,2,3,4,5}, b[] = {1,2,3,4}; miroir(a,5); miroir(b,4); '
                   'for (int i=0;i<5;i++) printf("%d ", a[i]); for (int i=0;i<4;i++) printf("%d ", b[i]); printf("\\n"); return 0; }', "5 4 3 2 1 4 3 2 1 \n"),
    "pc-t07": ("", 'int main(void){ int a[] = {1,2,1,3,1}; int n = remplacer(a, 5, 1, 9); printf("%d |", n); '
                   'for (int i=0;i<5;i++) printf(" %d", a[i]); printf("\\n"); return 0; }', "3 | 9 2 9 3 9\n"),
    "pc-t08": ("", 'int main(void){ int a[] = {1,2,3,4}; rotationDroite(a, 4); for (int i=0;i<4;i++) printf("%d ", a[i]); printf("\\n"); return 0; }', "4 1 2 3 \n"),
    "pc-p05": ("int main(void){ int N = 4;\n", 'printf("%d\\n", tab != NULL); free(tab); return 0; }', "1\n"),
    "pc-p07": ("", "", "6.0\n"),   # special-cased in run()
    "pc-p08": ("double carre(double x) { return x * x; }\n",
               'int main(void){ double t[] = {1,2,3}; double *r = mapcar(carre, t, 3); printf("%.0f %.0f %.0f\\n", r[0], r[1], r[2]); free(r); return 0; }', "1 4 9\n"),
    "pc-p09": ("", 'int main(void){ int t[] = {5,3,8,1,9}; int m; min_tab(t, 5, &m); printf("%d\\n", m); return 0; }', "1\n"),
    "pc-s03": ("", "", "Sara a 20 ans\n"),  # special-cased in run()
})

# ---- Trace questions: (complete C body, expected output). Cross-checked against the stored answer. ----
def prog(body): return "int main(void){ " + body + " return 0; }"
TR = {
    "pc-b01": prog('int a=2,b=3; int c=a++*b; c=a*b; a=a+1; printf("%d",c);'),
    "pc-b02": prog('int a=2,b=3; int c=++a*b; a=a+1; c=a*b; printf("%d",c);'),
    "pc-b03": prog('int a=7,b=2; double c=a/b; printf("%g",c);'),
    "pc-b04": prog('double d=7/2*2.0; printf("%g",d);'),
    "pc-b05": prog('printf("%d", 7%3 + 10/4);'),
    "pc-b06": prog("char c='A'; c=c+2; printf(\"%c\",c);"),
    "pc-b10": prog('printf("%5.2f|", 3.14159);'),
    "pc-b11": prog("printf(\"%d %c\", 'A', 66);"),
    "pc-c02": prog('int n=2; switch(n){case 1: printf("A"); case 2: printf("B"); case 3: printf("C"); break; default: printf("D");}'),
    "pc-c04": prog('int s=0; for(int i=0;i<5;i++) s+=i; printf("%d",s);'),
    "pc-c05": prog('int i=0; while(i<5){ i+=2; } printf("%d",i);'),
    "pc-c06": prog('int i=10; do { i++; } while(i<5); printf("%d",i);'),
    "pc-c07": prog('int count=0; for(int i=0;i<3;i++) for(int j=0;j<4;j++) count++; printf("%d",count);'),
    "pc-c08": prog('int s=0; for(int i=1;i<=6;i++){ if(i%2==0) continue; if(i==5) break; s+=i; } printf("%d",s);'),
    "pc-c09": prog('int x=(5>3)?10:20; printf("%d",x);'),
    "pc-f01": "void inc(int x){ x++; }\nint main(void){ int a=5; inc(a); printf(\"%d\",a); return 0; }",
    "pc-f04": "int fib(int n){ if(n<2) return n; return fib(n-1)+fib(n-2); }\nint main(void){ printf(\"%d\",fib(6)); return 0; }",
    "pc-f05": "int x = 10;\nint main(void){ int x = 5; { int x = 1; (void)x; } printf(\"%d\", x); return 0; }",
    "pc-f06": "int cpt(void){ static int n = 0; n++; return n; }\nint main(void){ cpt(); cpt(); printf(\"%d\", cpt()); return 0; }",
    "pc-t01": prog('int t[5] = {1,2,3}; printf("%d", t[4]);'),
    "pc-t02": prog('int t[5]; printf("%d", (int)(sizeof(t)/sizeof(t[0])));'),
    "pc-t10": prog('char s[] = "abc"; printf("%d", (int)sizeof(s));'),
    "pc-p01": prog('int a=5; int *p=&a; *p=*p+2; printf("%d",a);'),
    "pc-p02": prog('int t[]={10,20,30,40}; int *p=t; printf("%d", *(p+2));'),
    "pc-p03": prog('int t[]={1,2,3}; int *p=t; int x=*p++; printf("%d", x + *p);'),
    "pc-s02": "enum { A, B = 5, C };\nint main(void){ printf(\"%d\", C); return 0; }",
}


def fill(code, blanks):
    parts = code.split("___")
    assert len(parts) - 1 == len(blanks), "blank count mismatch"
    out = parts[0]
    for i, b in enumerate(blanks):
        out += b[0] + parts[i + 1]
    return out


def run(q):
    qid = q["id"]
    if qid not in H:
        return False, "no harness defined"
    pre, post, expect = H[qid]
    body = fill(q["code"], q["blanks"])
    if qid == "pc-p07":   # function definitions, then statements that must live in main
        head, tail = body.split("double (*tab[2])")
        src = INC + head + "int main(void){ double (*tab[2])" + tail + "\n return 0; }"
    elif qid == "pc-s03":
        head, tail = body.split("Etudiant e")
        src = INC + head + "int main(void){ Etudiant e" + tail + "\n return 0; }"
    elif qid == "sdc-a10":  # snippet defines the tree types itself
        post = 'int main(void){ printf("%d %d\\n", taille(sample()), taille(NULL)); return 0; }'
        expect = "6 0\n"
        src = INC + body.split("int taille")[0] + TREE_FUNCS + "int taille" + body.split("int taille")[1] + "\n" + post
    else:
        src = INC + pre + body + "\n" + post
    return compile_run(src, expect)


def compile_run(src, expect):
    d = tempfile.mkdtemp()
    c, exe = os.path.join(d, "t.c"), os.path.join(d, "t.exe")
    open(c, "w", encoding="utf-8").write(src)
    r = subprocess.run(["gcc", "-std=c99", "-Wall", "-Wno-unused-function", "-o", exe, c], capture_output=True, text=True)
    if r.returncode != 0:
        return False, "COMPILE ERROR:\n" + r.stderr[:800]
    r = subprocess.run([exe], capture_output=True, text=True, timeout=10)
    if r.stdout != expect:
        return False, f"output {r.stdout!r} != expected {expect!r}"
    return True, "ok"


def stored_answer(q):
    """The answer the site considers correct, as the text the C program should print."""
    if q["type"] == "math":
        return q["answer"]
    return q["choices"][q["answer"][0]].replace("`", "")


def run_trace(q):
    d = tempfile.mkdtemp()
    c, exe = os.path.join(d, "t.c"), os.path.join(d, "t.exe")
    open(c, "w", encoding="utf-8").write(INC + TR[q["id"]] + "\n")
    r = subprocess.run(["gcc", "-std=c99", "-o", exe, c], capture_output=True, text=True)
    if r.returncode != 0:
        return False, "COMPILE ERROR:\n" + r.stderr[:600]
    out = subprocess.run([exe], capture_output=True, text=True, timeout=10).stdout
    want = stored_answer(q)
    return (out == want, f"program printed {out!r}, site answer is {want!r}")


def main():
    data = json.load(open(os.path.join(HERE, ".code_dump.json"), encoding="utf-8"))
    only = set(sys.argv[1:])
    bad = n = 0
    for q in data:
        if only and q["id"] not in only:
            continue
        if q.get("language") == "c":
            ok, msg = run(q)
        elif q["id"] in TR:
            ok, msg = run_trace(q)
        else:
            continue
        n += 1
        print(("OK   " if ok else "FAIL ") + q["id"] + ("" if ok else "  -> " + msg))
        bad += 0 if ok else 1
    print(f"{n - bad}/{n} C questions (code and trace) verified by compiling and running them")
    sys.exit(1 if bad else 0)


main()
