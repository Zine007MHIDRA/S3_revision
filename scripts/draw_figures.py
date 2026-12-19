"""Draw the original diagrams used by the mock exam papers (src/content/*/img/ex/*.svg).

    python scripts/draw_figures.py

Pure string building, no dependency. Every figure is original work for this repository.
"""
import os
from html import escape

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'content')
INK = '#1b2230'
FILL = '#f6f8fc'


class Svg:
    def __init__(self, w, h):
        self.w, self.h, self.o = w, h, []

    def raw(self, s):
        self.o.append(s)

    def line(self, pts, dash=False, w=1.5, color=INK):
        p = ' '.join(f'{x:g},{y:g}' for x, y in pts)
        d = ' stroke-dasharray="6 4"' if dash else ''
        self.raw(f'<polyline points="{p}" fill="none" stroke="{color}" stroke-width="{w}"{d}/>')

    def rect(self, x, y, w, h, fill=FILL, r=0, dash=False, sw=1.5):
        d = ' stroke-dasharray="7 5"' if dash else ''
        self.raw(f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="{r}" fill="{fill}" stroke="{INK}" stroke-width="{sw}"{d}/>')

    def poly(self, pts, fill=INK):
        p = ' '.join(f'{x:g},{y:g}' for x, y in pts)
        self.raw(f'<polygon points="{p}" fill="{fill}" stroke="{INK}" stroke-width="1.5"/>')

    def text(self, x, y, s, size=14, anchor='start', bold=False, italic=False, halo=False):
        a = f' font-weight="700"' if bold else ''
        a += ' font-style="italic"' if italic else ''
        if halo:
            a += ' stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round"'
        self.raw(f'<text x="{x:g}" y="{y:g}" font-size="{size}" text-anchor="{anchor}" fill="{INK}"{a}>{escape(s)}</text>')

    def lines(self, x, y, s, size=14, lh=17, **k):
        """Multi-line text centred vertically on y."""
        parts = s.split('\n')
        y0 = y - (len(parts) - 1) * lh / 2 + size * 0.36
        for i, p in enumerate(parts):
            self.text(x, y0 + i * lh, p, size, 'middle', **k)

    def head(self, a, b, open_=False, size=10):
        """Arrow head at b coming from a."""
        ux, uy = unit(a, b)
        bx, by = b
        l = (bx - ux * size - uy * size * .5, by - uy * size + ux * size * .5)
        r = (bx - ux * size + uy * size * .5, by - uy * size - ux * size * .5)
        if open_:
            self.line([l, b, r])
        else:
            self.poly([l, b, r])

    def arrow(self, pts, open_=True, dash=False):
        self.line(pts, dash)
        self.head(pts[-2], pts[-1], open_)

    def save(self, mod, name):
        d = os.path.join(ROOT, mod, 'img', 'ex')
        os.makedirs(d, exist_ok=True)
        body = '\n'.join(self.o)
        with open(os.path.join(d, name + '.svg'), 'w', encoding='utf-8', newline='\n') as f:
            f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" width="{self.w}" height="{self.h}" '
                    f'font-family="Segoe UI, Roboto, Helvetica, Arial, sans-serif">\n'
                    f'<rect width="{self.w}" height="{self.h}" fill="#fff"/>\n{body}\n</svg>\n')


