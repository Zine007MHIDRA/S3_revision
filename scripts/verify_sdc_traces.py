"""Independent Python re-computation of the SD en C trace questions (QCM/math)."""
ok = True
def check(name, got, want):
    global ok
    good = got == want
    ok &= good
    print(("OK   " if good else "FAIL ") + name, got, "" if good else f"(expected {want})")

# tree 8 ; 3[1,6] ; 10[-,14]
T = (8, (3, (1, None, None), (6, None, None)), (10, None, (14, None, None)))
def pre(t):  return [] if t is None else [t[0]] + pre(t[1]) + pre(t[2])
def ino(t):  return [] if t is None else ino(t[1]) + [t[0]] + ino(t[2])
def post(t): return [] if t is None else post(t[1]) + post(t[2]) + [t[0]]
def size(t): return 0 if t is None else 1 + size(t[1]) + size(t[2])
def h(t):    return -1 if t is None else 1 + max(h(t[1]), h(t[2]))
check("a01 prefixe", pre(T), [8, 3, 1, 6, 10, 14])
check("a02 infixe", ino(T), [1, 3, 6, 8, 10, 14])
check("a03 postfixe", post(T), [1, 6, 3, 14, 10, 8])
check("a04 taille", size(T), 6)
check("a05 hauteur", h(T), 2)
# array representation index of 14
def to_array(t, i=0, arr=None):
    arr = {} if arr is None else arr
    if t is not None:
        arr[i] = t[0]; to_array(t[1], 2*i+1, arr); to_array(t[2], 2*i+2, arr)
    return arr
A = to_array(T)
check("a06 index of 14", [i for i, v in A.items() if v == 14][0], 6)
check("a07 fils gauche de 5", 2*5+1, 11)
check("a08 pere de 9", (9-1)//2, 4)
check("a09 complet h=4", 2**5 - 1, 31)

# ABR insertion
def ins(t, v):
    if t is None: return (v, None, None)
    if v < t[0]: return (t[0], ins(t[1], v), t[2])
    if v > t[0]: return (t[0], t[1], ins(t[2], v))
    return t
def build(vals):
    t = None
    for v in vals: t = ins(t, v)
    return t
check("b02 hauteur 10,20,30,40", h(build([10, 20, 30, 40])), 3)
B = build([8, 3, 10, 1, 6, 14]); check("b03 ABR = sample", B, T)
B4 = ins(B, 4)
check("b03 4 is left child of 6", B4[1][2][1], (4, None, None))
# deletion of 3 with predecessor
def maxkey(t): return t[0] if t[2] is None else maxkey(t[2])
check("b04 predecessor of 3", maxkey(T[1][1]), 1)

# heaps
def sift_down(t, n, i):
    while 2*i+1 < n:
        j = 2*i+1
        if j+1 < n and t[j+1] > t[j]: j += 1
        if t[i] >= t[j]: break
        t[i], t[j] = t[j], t[i]; i = j
def sift_up(t, i):
    while i > 0 and t[(i-1)//2] < t[i]:
        p = (i-1)//2; t[i], t[p] = t[p], t[i]; i = p
def is_heap(t): return all(t[(i-1)//2] >= t[i] for i in range(1, len(t)))
check("h01 [9,7,8,3,5,6] heap", is_heap([9,7,8,3,5,6]), True)
for bad in ([9,3,8,5,4,7,6], [3,5,8,9,7,6], [5,9,8,7,6,3]):
    check(f"h01 {bad} not heap", is_heap(bad), False)
t = [4, 10, 3, 5, 1]
for i in range(len(t)//2 - 1, -1, -1): sift_down(t, len(t), i)
check("h02 build heap", t, [10, 5, 3, 4, 1])
t = [9, 7, 8, 3, 5, 6, 12]; sift_up(t, 6); check("h03 insert 12", t, [12, 7, 9, 3, 5, 6, 8])
t = [10, 5, 3, 4, 1]; t[0], t[-1] = t[-1], t[0]; m = t.pop(); sift_down(t, len(t), 0)
check("h04 extract max", (m, t), (10, [5, 4, 3, 1]))

# postfix
def postfix(expr):
    st = []
    for c in expr.split():
        if c.isdigit(): st.append(int(c))
        else:
            b, a = st.pop(), st.pop()
            st.append({'+': a+b, '-': a-b, '*': a*b}[c])
    return st[0]
check("p07 postfix", postfix("3 4 + 2 *"), 14)
check("p08 postfix", postfix("5 1 2 + 4 * + 3 -"), 14)

# pile traces
st = []
for op in ("e1", "e2", "e3", "d"):
    if op[0] == "e": st.append(int(op[1]))
    else: st.pop()
check("p01 sommet", st[-1], 2)
st = []
for op in ("e1", "e2", "d", "e3", "d", "d"):
    if op[0] == "e": st.append(int(op[1]))
    else: st.pop()
check("p02 size", len(st), 0)
# circulaire
check("f03 capacity MAX=8", 8 - 1, 7)
check("f04 queue", (4 + 1) % 5, 0)
# queue FIFO
from collections import deque
q = deque(); [q.append(x) for x in "ABC"]; q.popleft(); check("f01 tete", q[0], "B")
print("ALL TRACES OK" if ok else "SOME FAILED")
