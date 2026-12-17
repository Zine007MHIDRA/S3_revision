"""Run the JavaScript questions in Node and compare with the answers stored on the site.

    npx vite-node scripts/dump_code.ts > scripts/.code_dump.json
    python scripts/verify_js.py            # all
    python scripts/verify_js.py w2-j01     # one

Covers: code questions with language 'js' (blanks filled with the first accepted
answer + a test harness), trace questions (math / qcm ids in TR) and multi-answer
questions (ids in MULTI). DOM, HTML and CSS questions cannot run in Node.
"""
import json, os, re, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))

# ---- code questions: id -> (code appended after the filled snippet, expected stdout) ----
CODE = {
    "w2-f06": ("console.log(JSON.stringify([2000, 1900, 2024, 2026].map(bissextile)));", "[true,false,true,false]\n"),
    "w2-f07": ("const c = compteur(); c(); c(); console.log(c());", "3\n"),
    "w2-f08": ("console.log(bonjour());", "Bonjour étudiant\n"),
    "w2-f09": ("console.log(fac(5), fac(0));", "120 1\n"),
    "w2-t08": ("", "[[1,4,9,16],[2,4],10]\n"),
    "w2-t09": ("", "1,9,10\n"),
    "w2-o01": ("", "15\n"),
}

COMPTEUR = "function compteur() { let n = 0; return function () { n++; return n; }; }\n"
ETU = ('class Etudiant { constructor(nom, note) { this.nom = nom; this.note = note; } '
       'estAdmis() { return this.note >= 10; } }\n')

# ---- trace questions: id -> JS program printing the value the site calls correct ----
TR = {
    "w2-j01": 'console.log(typeof null)',
    "w2-j02": 'console.log(typeof NaN)',
    "w2-j03": 'console.log("5" + 3)',
    "w2-j04": 'console.log("5" - 3)',
    "w2-j05": 'console.log(1 + 2 + "3")',
    "w2-j06": 'console.log("1" + 2 + 3)',
    "w2-j07": 'console.log(0.1 + 0.2 === 0.3)',
    "w2-j09": 'console.log(parseInt("42px"))',
    "w2-j10": 'console.log(Number("42px"))',
    "w2-j11": 'let a = "5"; let b = "3"; console.log(a + b)',
    "w2-v01": 'console.log(y); var y = 5;',
    "w2-v02": 'try { console.log(eval("x; let x = 5;")); } catch (e) { console.log(e.name); }',
    "w2-v03": 'if (true) { var a = 1; let b = 2; } console.log(typeof a, typeof b);',
    "w2-v05": 'try { eval("let a = 1; let a = 2;"); } catch (e) { console.log(e.name); }',
    "w2-f01": 'function f(a, b = 2) { return a + b; } console.log(f(1, null))',
    "w2-f02": COMPTEUR + 'const c = compteur(); c(); c(); console.log(c());',
    "w2-f03": COMPTEUR + 'const c1 = compteur(), c2 = compteur(); c1(); c1(); console.log(c2());',
    "w2-f04": 'console.log("A"); setTimeout(() => console.log("B"), 0); console.log("C");',
    "w2-f05": 'console.log(typeof function () {})',
    "w2-t01": 'console.log([1,2,3,4].filter(x => x % 2 === 0).map(x => x * x).reduce((a, b) => a + b, 0))',
    "w2-t02": 'console.log([1, 2, 3].reduce((acc, x) => acc + x))',
    "w2-t03": 'console.log([1, 2, 3].forEach(x => x * 2))',
    "w2-t04": 'console.log(JSON.stringify([10, 9, 1].sort()))',
    "w2-t05": 'const t = [1,2,3,4]; const r = t.splice(1, 2); console.log("r = " + JSON.stringify(r) + " et t = " + JSON.stringify(t))',
    "w2-t06": 'console.log([1, 2, 3].push(4))',
    "w2-t07": 'const t = [1, 2, 3]; t.slice(1); console.log(t.length)',
    "w2-o02": ETU + 'try { Etudiant("Sara"); } catch (e) { console.log(e.name); }',
    "w2-o03": ETU + 'console.log(new Etudiant("Ali", 8).estAdmis())',
    "w2-o04": 'console.log("Bonjour".indexOf("jour"))',
    "w2-o05": 'console.log(Math.round(2.5) + Math.round(-2.5))',
    "w2-o06": 'console.log(new Date(2026, 11, 25).getMonth())',
    "w2-o07": 'console.log(new Date(2026, 11, 25).getDay())',
}