def unit(a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    n = (dx * dx + dy * dy) ** .5 or 1
    return dx / n, dy / n


# ---------------------------------------------------------------- class diagrams
class Classes(Svg):
    def __init__(self, w, h):
        super().__init__(w, h)
        self.b = {}

    def box(self, key, x, y, w, attrs=(), ops=(), stereo=None, name=None, abstract=False):
        head = 44 if stereo or abstract else 28
        ha = 18 * len(attrs) + 10 if attrs else 10
        ho = 18 * len(ops) + 10 if ops else 0
        h = head + ha + ho
        self.rect(x, y, w, h)
        self.line([(x, y + head), (x + w, y + head)])
        if ho:
            self.line([(x, y + head + ha), (x + w, y + head + ha)])
        tag = f'«{stereo}»' if stereo else '{abstract}' if abstract else None
        if tag:
            self.text(x + w / 2, y + 16, tag, 12, 'middle')
        self.text(x + w / 2, y + head - 9, name or key, 15, 'middle', bold=True, italic=abstract)
        for i, a in enumerate(attrs):
            self.text(x + 8, y + head + 19 + 18 * i, a, 13)
        for i, a in enumerate(ops):
            self.text(x + 8, y + head + ha + 19 + 18 * i, a, 13)
        self.b[key] = (x, y, w, h)

    def at(self, key, side, f=.5):
        x, y, w, h = self.b[key]
        return {'l': (x, y + h * f), 'r': (x + w, y + h * f), 't': (x + w * f, y), 'b': (x + w * f, y + h)}[side]

    def link(self, pts, m1='', m2='', name='', deco=None, name_at=None):
        """deco is drawn on the first point: comp, aggr or tri."""
        a, b = pts[0], pts[1]
        ux, uy = unit(a, b)
        if deco in ('comp', 'aggr'):
            s = 9
            tip = (a[0] + ux * 2 * s, a[1] + uy * 2 * s)
            mid = (a[0] + ux * s, a[1] + uy * s)
            self.line([tip] + pts[1:])
            self.poly([a, (mid[0] - uy * 6, mid[1] + ux * 6), tip, (mid[0] + uy * 6, mid[1] - ux * 6)],
                      INK if deco == 'comp' else '#fff')
        elif deco == 'tri':
            c = (a[0] + ux * 14, a[1] + uy * 14)
            self.line([c] + pts[1:])
            self.poly([a, (c[0] - uy * 9, c[1] + ux * 9), (c[0] + uy * 9, c[1] - ux * 9)], '#fff')
        else:
            self.line(pts)
        self.mult(pts[0], pts[1], m1, 24 if deco else 6)
        self.mult(pts[-1], pts[-2], m2, 6)
        if name:
            x, y = name_at or ((pts[0][0] + pts[-1][0]) / 2, (pts[0][1] + pts[-1][1]) / 2 - 7)
            self.text(x, y, name, 13, 'middle', italic=True, halo=True)

    def mult(self, p, q, s, d):
        if not s:
            return
        ux, uy = unit(p, q)
        if abs(ux) > abs(uy):
            self.text(p[0] + ux * d, p[1] - 6, s, 13, 'start' if ux > 0 else 'end', halo=True)
        else:
            self.text(p[0] + 7, p[1] + (d + 10 if uy > 0 else -d), s, 13, halo=True)

    def note(self, x, y, w, s):
        parts = s.split('\n')
        h = 17 * len(parts) + 14
        self.raw(f'<path d="M{x} {y}h{w - 12}l12 12v{h - 12}h{-w}z" fill="#fff8dc" stroke="{INK}"/>')
        for i, p in enumerate(parts):
            self.text(x + 8, y + 20 + 17 * i, p, 12.5)
        return h


# ---------------------------------------------------------------- sequence diagrams
def sequence(mod, name, parts, events, w, gap0=70):
    """parts: [(key, label, x, actor?)]; events: see the loop below."""
    X = {k: x for k, _, x, _ in parts}
    created = {e[2] for e in events if e[0] == 'create'}
    step = 40
    # first pass: y of each event
    y, ys = 122, []
    for e in events:
        if e[0] == 'frame':
            y += 10
            ys.append(y)
            y += 48
        elif e[0] == 'else':
            ys.append(y - 8)
            y += 38
        elif e[0] == 'end':
            ys.append(y - 10)
            y += 14
        elif e[0] == 'self':
            ys.append(y)
            y += step + 14
        elif e[0] == 'create':
            y += 8
            ys.append(y)
            y += step + 10
        else:
            ys.append(y)
            y += step
    H = y + 30
    s = Svg(w, H)
    sysk = parts[1][0]

    # life lines
    cy = {e[2]: yy for e, yy in zip(events, ys) if e[0] == 'create'}
    for k, label, x, actor in parts:
        if actor:
            s.raw(f'<circle cx="{x}" cy="24" r="9" fill="#fff" stroke="{INK}" stroke-width="1.5"/>')
            s.line([(x, 33), (x, 56)])
            s.line([(x - 14, 41), (x + 14, 41)])
            s.line([(x - 12, 72), (x, 56), (x + 12, 72)])
            s.text(x, 90, label, 14, 'middle', bold=True)
            s.line([(x, 96), (x, H - 14)], dash=True, w=1)
        else:
            top = cy[k] - 17 if k in created else 52
            bw = max(96, len(label) * 8.4 + 16)
            s.line([(x, top + 34), (x, H - 14)], dash=True, w=1)
            s.rect(x - bw / 2, top, bw, 34)
            s.text(x, top + 22, label, 14, 'middle', bold=True)

    # activation bars: the system is active from its first message to the last one
    msgs = [(e, yy) for e, yy in zip(events, ys) if e[0] in ('msg', 'ret', 'self', 'create', 'async')]
    s.rect(X[sysk] - 5, msgs[0][1], 10, msgs[-1][1] - msgs[0][1] + 8, '#dbe4f5', sw=1.2)
    for i, (e, yy) in enumerate(msgs):
        if e[0] == 'msg' and e[2] != sysk and e[1] == sysk and e[2] != parts[0][0]:
            end = next((y2 for e2, y2 in msgs[i + 1:] if e2[0] == 'ret' and e2[1] == e[2]), yy + 20)
            s.rect(X[e[2]] - 5, yy, 10, end - yy, '#dbe4f5', sw=1.2)

    stack = []
    left, right = min(X.values()) - 60, w - 14
    for e, yy in zip(events, ys):
        if e[0] == 'frame':
            stack.append((yy, len(stack), e[1], e[2]))
            d = len(stack) - 1
            x = left + 14 * d
            s.raw(f'<path d="M{x} {yy}h46v14l-10 10h-36z" fill="#eef2fa" stroke="{INK}"/>')
            s.text(x + 18, yy + 16, e[1], 13, 'middle', bold=True)
            s.text(x + 58, yy + 17, e[2], 13, bold=True, halo=True)
        elif e[0] == 'else':
            d = len(stack) - 1
            x = left + 14 * d
            s.line([(x, yy), (right - 14 * d, yy)], dash=True)
            s.text(x + 10, yy + 18, e[1], 13, bold=True, halo=True)
        elif e[0] == 'end':
            y0, d, _, _ = stack.pop()
            x = left + 14 * d
            s.rect(x, y0, right - 14 * d - x, yy - y0, 'none')
        elif e[0] == 'self':
            x = X[e[1]] + 5
            s.arrow([(x, yy), (x + 34, yy), (x + 34, yy + 20), (x + 2, yy + 20)], open_=False)
            s.text(x + 42, yy + 14, e[2], 13, halo=True)
        else:
            a, b = X[e[1]], X[e[2]]
            sg = 1 if b > a else -1
            x1 = a + (5 * sg if e[1] != parts[0][0] else 0)
            if e[0] == 'create':
                bw = max(96, len(next(p[1] for p in parts if p[0] == e[2])) * 8.4 + 16)
                x2 = b - sg * bw / 2
            else:
                x2 = b - (5 * sg if e[2] != parts[0][0] else 0)
            s.arrow([(x1, yy), (x2, yy)], open_=e[0] in ('ret', 'create', 'async'), dash=e[0] in ('ret', 'create'))
            s.text((x1 + x2) / 2, yy - 7, e[3], 13, 'middle', halo=True)
    s.save(mod, name)


# ---------------------------------------------------------------- activity diagrams
class Activity(Svg):
    def lanes(self, names, widths, top=8):
        x = 8
        self.mid = {}
        for n, w in zip(names, widths):
            self.rect(x, top, w, self.h - top - 8, 'none')
            self.rect(x, top, w, 30, '#e6ecf8')
            self.text(x + w / 2, top + 20, n, 15, 'middle', bold=True)
            self.mid[n] = x + w / 2
            x += w

    def action(self, x, y, s, w=170):
        h = 24 + 17 * len(s.split('\n'))
        self.rect(x - w / 2, y - h / 2, w, h, FILL, 12)
        self.lines(x, y, s)

    def start(self, x, y):
        self.raw(f'<circle cx="{x}" cy="{y}" r="10" fill="{INK}"/>')

    def final(self, x, y):
        self.raw(f'<circle cx="{x}" cy="{y}" r="13" fill="#fff" stroke="{INK}" stroke-width="2"/><circle cx="{x}" cy="{y}" r="8" fill="{INK}"/>')

    def diamond(self, x, y):
        self.poly([(x, y - 16), (x + 20, y), (x, y + 16), (x - 20, y)], '#fff')

    def bar(self, x1, x2, y):
        self.raw(f'<rect x="{x1}" y="{y - 3}" width="{x2 - x1}" height="6" fill="{INK}"/>')

    def receive(self, x, y, s, w=130):
        h = 24 + 17 * len(s.split('\n'))
        l, r, t, b = x - w / 2, x + w / 2, y - h / 2, y + h / 2
        self.poly([(l, t), (r, t), (r, b), (l, b), (l + 16, y)], '#fdf1d8')
        self.lines(x + 7, y, s, 13)

    def timer(self, x, y, s):
        self.poly([(x - 14, y - 18), (x + 14, y - 18), (x - 14, y + 18), (x + 14, y + 18)], '#fdf1d8')
        self.text(x + 20, y + 5, s, 13, halo=True)

    def zig(self, pts):
        """Interrupting edge: a lightning bolt on the first segment."""
        a, b = pts[0], pts[1]
        ux, uy = unit(a, b)
        px, py = -uy, ux
        m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
        p1 = (m[0] + ux * 5 + px * 7, m[1] + uy * 5 + py * 7)
        p2 = (m[0] - ux * 5 - px * 7, m[1] - uy * 5 - py * 7)
        self.arrow([a, p1, p2] + pts[1:])

    def guard(self, x, y, s, anchor='start'):
        self.text(x, y, s, 13, anchor, halo=True)


# ================================================================ UML, paper 1
def uml1():
    c = Classes(760, 250)
    c.box('Technicien', 20, 20, 190, ['- matricule : String', '- code : String'], ['+ verifier(code) : boolean'])
    c.box('Equipement', 530, 20, 210, ['- numSerie : String {unique}', '- marque : String'])
    c.box('Intervention', 245, 130, 250, ['- date : Date', '- description : String', '- conclusion : TypeConclusion'])
    y = 60
    c.link([(210, y), (530, y)], '1..*', '*')
    c.line([(370, y), (370, 130)], dash=True)
    c.save('uml', 's1-seq-enonce')

    sequence('uml', 's1-seq', [
        ('A', 'Technicien', 80, True), ('S', ':Système', 330, False), ('T', ':Technicien', 530, False),
        ('E', ':Equipement', 690, False), ('I', ':Intervention', 860, False)], [
        ('msg', 'A', 'S', 'saisir(matricule, code)'),
        ('msg', 'S', 'T', 'verifier(code)'),
        ('ret', 'T', 'S', 'résultat'),
        ('frame', 'alt', '[identifiants incorrects]'),
        ('ret', 'S', 'A', 'erreur : contacter le responsable'),
        ('else', '[identifiants corrects]'),
        ('ret', 'S', 'A', 'demander le numéro de série'),
        ('msg', 'A', 'S', 'saisir(numSerie)'),
        ('msg', 'S', 'E', 'rechercher(numSerie)'),
        ('ret', 'E', 'S', 'résultat'),
        ('frame', 'alt', '[équipement introuvable]'),
        ('ret', 'S', 'A', 'déclaration impossible'),
        ('else', '[équipement trouvé]'),
        ('msg', 'A', 'S', 'saisir(description, conclusion)'),
        ('create', 'S', 'I', '«create» (date du jour, description, conclusion)'),
        ('ret', 'S', 'A', 'intervention enregistrée'),
        ('end',), ('end',)], 960)

    c = Classes(1120, 790)
    c.box('Club', 20, 20, 170, ['- nom : String', '- adresse : String'])
    c.box('Salle', 20, 210, 170, ['- numero : int', '- superficie : double'])
    c.box('Coach', 320, 20, 200, ['- nom : String', '- prenom : String', '- specialite : String'])
    c.box('Seance', 320, 210, 200, ['- date : Date', '- heureDebut : Time', '- duree : int', '- etat : EtatSeance'], abstract=True)
    c.box('SeanceCollective', 215, 440, 190, ['- capaciteMax : int'])
    c.box('SeanceIndividuelle', 435, 440, 190, ['- objectif : String'])
    c.box('Reservation', 640, 200, 210, ['- date : Date', '- statut : StatutReservation'], ['+ confirmer()', '+ annuler()'])
    c.box('Adherent', 930, 200, 175, ['- numero : int', '- nom : String', '- prenom : String', '- telephone : String'])
    c.box('Abonnement', 890, 420, 215, ['- numero : int', '- dateDebut : Date', '- dateFin : Date', '- /montantTotal : double'], ['+ calculerMontant() : double'])
    c.box('Option', 660, 440, 170, ['- libelle : String', '- prixMensuel : double'])
    c.box('Facture', 890, 660, 215, ['- numero : int', '- dateEmission : Date', '- fraisSupplementaires : double', '- montantFinal : double'])
    c.box('EtatSeance', 20, 620, 150, ['OUVERTE', 'COMPLETE', 'ANNULEE'], stereo='enumeration')
    c.box('StatutReservation', 200, 620, 170, ['EN_ATTENTE', 'CONFIRMEE', 'ANNULEE'], stereo='enumeration')
    c.note(600, 20, 250, 'Contrainte : seule une séance\nOUVERTE peut être réservée')
    c.line([(725, 68), (725, 200)], dash=True, w=1)
    c.note(600, 640, 250, 'Contrainte : un seul abonnement\nactif à la fois par adhérent')
    c.line([(850, 655), (930, 568)], dash=True, w=1)
    c.link([c.at('Club', 'b'), c.at('Salle', 't')], '1', '1..*', deco='comp')
    y = 260
    c.link([(190, y), (320, y)], '1', '0..*', 'se déroule dans', name_at=(255, y + 18))
    c.link([c.at('Coach', 'b'), c.at('Seance', 't')], '1', '0..*', 'anime', name_at=(390, 162))
    c.link([(520, y), (640, y)], '1', '0..*', 'concerne', name_at=(580, y + 18))
    c.link([(850, y), (930, y)], '0..*', '1', 'effectue', name_at=(890, y + 18))
    c.link([(1017, c.at('Adherent', 'b')[1]), (1017, 420)], '1', '0..*', 'souscrit', name_at=(975, 375))
    c.link([(890, 480), (830, 480)], '0..*', '0..*', 'inclut', name_at=(860, 500))
    c.link([(997, c.at('Abonnement', 'b')[1]), (997, 660)], '1', '1', 'génère', name_at=(955, 628))
    sx, sy = c.at('Seance', 'b')
    c.link([(sx, sy), (sx, 410), (310, 410), (310, 440)], deco='tri')
    c.line([(sx, 410), (530, 410), (530, 440)])
    c.save('uml', 's1-classes')

    a = Activity(1010, 960)
    a.lanes(['Réceptionniste', 'Technicien', 'Système'], [210, 290, 494])
    r, t = a.mid['Réceptionniste'], a.mid['Technicien']
    sx = 720
    a.start(r, 66)
    a.arrow([(r, 76), (r, 95)])
    a.action(r, 124, 'Enregistrer\nla demande')
    a.arrow([(r, 153), (r, 182)])
    a.action(r, 211, 'Attribuer\nà un technicien')
    a.arrow([(r + 85, 211), (t - 85, 211)])
    a.action(t, 211, 'Établir le diagnostic')
    a.arrow([(t, 232), (t, 262)])
    a.action(t, 282, 'Saisir les conclusions')
    a.arrow([(t, 303), (t, 334)])
    a.diamond(t, 350)
    a.arrow([(t, 366), (t, 500)])
    a.guard(t + 8, 392, '[pas de pièce à remplacer]')
    a.action(t, 520, 'Réparer')
    a.arrow([(t + 20, 350), (sx - 95, 350)])
    a.guard(t + 30, 343, '[pièce à remplacer]')
    a.action(sx, 350, 'Envoyer le devis au client', 190)
    # interruptible region
    a.rect(540, 388, 450, 152, 'none', 14, dash=True)
    a.text(552, 406, 'attente de la réponse', 12, italic=True, halo=True)
    a.bar(580, 950, 426)
    a.arrow([(sx, 371), (sx, 423)])
    for x in (610, 765, 900):
        a.arrow([(x, 429), (x, 461 if x < 900 else 466)])
    a.receive(610, 490, 'Accord\nreçu', 110)
    a.receive(765, 490, 'Refus\nreçu', 110)
    a.timer(900, 484, 'après\u00a048\u00a0h')
    # exits
    a.zig([(610, 519), (610, 570), (610, 610), (t + 85, 610)])
    a.action(t, 610, 'Remplacer la pièce')
    a.zig([(900, 502), (900, 590)])
    a.action(900, 611, 'Annuler le devis', 150)
    a.zig([(765, 519), (765, 590), (765, 684)])
    a.diamond(765, 700)
    a.arrow([(900, 632), (900, 700), (785, 700)])
    a.diamond(t, 700)
    a.arrow([(t, 631), (t, 684)])
    a.arrow([(t - 85, 520), (t - 115, 520), (t - 115, 700), (t - 20, 700)])
    a.arrow([(t + 20, 700), (745, 700)])
    a.arrow([(765, 716), (765, 749)])
    a.action(765, 770, 'Générer la facture')
    a.arrow([(765, 791), (765, 824)])
    a.action(765, 845, 'Clôturer le dossier')
    a.arrow([(765, 866), (765, 905)])
    a.final(765, 918)
    a.save('uml', 's1-activites')


# ================================================================ UML, paper 2
def uml2():
    c = Classes(760, 270)
    c.box('Etudiant', 20, 20, 190, ['- numero : String', '- motDePasse : String', '- bloque : boolean'], ['+ verifier(mdp) : boolean', '+ bloquer()'])
    c.box('Salle', 530, 20, 210, ['- code : String {unique}', '- capacite : int'], ['+ estLibre(creneau) : boolean'])
    c.box('Reservation', 250, 150, 240, ['- dateCreation : Date', '- creneau : Creneau', '- statut : Statut'])
    c.link([(210, 60), (530, 60)], '*', '*')
    c.line([(370, 60), (370, 150)], dash=True)
    c.save('uml', 's2-seq-enonce')

    sequence('uml', 's2-seq', [
        ('A', 'Étudiant', 80, True), ('S', ':Système', 330, False), ('T', ':Etudiant', 530, False),
        ('L', ':Salle', 680, False), ('R', ':Reservation', 860, False)], [
        ('frame', 'loop', '[mot de passe faux et essais < 3]'),
        ('msg', 'A', 'S', 'saisir(numero, motDePasse)'),
        ('msg', 'S', 'T', 'verifier(motDePasse)'),
        ('ret', 'T', 'S', 'résultat'),
        ('end',),
        ('frame', 'alt', '[3 échecs]'),
        ('msg', 'S', 'T', 'bloquer()'),
        ('ret', 'S', 'A', 'compte bloqué'),
        ('else', '[authentifié]'),
        ('msg', 'A', 'S', 'choisir(codeSalle, creneau)'),
        ('msg', 'S', 'L', 'estLibre(creneau)'),
        ('ret', 'L', 'S', 'libre'),
        ('frame', 'alt', '[salle occupée]'),
        ('ret', 'S', 'A', 'réservation refusée'),
        ('else', '[salle libre]'),
        ('create', 'S', 'R', '«create» (date du jour, creneau, CONFIRMEE)'),
        ('ret', 'S', 'A', 'réservation confirmée'),
        ('frame', 'opt', '[rappel demandé]'),
        ('async', 'S', 'A', 'envoyer un courriel de rappel'),
        ('end',), ('end',), ('end',)], 960)

    c = Classes(1120, 800)
    c.box('Employe', 60, 20, 190, ['- matricule : int', '- nom : String'], abstract=True)
    c.box('Veterinaire', 20, 220, 160, ['- specialite : String'])
    c.box('Assistant', 205, 220, 175, ['- dateEmbauche : Date'])
    c.box('RendezVous', 470, 200, 215, ['- date : Date', '- heure : Time', '- motif : String', '- statut : StatutRdv'])
    c.box('Animal', 900, 200, 200, ['- nom : String', '- espece : String', '- dateNaissance : Date', '- poids : double'])
    c.box('Proprietaire', 900, 20, 200, ['- nom : String', '- telephone : String', '- courriel : String'])
    c.box('Consultation', 470, 410, 215, ['- diagnostic : String', '- tarif : double'])
    c.box('Facture', 880, 410, 220, ['- numero : int', '- date : Date', '- montantTotal : double', '- modePaiement : ModePaiement'])
    c.box('Ordonnance', 470, 570, 215, ['- date : Date', '- dureeJours : int'])
    c.box('Medicament', 900, 590, 200, ['- code : String', '- libelle : String'])
    c.box('Prescription', 690, 700, 190, ['- posologie : String', '- quantite : int'])
    c.box('StatutRdv', 30, 470, 150, ['PLANIFIE', 'HONORE', 'ANNULE'], stereo='enumeration')
    c.box('ModePaiement', 210, 470, 150, ['ESPECES', 'CARTE', 'CHEQUE'], stereo='enumeration')
    c.note(30, 640, 330, 'Contrainte : un vétérinaire ne peut pas avoir\ndeux rendez-vous sur le même créneau')
    c.note(470, 60, 330, 'Contrainte : une consultation existe seulement\nsi le rendez-vous est HONORE')
    x, y = c.at('Employe', 'b')
    c.link([(x, y), (x, 180), (100, 180), (100, 220)], deco='tri')
    c.line([(x, 180), (290, 180), (290, 220)])
    c.link([(100, c.at('Veterinaire', 'b')[1]), (100, 345), (530, 345), (530, c.at('RendezVous', 'b')[1])], '1', '0..*', 'assure', name_at=(300, 339))
    c.link([(380, 250), (470, 250)], '1', '0..*', 'enregistre', name_at=(425, 270))
    c.link([(685, 250), (900, 250)], '0..*', '1', 'concerne')
    c.link([c.at('Proprietaire', 'b'), c.at('Animal', 't')], '1', '1..*', 'possède', name_at=(960, 165))
    c.link([(620, c.at('RendezVous', 'b')[1]), (620, 410)], '1', '0..1', 'donne lieu à', name_at=(672, 372))
    c.link([(685, 450), (880, 450)], '1', '1', 'facturée par')
    c.link([c.at('Consultation', 'b'), c.at('Ordonnance', 't')], '1', '0..1', deco='comp')
    c.link([(685, 615), (900, 615)], '0..*', '1..*')
    c.line([(785, 615), (785, 700)], dash=True)
    c.save('uml', 's2-classes')

    a = Activity(1010, 930)
    a.lanes(['Étudiant', 'Administration', 'Enseignant', 'Entreprise'], [200, 400, 197, 197])
    e, ad, en, en2 = (a.mid[k] for k in ('Étudiant', 'Administration', 'Enseignant', 'Entreprise'))
    a.start(e, 64)
    a.arrow([(e, 74), (e, 95)])
    a.action(e, 124, 'Déposer\nla demande', 150)
    a.arrow([(e + 75, 124), (ad - 20, 124)])
    a.diamond(ad, 124)
    a.arrow([(ad, 140), (ad, 170)])
    a.action(ad, 191, 'Vérifier le dossier')
    a.arrow([(ad, 212), (ad, 244)])
    a.diamond(ad, 260)
    a.arrow([(ad - 20, 260), (e + 75, 260)])
    a.guard(ad - 28, 253, '[incomplet]', 'end')
    a.action(e, 260, 'Compléter\nle dossier', 150)
    a.arrow([(e, 231), (e, 170), (300, 170), (300, 90), (ad, 90), (ad, 108)])
    a.arrow([(ad, 276), (ad, 336)])
    a.guard(ad + 8, 298, '[complet]')
    a.rect(225, 312, 770, 208, 'none', 14, dash=True)
    a.text(236, 330, 'traitement en cours', 12, italic=True, halo=True)
    a.bar(270, 970, 340)
    a.timer(300, 420, 'après 10 jours')
    a.arrow([(300, 343), (300, 402)])
    a.arrow([(en, 343), (en, 391)])
    a.action(en, 420, 'Valider\nle sujet', 150)
    a.arrow([(en2, 343), (en2, 391)])
    a.action(en2, 420, 'Signer\nla convention', 150)
    a.arrow([(en, 449), (en, 492)])
    a.arrow([(en2, 449), (en2, 492)])
    a.bar(640, 970, 497)
    a.zig([(300, 438), (300, 582)])
    a.action(300, 611, 'Annuler\nla demande', 130)
    a.arrow([(705, 500), (705, 611), (545, 611)])
    a.action(470, 611, 'Enregistrer\nla convention', 150)
    a.arrow([(470, 640), (470, 700)])
    a.action(470, 722, 'Envoyer la convention', 190)
    a.arrow([(375, 722), (e + 75, 722)])
    a.action(e, 722, 'Recevoir\nla convention', 150)
    a.arrow([(e, 751), (e, 834)])
    a.arrow([(235, 611), (e + 75, 611)])
    a.action(e, 611, 'Recevoir l\'avis\nd\'annulation', 150)
    a.arrow([(e - 75, 611), (22, 611), (22, 850), (e - 20, 850)])
    a.diamond(e, 850)
    a.arrow([(e, 866), (e, 886)])
    a.final(e, 900)
    a.save('uml', 's2-activites')



# ================================================================ RO networks, Web layout
ARCS = ['ea', 'eb', 'ab', 'ac', 'bc', 'bd', 'dc', 'cs', 'ds']


def network(name, flow, cap, cost):
    s = Svg(760, 360)
    P = {'e': (60, 180), 'a': (240, 60), 'b': (240, 300), 'c': (520, 60), 'd': (520, 300), 's': (700, 180)}
    # label offset from the middle of the arc
    off = {'ea': (-34, -16), 'eb': (-34, 24), 'ab': (-44, 5), 'ac': (0, -12), 'bc': (-50, -10), 'bd': (0, 24),
           'dc': (48, 5), 'cs': (38, -16), 'ds': (38, 24)}
    for a, f, b, c in zip(ARCS, flow, cap, cost):
        p, q = P[a[0]], P[a[1]]
        ux, uy = unit(p, q)
        s.arrow([(p[0] + 22 * ux, p[1] + 22 * uy), (q[0] - 22 * ux, q[1] - 22 * uy)], open_=False)
        s.text((p[0] + q[0]) / 2 + off[a][0], (p[1] + q[1]) / 2 + off[a][1], f'{f}/{b} ({c})', 15, 'middle', halo=True)
    for k, (x, y) in P.items():
        s.raw(f'<circle cx="{x}" cy="{y}" r="22" fill="{FILL}" stroke="{INK}" stroke-width="1.5"/>')
        s.text(x, y + 6, k, 18, 'middle', bold=True)
    s.save('ro', name)


def ro():
    network('s1-flot', [3, 3, 3, 0, 3, 3, 3, 6, 0], [8, 7, 9, 8, 6, 3, 9, 8, 8], [3, 5, 1, 1, 5, 2, 2, 3, 4])
    network('s2-flot', [0, 5, 0, 0, 2, 3, 2, 4, 1], [8, 5, 7, 3, 7, 3, 5, 5, 6], [6, 6, 1, 4, 1, 6, 5, 2, 1])


def web():
    s = Svg(560, 340)
    ox, oy = 110, 50
    s.rect(ox, oy, 400, 260, '#fff')
    for x, y, c in ((70, 20, 'tomato'), (190, 20, 'gold'), (130, 100, 'skyblue')):
        s.raw(f'<circle cx="{ox + x + 70}" cy="{oy + y + 70}" r="70" fill="{c}"/>')
    s.raw(f'<rect x="{ox + 160}" y="{oy + 100}" width="80" height="40" rx="10" fill="#fff"/>')
    s.text(ox + 200, oy + 125, 'UML', 16, 'middle')
    for y, v in ((20, 20), (100, 100)):
        s.line([(ox - 20, oy + y), (ox + (190 if y == 20 else 160), oy + y)], dash=True, w=1, color='#8a93a5')
        s.text(ox - 26, oy + y + 5, f'top {v}', 13, 'end')
    for x, y in ((70, 90), (130, 170), (160, 100), (190, 90)):
        s.line([(ox + x, oy - 12 - (16 if x in (130, 190) else 0)), (ox + x, oy + y)], dash=True, w=1, color='#8a93a5')
        s.text(ox + x, oy - 16 - (16 if x in (130, 190) else 0), str(x), 13, 'middle', halo=True)
    s.text(ox - 26, oy - 16, 'left', 13, 'end')
    s.text(ox + 200, oy + 280, 'Étiquette : 80 × 40 px, coins arrondis de 10 px', 13, 'middle')
    s.save('web2', 's2-zones')


if __name__ == '__main__':
    uml1()
    uml2()
    ro()
    web()
