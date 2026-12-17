"""Compile and run the C code blocks printed on the SD en C cheat sheet.  Run: python scripts/verify_sheet_c.py"""
import os, re, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, "..", "src", "content", "sdc", "cheatsheet.ts"), encoding="utf-8").read()
src = src.replace("\\`", "`").replace("\\\\", "\\")
blocks = re.findall(r"```\n(.*?)```", src, re.S)
assert len(blocks) == 2, len(blocks)
list_code, tree_code = blocks
prog = f'''#include <stdio.h>
#include <stdlib.h>
typedef int Element;
{list_code}
{tree_code}
static Noeud *mk(Element v, Noeud *g, Noeud *d) {{ Noeud *n = malloc(sizeof(Noeud)); n->valeur = v; n->fg = g; n->fd = d; return n; }}
int main(void) {{
    Liste l = NULL; l = ins_tete(l, 1); l = ins_tete(l, 2); l = ins_tete(l, 3);
    for (Cellule *p = l; p; p = p->suivant) printf("%d ", p->valeur);
    l = sup_tete(l); printf("| %d |", l->valeur);
    Noeud *a = mk(8, mk(3, mk(1, NULL, NULL), mk(6, NULL, NULL)), mk(10, NULL, mk(14, NULL, NULL)));
    printf(" %d %d %d\\n", taille(a), hauteur(a), hauteur(NULL));
    return 0;
}}
'''
# the sheet prints the two typedef lines on one line: split-safe because they are complete statements
d = tempfile.mkdtemp(); c = os.path.join(d, "t.c"); exe = os.path.join(d, "t.exe")
open(c, "w", encoding="utf-8").write(prog)
r = subprocess.run(["gcc", "-std=c99", "-Wall", "-o", exe, c], capture_output=True, text=True)
if r.returncode: print("COMPILE ERROR\n" + r.stderr); sys.exit(1)
out = subprocess.run([exe], capture_output=True, text=True).stdout
want = "3 2 1 | 2 | 6 2 -1\n"
print("OK  " if out == want else "FAIL", repr(out)); sys.exit(0 if out == want else 1)