# ---- multi-answer / "which one" questions: id -> JS printing JSON array of correct choice indices ----
MULTI = {
    "w2-j08": 'console.log(JSON.stringify([("5" == 5), ("5" === 5), (null == undefined), (null === undefined), (NaN == NaN)].map((v, i) => v ? i : -1).filter(i => i >= 0)))',
    "w2-j12": 'console.log(JSON.stringify([0, "0", [], "", null, NaN].map((v, i) => v ? -1 : i).filter(i => i >= 0)))',
    "w2-v04": ('const o = { x: 1 }; const tests = [() => { o.x = 2; }, () => { eval("o = {}"); }, () => console.log === 0, () => { o.y = 3; }];'
               'console.log(JSON.stringify(tests.map((f, i) => { try { f(); return -1; } catch (e) { return i; } }).filter(i => i >= 0)))'),
}
# v04 needs `o` to be const so that reassigning throws: use a dedicated runner
MULTI["w2-v04"] = ('const o = { x: 1 };'
                   'const tests = [() => { o.x = 2; }, () => { o = {}; }, () => { void o.x; }, () => { o.y = 3; }];'
                   'console.log(JSON.stringify(tests.map((f, i) => { try { f(); return -1; } catch (e) { return i; } }).filter(i => i >= 0)))')


def fill(code, blanks):
    parts = code.split("___")
    assert len(parts) - 1 == len(blanks), "blank count mismatch"
    out = parts[0]
    for i, b in enumerate(blanks):
        out += b[0] + parts[i + 1]
    return out


def node(src):
    d = tempfile.mkdtemp()
    f = os.path.join(d, "t.js")
    open(f, "w", encoding="utf-8").write(src)
    r = subprocess.run(["node", f], capture_output=True, text=True, timeout=15, encoding="utf-8")
    return r.returncode, r.stdout, r.stderr


def norm(s):
    return re.sub(r"[\s`\"']", "", s)


def stored_text(q):
    return q["answer"] if q["type"] == "math" else q["choices"][q["answer"][0]]


def check_code(q):
    tail, expect = CODE[q["id"]]
    src = fill(q["code"], q["blanks"]) + "\n" + tail + "\n"
    rc, out, err = node(src)
    if rc != 0:
        return False, "node error: " + err[:300]
    return out == expect, f"printed {out!r}, expected {expect!r}"


def check_trace(q):
    src = TR[q["id"]]
    # eval-based snippets run inside try/catch above; everything else is a plain program
    rc, out, err = node(src)
    if rc != 0:
        return False, "node error: " + err[:300]
    got, want = norm(out), norm(stored_text(q))
    ok = got == want or (got != "" and want.startswith(got))   # allow 'TypeError : explanation' style choices
    return ok, f"printed {out!r}, site answer {stored_text(q)!r}"


def check_multi(q):
    rc, out, err = node(MULTI[q["id"]])
    if rc != 0:
        return False, "node error: " + err[:300]
    got = json.loads(out.strip())
    return got == sorted(q["answer"]), f"correct indices computed {got}, site says {sorted(q['answer'])}"


def main():
    data = json.load(open(os.path.join(HERE, ".code_dump.json"), encoding="utf-8"))
    only = set(sys.argv[1:])
    bad = n = 0
    for q in data:
        if only and q["id"] not in only:
            continue
        if q.get("language") == "js" and q["id"] in CODE:
            ok, msg = check_code(q)
        elif q["id"] in TR:
            ok, msg = check_trace(q)
        elif q["id"] in MULTI:
            ok, msg = check_multi(q)
        elif q.get("language") == "js":
            ok, msg = False, "no harness"
        else:
            continue
        n += 1
        print(("OK   " if ok else "FAIL ") + q["id"] + ("" if ok else "  -> " + msg))
        bad += 0 if ok else 1
    print(f"{n - bad}/{n} JavaScript questions verified in Node")
    sys.exit(1 if bad else 0)


main()
