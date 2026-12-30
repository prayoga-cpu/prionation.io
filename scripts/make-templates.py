#!/usr/bin/env python3
"""Builds the free workbooks of /templates (customers, invoices, orders, roster,
cash book, purchase orders, quotes, timesheet, job costs, maintenance, cash flow), one file per language, and the page previews drawn from the same data.

    python3 scripts/make-templates.py

The stock workbook has its own script (make-stock-template.py). Standard library
only. Formulas are stored with the value they had on BUILD_DAY, so a viewer that
does not recalculate still shows numbers; Excel recalculates on opening.
"""
import datetime as dt
import json
import os
import zipfile
from xml.sax.saxutils import escape

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "templates")
PREVIEW = os.path.join(ROOT, "lib", "content", "template-previews.json")
BUILD_DAY = dt.date(2026, 12, 30)
EPOCH = dt.date(1899, 12, 30)
FIRST = 5  # first data row of a table sheet
LANGS = ("en", "fr", "id")

# ── cell styles (index = position in <cellXfs>) ─────────────────────────────
FONTS = ['<font><sz val="11"/><name val="Calibri"/></font>', '<font><b/><sz val="16"/><name val="Calibri"/></font>',
         '<font><sz val="10"/><color rgb="FF666666"/><name val="Calibri"/></font>',
         '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>', '<font><b/><sz val="12"/><name val="Calibri"/></font>']
XFS = {  # name: (numFmt, font, fill, border, wrap)
    "plain": (0, 0, 0, 0, 0), "title": (0, 1, 0, 0, 0), "help": (0, 2, 0, 0, 0), "head": (0, 3, 2, 1, 1),
    "text": (0, 0, 0, 1, 1), "num": (0, 0, 0, 1, 0), "money": (4, 0, 0, 1, 0), "date": (14, 0, 0, 1, 0), "time": (20, 0, 0, 1, 0),
    "ctext": (0, 0, 3, 1, 0), "cnum": (0, 0, 3, 1, 0), "cmoney": (4, 0, 3, 1, 0), "cdate": (14, 0, 3, 1, 0), "big": (0, 4, 0, 0, 0),
    "wrap": (0, 0, 0, 0, 1), "phone": (49, 0, 0, 1, 0),
    "pct": (9, 0, 0, 1, 0), "cpct": (9, 0, 3, 1, 0), "cmonth": (17, 4, 3, 1, 0), "cday": (164, 0, 3, 1, 1),
}
SID = {k: i for i, k in enumerate(XFS)}


def styles():
    xfs = "".join(
        f'<xf numFmtId="{n}" fontId="{f}" fillId="{fl}" borderId="{b}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"{" wrapText=" + chr(34) + "1" + chr(34) if w else ""}/></xf>'
        for n, f, fl, b, w in XFS.values())
    side = lambda s: f'<{s} style="thin"><color rgb="FFD9D9DE"/></{s}>'
    fill = lambda c: f'<fill><patternFill patternType="solid"><fgColor rgb="{c}"/><bgColor indexed="64"/></patternFill></fill>'
    dxf = lambda fg, bg: f'<dxf><font><b/><color rgb="{fg}"/></font><fill><patternFill patternType="solid"><bgColor rgb="{bg}"/></patternFill></fill></dxf>'
    return (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<numFmts count="1"><numFmt numFmtId="164" formatCode="dd/mm"/></numFmts>'
        f'<fonts count="{len(FONTS)}">{"".join(FONTS)}</fonts>'
        f'<fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>{fill("FF3C45A5")}{fill("FFF0F0F3")}</fills>'
        f'<borders count="2"><border/><border>{side("left")}{side("right")}{side("top")}{side("bottom")}<diagonal/></border></borders>'
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
        f'<cellXfs count="{len(XFS)}">{xfs}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'
        f'<dxfs count="3">{dxf("FFA11212", "FFFBD5D5")}{dxf("FF8A4B00", "FFFFE8C2")}{dxf("FF1B6B36", "FFD5F2DE")}</dxfs></styleSheet>')


RED, AMBER, GREEN = 0, 1, 2


def serial(v):
    if isinstance(v, dt.date):
        return (v - EPOCH).days
    if isinstance(v, dt.time):
        return round((v.hour * 60 + v.minute) / 1440, 10)
    return v


def cell(ref, value=None, style="plain", formula=None):
    s, value = SID[style], serial(value)
    if formula is not None:
        f = f"<f>{escape(formula)}</f>"
        if value is None:
            value = ""
        if isinstance(value, str):
            return f'<c r="{ref}" s="{s}" t="str">{f}<v>{escape(value)}</v></c>'
        return f'<c r="{ref}" s="{s}">{f}<v>{value}</v></c>'
    if value is None or value == "":
        return f'<c r="{ref}" s="{s}"/>'
    if isinstance(value, str):
        return f'<c r="{ref}" s="{s}" t="inlineStr"><is><t xml:space="preserve">{escape(value)}</t></is></c>'
    return f'<c r="{ref}" s="{s}"><v>{value}</v></c>'


def q(s):
    return s.replace('"', '""')


def L(i):
    return chr(65 + i)


class Sheet:
    def __init__(self, name, title, help_text, widths, freeze=True):
        assert len(name) <= 31 and not set(name) & set("[]:*?/\\'"), name
        self.name, self.widths, self.freeze = name, widths, freeze
        self.rows, self.heights, self.dv, self.cf = {}, {1: 24}, [], []
        self.put("A1", title, "title")
        self.put("A2", help_text, "help")

    def put(self, ref, value=None, style="plain", formula=None):
        col, r = ref[0], int(ref[1:])
        self.rows.setdefault(r, {})[col] = cell(ref, value, style, formula)

    def head(self, labels, r=FIRST - 1):
        for i, h in enumerate(labels):
            self.put(f"{L(i)}{r}", h, "head")
        self.heights[r] = 32

    def options(self, ref, source):
        f = source if isinstance(source, str) else '"' + q(",".join(source)) + '"'
        assert len(f) <= 257, f
        self.dv.append(f'<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="{ref}"><formula1>{escape(f)}</formula1></dataValidation>')

    def colour(self, ref, formula, dxf):
        n = len(self.cf) + 1
        self.cf.append(f'<conditionalFormatting sqref="{ref}"><cfRule type="expression" dxfId="{dxf}" priority="{n}"><formula>{escape(formula)}</formula></cfRule></conditionalFormatting>')

    def xml(self, active):
        rows = "".join(
            f'<row r="{r}"' + (f' ht="{self.heights[r]}" customHeight="1"' if r in self.heights else "") + ">" + "".join(c for _, c in sorted(self.rows[r].items())) + "</row>"
            for r in sorted(self.rows))
        cols = "".join(f'<col min="{i}" max="{i}" width="{w}" customWidth="1"/>' for i, w in enumerate(self.widths, 1))
        pane = f'<pane ySplit="{FIRST - 1}" topLeftCell="A{FIRST}" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A{FIRST}" sqref="A{FIRST}"/>' if self.freeze else ""
        dv = f'<dataValidations count="{len(self.dv)}">{"".join(self.dv)}</dataValidations>' if self.dv else ""
        return ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
                '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>'
                f'<sheetViews><sheetView{" tabSelected=" + chr(34) + "1" + chr(34) if active else ""} showGridLines="0" workbookViewId="0">{pane}</sheetView></sheetViews>'
                f'<sheetFormatPr defaultRowHeight="15"/><cols>{cols}</cols><sheetData>{rows}</sheetData>{"".join(self.cf)}{dv}'
                '<pageMargins left="0.5" right="0.5" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToHeight="0"/></worksheet>')


def save(name, sheets):
    main = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
    rel = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
    pkg = "http://schemas.openxmlformats.org/package/2006"
    ct = "application/vnd.openxmlformats-officedocument.spreadsheetml"
    x = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
    n = range(1, len(sheets) + 1)
    files = {
        "[Content_Types].xml": x + f'<Types xmlns="{pkg}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="{ct}.sheet.main+xml"/>'
        + "".join(f'<Override PartName="/xl/worksheets/sheet{i}.xml" ContentType="{ct}.worksheet+xml"/>' for i in n) + f'<Override PartName="/xl/styles.xml" ContentType="{ct}.styles+xml"/></Types>',
        "_rels/.rels": x + f'<Relationships xmlns="{pkg}/relationships"><Relationship Id="rId1" Type="{rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>',
        "xl/workbook.xml": x + f'<workbook xmlns="{main}" xmlns:r="{rel}"><sheets>' + "".join(f'<sheet name="{escape(s.name)}" sheetId="{i}" r:id="rId{i}"/>' for i, s in enumerate(sheets, 1)) + '</sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>',
        "xl/_rels/workbook.xml.rels": x + f'<Relationships xmlns="{pkg}/relationships">' + "".join(f'<Relationship Id="rId{i}" Type="{rel}/worksheet" Target="worksheets/sheet{i}.xml"/>' for i in n) + f'<Relationship Id="rId{len(sheets) + 1}" Type="{rel}/styles" Target="styles.xml"/></Relationships>',
        "xl/styles.xml": styles(),
    }
    for i, s in enumerate(sheets, 1):
        files[f"xl/worksheets/sheet{i}.xml"] = s.xml(i == 1)
    path = os.path.join(OUT, name)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for fname, content in files.items():
            info = zipfile.ZipInfo(fname, (2026, 12, 30, 0, 0, 0))  # same bytes on every run
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, content)
    print(f"{name:42} {os.path.getsize(path):>7} bytes")


def tr(*v):
    return dict(zip(LANGS, v))


HELP = tr("Help", "Aide", "Bantuan")
HELP_TITLE = tr("How to use this file", "Comment utiliser ce fichier", "Cara memakai file ini")
MADE = tr("Free template by PRIONATION. Latest version and explanations:", "Modèle gratuit de PRIONATION. Dernière version et explications :", "Template gratis dari PRIONATION. Versi terbaru dan penjelasan:")
OUTGROWN = tr("Several people in the file, or the same data typed twice? See what a system of your own would do:", "Plusieurs personnes dans le fichier, ou les mêmes données saisies deux fois ? Voyez ce que ferait votre propre système :", "Beberapa orang memakai file ini, atau data yang sama diketik dua kali? Lihat apa yang bisa dilakukan sistem sendiri:")
WHITE = tr("Fill in the white columns. Grey columns are calculated: do not type over them. The first rows are examples to delete.",
           "Remplissez les colonnes blanches. Les grises se calculent : n'écrivez pas dedans. Les premières lignes sont des exemples à effacer.",
           "Isi kolom putih. Kolom abu-abu dihitung otomatis: jangan diketik. Baris pertama adalah contoh untuk dihapus.")


def help_sheet(l, lines, page, system):
    s = Sheet(HELP[l], HELP_TITLE[l], "", [110], freeze=False)
    r = 4
    for n, line in enumerate(lines, 1):
        s.put(f"A{r}", f"{n}. {line}", "wrap")
        s.heights[r] = 32
        r += 1
    s.put(f"A{r + 1}", MADE[l], "help")
    s.put(f"A{r + 2}", f"https://www.prionation.io/{l}/templates/{page}", "plain")
    s.put(f"A{r + 4}", OUTGROWN[l], "help")
    s.put(f"A{r + 5}", f"https://www.prionation.io/{l}/systems/{system}", "plain")
    return s


def show(v, l, kind=""):
    """How a value is printed in the page preview."""
    if v is None or v == "":
        return ""
    if isinstance(v, dt.date):
        return v.strftime("%d/%m/%Y")
    if isinstance(v, dt.time):
        return v.strftime("%H:%M")
    if kind == "money":
        s = f"{v:,.2f}"
        return s if l == "en" else s.replace(",", " ").replace(".", ",") if l == "fr" else s.replace(",", "_").replace(".", ",").replace("_", ".")
    return str(v)


previews = {}


def preview(slug, l, file, sheets, title, head, rows, status_col):
    previews.setdefault(slug, {})[l] = {"file": f"/templates/{file}", "sheets": sheets, "title": title, "head": head, "rows": rows, "statusCol": status_col}


D = dt.date


# ── 1. Customers ────────────────────────────────────────────────────────────
def customers(l):
    file = tr("customer-list-template.xlsx", "fichier-client-excel.xlsx", "template-data-pelanggan.xlsx")[l]
    n_cust, n_log, n_sum = tr("Customers", "Clients", "Pelanggan")[l], tr("Contacts", "Échanges", "Riwayat")[l], tr("Summary", "Synthèse", "Ringkasan")[l]
    st = tr(["Prospect", "Quote sent", "Customer", "Lost"], ["Prospect", "Devis envoyé", "Client", "Perdu"], ["Prospek", "Penawaran dikirim", "Pelanggan", "Batal"])[l]
    todo = tr(["Overdue", "Today", "This week", "Later"], ["En retard", "Aujourd'hui", "Cette semaine", "Plus tard"], ["Terlambat", "Hari ini", "Minggu ini", "Nanti"])[l]
    ch = tr(["Phone", "Email", "WhatsApp", "Meeting"], ["Téléphone", "E-mail", "WhatsApp", "Rendez-vous"], ["Telepon", "Email", "WhatsApp", "Pertemuan"])[l]
    ROWS, LOG = 500, 2000
    last, log_last = FIRST + ROWS - 1, FIRST + LOG - 1
    names = tr(["Hill Street Bakery", "Marlow Joinery", "Green Lane Garden"], ["Boulangerie du Pont", "Menuiserie Marlot", "Jardins de l'Allée"], ["Toko Roti Melati", "Mebel Jati Makmur", "Taman Hijau"])[l]
    people = tr(["Anna Reed", "Tom Marlow", "Priya Shah"], ["Anne Roy", "Luc Marlot", "Inès Petit"], ["Ayu Lestari", "Budi Santoso", "Rina Dewi"])[l]
    src = tr(["Referral", "Website", "Trade fair"], ["Recommandation", "Site web", "Salon"], ["Rekomendasi", "Website", "Pameran"])[l]
    nxt = tr(["Send the quote", "Call about the quote", "Plan a visit"], ["Envoyer le devis", "Rappeler pour le devis", "Prévoir une visite"], ["Kirim penawaran", "Telepon soal penawaran", "Atur kunjungan"])[l]
    data = [("C001", names[0], people[0], "", "", st[0], src[0], 1200, nxt[0], D(2026, 12, 28)), ("C002", names[1], people[1], "", "", st[1], src[1], 4800, nxt[1], D(2027, 1, 4)), ("C003", names[2], people[2], "", "", st[2], src[2], 2500, nxt[2], D(2027, 1, 20))]
    log = [(D(2026, 12, 14), "C001", ch[0], tr("Asked for a price for 3 sites", "Demande un prix pour 3 sites", "Minta harga untuk 3 lokasi")[l]), (D(2026, 12, 18), "C002", ch[1], tr("Quote sent", "Devis envoyé", "Penawaran dikirim")[l]), (D(2026, 12, 21), "C001", ch[3], tr("Visited the workshop", "Visite de l'atelier", "Mengunjungi bengkel")[l])]
    head = tr(["Code", "Company", "Contact", "Phone", "Email", "Status", "Source", "Expected value", "Next step", "Next date", "Last contact", "To do"],
              ["Code", "Entreprise", "Contact", "Téléphone", "E-mail", "Statut", "Origine", "Montant attendu", "Prochaine action", "Date prévue", "Dernier échange", "À faire"],
              ["Kode", "Perusahaan", "Kontak", "Telepon", "Email", "Status", "Sumber", "Nilai perkiraan", "Langkah berikutnya", "Tanggal", "Kontak terakhir", "Tindakan"])[l]
    s = Sheet(n_cust, tr("Customer list and follow-up", "Fichier client et suivi", "Data pelanggan dan tindak lanjut")[l], WHITE[l], [9, 26, 20, 16, 26, 17, 17, 15, 26, 13, 14, 15])
    s.head(head)
    kinds = ["text", "text", "text", "phone", "text", "text", "text", "money", "text", "date"]
    out = []
    for i in range(ROWS):
        r, d = FIRST + i, data[i] if i < len(data) else None
        for c, k in enumerate(kinds):
            s.put(f"{L(c)}{r}", d[c] if d else None, k)
        seen = max((x[0] for x in log if d and x[1] == d[0]), default="") if d else ""
        gap = (d[9] - BUILD_DAY).days if d else 0
        do = "" if not d or d[5] == st[3] else todo[0 if gap < 0 else 1 if gap == 0 else 2 if gap <= 7 else 3]
        dates, codes = (f"'{n_log}'!${c}${FIRST}:${c}${log_last}" for c in "AB")
        s.put(f"K{r}", seen, "cdate", f'IF($A{r}="","",IF(COUNTIF({codes},$A{r})=0,"",_xlfn.MAXIFS({dates},{codes},$A{r})))')
        s.put(f"L{r}", do, "ctext", f'IF(OR($A{r}="",$J{r}="",$F{r}="{q(st[3])}"),"",IF($J{r}<TODAY(),"{q(todo[0])}",IF($J{r}=TODAY(),"{q(todo[1])}",IF($J{r}<=TODAY()+7,"{q(todo[2])}","{q(todo[3])}"))))')
        if d:
            out.append([d[0], d[1], d[5], show(d[7], l, "money"), d[8], show(d[9], l), show(seen, l), do])
    s.options(f"F{FIRST}:F{last}", st)
    s.colour(f"L{FIRST}:L{last}", f'$L{FIRST}="{q(todo[0])}"', RED)
    s.colour(f"L{FIRST}:L{last}", f'OR($L{FIRST}="{q(todo[1])}",$L{FIRST}="{q(todo[2])}")', AMBER)

    g = Sheet(n_log, tr("Every call, email and meeting", "Chaque appel, e-mail et rendez-vous", "Setiap telepon, email, dan pertemuan")[l], tr("One line per contact. The customer list reads its last contact date from here.", "Une ligne par échange. La liste des clients lit ici la date du dernier échange.", "Satu baris per kontak. Daftar pelanggan membaca tanggal kontak terakhir dari sini.")[l], [13, 14, 16, 60, 18])
    g.head(tr(["Date", "Customer code", "How", "What was said", "By"], ["Date", "Code client", "Moyen", "Ce qui a été dit", "Par"], ["Tanggal", "Kode pelanggan", "Cara", "Isi pembicaraan", "Oleh"])[l])
    for i in range(LOG):
        d = log[i] if i < len(log) else (None,) * 4
        for c, k in enumerate(["date", "text", "text", "text", "text"]):
            g.put(f"{L(c)}{FIRST + i}", d[c] if c < 4 else None, k)
    g.options(f"B{FIRST}:B{log_last}", f"'{n_cust}'!$A${FIRST}:$A${last}")
    g.options(f"C{FIRST}:C{log_last}", ch)

    m = Sheet(n_sum, tr("Where your sales stand", "Où en sont vos ventes", "Posisi penjualan Anda")[l], tr("Calculated from the customer list.", "Calculé à partir de la liste des clients.", "Dihitung dari daftar pelanggan.")[l], [30, 14, 18], freeze=False)
    m.head(tr(["Status", "Customers", "Expected value"], ["Statut", "Nombre", "Montant attendu"], ["Status", "Jumlah", "Nilai perkiraan"])[l])
    fs, vs, ls = (f"'{n_cust}'!${c}${FIRST}:${c}${last}" for c in "FHL")
    for i, x in enumerate(st):
        r = FIRST + i
        hit = [d for d in data if d[5] == x]
        m.put(f"A{r}", x, "ctext")
        m.put(f"B{r}", len(hit), "cnum", f"COUNTIF({fs},A{r})")
        m.put(f"C{r}", sum(d[7] for d in hit), "cmoney", f"SUMIFS({vs},{fs},A{r})")
    m.put("A10", tr("Follow-ups overdue", "Relances en retard", "Tindak lanjut terlambat")[l], "big")
    m.put("B10", 1, "big", f'COUNTIF({ls},"{q(todo[0])}")')
    lines = tr(["Give each company one code and never reuse it.", "Always fill in the next step and its date: a customer without a next date is forgotten.", "Write each call or email on the Contacts sheet. Excel 2019 or later, Google Sheets and LibreOffice fill in the last contact date.", "Each morning, filter To do on Overdue and Today."],
               ["Donnez un code à chaque entreprise et ne le réutilisez jamais.", "Remplissez toujours la prochaine action et sa date : un client sans date est un client oublié.", "Notez chaque appel ou e-mail dans la feuille Échanges. Excel 2019 ou plus récent, Google Sheets et LibreOffice remplissent la date du dernier échange.", "Chaque matin, filtrez la colonne À faire sur En retard et Aujourd'hui."],
               ["Beri satu kode untuk setiap perusahaan dan jangan pakai ulang.", "Selalu isi langkah berikutnya dan tanggalnya: pelanggan tanpa tanggal akan terlupakan.", "Catat setiap telepon atau email di sheet Riwayat. Excel 2019 ke atas, Google Sheets, dan LibreOffice mengisi tanggal kontak terakhir.", "Setiap pagi, filter kolom Tindakan pada Terlambat dan Hari ini."])[l]
    save(file, [s, g, m, help_sheet(l, lines, "customer-list-template", "custom-crm")])
    preview("customer-list-template", l, file, [n_cust, n_log, n_sum, HELP[l]], n_cust, [head[i] for i in (0, 1, 5, 7, 8, 9, 10, 11)], out, 7)


# ── 2. Invoices ─────────────────────────────────────────────────────────────
def invoices(l):
    file = tr("invoice-tracker-template.xlsx", "suivi-factures-clients.xlsx", "template-piutang-invoice.xlsx")[l]
    n_inv, n_pay, n_sum = tr("Invoices", "Factures", "Invoice")[l], tr("Payments", "Paiements", "Pembayaran")[l], tr("Summary", "Synthèse", "Ringkasan")[l]
    st = tr(["Paid", "Overdue", "Part paid", "Open"], ["Payée", "En retard", "Payée en partie", "À échoir"], ["Lunas", "Jatuh tempo", "Dibayar sebagian", "Belum jatuh tempo"])[l]
    how = tr(["Transfer", "Card", "Cash", "Direct debit"], ["Virement", "Carte", "Espèces", "Prélèvement"], ["Transfer", "Kartu", "Tunai", "QRIS"])[l]
    cust = tr(["Hill Street Bakery", "Marlow Joinery", "Green Lane Garden"], ["Boulangerie du Pont", "Menuiserie Marlot", "Jardins de l'Allée"], ["Toko Roti Melati", "Mebel Jati Makmur", "Taman Hijau"])[l]
    k = 1000 if l == "id" else 1  # plausible rupiah amounts
    data = [("F-001", cust[0], D(2026, 11, 2), 30, 1200 * k), ("F-002", cust[1], D(2026, 11, 10), 30, 860 * k), ("F-003", cust[2], D(2026, 12, 15), 30, 2400 * k), ("F-004", cust[0], D(2026, 12, 20), 30, 450 * k)]
    pays = [(D(2026, 12, 1), "F-001", 1200 * k, how[0]), (D(2026, 12, 22), "F-003", 1000 * k, how[0])]
    ROWS, PAY = 1000, 1500
    last, plast = FIRST + ROWS - 1, FIRST + PAY - 1
    head = tr(["Invoice", "Customer", "Date", "Terms (days)", "Amount", "Paid", "Still due", "Due date", "Days late", "Status"],
              ["Facture", "Client", "Date", "Délai (jours)", "Montant", "Payé", "Reste dû", "Échéance", "Jours de retard", "Statut"],
              ["No. invoice", "Pelanggan", "Tanggal", "Tempo (hari)", "Jumlah", "Dibayar", "Sisa", "Jatuh tempo", "Hari telat", "Status"])[l]
    s = Sheet(n_inv, tr("Invoices and what is still due", "Factures clients et reste dû", "Invoice dan sisa tagihan")[l], WHITE[l], [13, 28, 13, 13, 14, 14, 14, 13, 12, 18])
    s.head(head)
    calc = []
    for i in range(ROWS):
        r, d = FIRST + i, data[i] if i < len(data) else None
        for c, kd in enumerate(["text", "text", "date", "num", "money"]):
            s.put(f"{L(c)}{r}", d[c] if d else None, kd)
        if d:
            paid = sum(p[2] for p in pays if p[1] == d[0])
            left, due = d[4] - paid, d[2] + dt.timedelta(d[3])
            late = (BUILD_DAY - due).days if left > 0 and BUILD_DAY > due else 0
            state = st[0] if left <= 0 else st[1] if late else st[2] if paid else st[3]
            v = (paid, left, due, late, state)
            calc.append((d, *v))
        else:
            v = ("",) * 5
        a, b = (f"'{n_pay}'!${c}${FIRST}:${c}${plast}" for c in "CB")
        w = lambda f: f'IF($A{r}="","",{f})'
        s.put(f"F{r}", v[0], "cmoney", w(f"SUMIFS({a},{b},$A{r})"))
        s.put(f"G{r}", v[1], "cmoney", w(f"ROUND(E{r}-F{r},2)"))
        s.put(f"H{r}", v[2], "cdate", w(f"C{r}+D{r}"))
        s.put(f"I{r}", v[3], "cnum", w(f"IF(AND(G{r}>0,TODAY()>H{r}),TODAY()-H{r},0)"))
        s.put(f"J{r}", v[4], "ctext", w(f'IF(G{r}<=0,"{q(st[0])}",IF(TODAY()>H{r},"{q(st[1])}",IF(F{r}>0,"{q(st[2])}","{q(st[3])}")))'))
    s.colour(f"I{FIRST}:J{last}", f'$J{FIRST}="{q(st[1])}"', RED)
    s.colour(f"J{FIRST}:J{last}", f'$J{FIRST}="{q(st[2])}"', AMBER)
    s.colour(f"J{FIRST}:J{last}", f'$J{FIRST}="{q(st[0])}"', GREEN)

    p = Sheet(n_pay, tr("Payments received", "Paiements reçus", "Pembayaran diterima")[l], tr("One line per payment. A customer can pay one invoice in several times.", "Une ligne par paiement. Un client peut payer une facture en plusieurs fois.", "Satu baris per pembayaran. Satu invoice boleh dibayar beberapa kali.")[l], [13, 14, 14, 18, 40])
    p.head(tr(["Date", "Invoice", "Amount", "How", "Note"], ["Date", "Facture", "Montant", "Moyen", "Note"], ["Tanggal", "No. invoice", "Jumlah", "Cara bayar", "Catatan"])[l])
    for i in range(PAY):
        d = (*pays[i], None) if i < len(pays) else (None,) * 5
        for c, kd in enumerate(["date", "text", "money", "text", "text"]):
            p.put(f"{L(c)}{FIRST + i}", d[c], kd)
    p.options(f"B{FIRST}:B{plast}", f"'{n_inv}'!$A${FIRST}:$A${last}")
    p.options(f"D{FIRST}:D{plast}", how)

    m = Sheet(n_sum, tr("Who owes you what", "Qui vous doit combien", "Siapa berutang berapa")[l], tr("Calculated from the two other sheets, on today's date.", "Calculé à partir des deux autres feuilles, à la date du jour.", "Dihitung dari dua sheet lain, per tanggal hari ini.")[l], [36, 18], freeze=False)
    E, F, G, I, B = (f"'{n_inv}'!${c}${FIRST}:${c}${last}" for c in "EFGIB")
    tot = lambda f: sum(x[2] for x in calc if f(x[4]))
    rows = [
        (tr("Invoiced", "Facturé", "Total ditagih")[l], sum(d[4] for d in data), f"SUM({E})"), (tr("Received", "Encaissé", "Total diterima")[l], sum(x[1] for x in calc), f"SUM({F})"),
        (tr("Still due", "Reste dû", "Sisa tagihan")[l], sum(x[2] for x in calc), f"SUM({G})"), (tr("Not yet due", "Pas encore échu", "Belum jatuh tempo")[l], tot(lambda d: d == 0), f"SUMIFS({G},{I},0)"),
        (tr("1 to 30 days late", "1 à 30 jours de retard", "Telat 1 sampai 30 hari")[l], tot(lambda d: 1 <= d <= 30), f'SUMIFS({G},{I},">=1",{I},"<=30")'), (tr("31 to 60 days late", "31 à 60 jours de retard", "Telat 31 sampai 60 hari")[l], tot(lambda d: 31 <= d <= 60), f'SUMIFS({G},{I},">=31",{I},"<=60")'),
        (tr("More than 60 days late", "Plus de 60 jours de retard", "Telat lebih dari 60 hari")[l], tot(lambda d: d > 60), f'SUMIFS({G},{I},">60")')]
    for i, (a, v, f) in enumerate(rows):
        m.put(f"A{4 + i}", a, "ctext")
        m.put(f"B{4 + i}", v, "cmoney", f)
    m.put("A13", tr("Balance of one customer: type the name below", "Solde d'un client : écrivez son nom ci-dessous", "Sisa tagihan satu pelanggan: ketik namanya di bawah")[l], "help")
    m.put("A14", cust[0], "text")
    m.put("B14", sum(x[2] for x in calc if x[0][1] == cust[0]), "cmoney", f"SUMIFS({G},{B},A14)")
    lines = tr(["Add a line on Invoices when you send an invoice. Never change the number afterwards.", "Add a line on Payments when money arrives, with the invoice number.", "Sort by days late once a week and call the oldest first.", "This file follows payments. It does not create invoices and does not replace your accounting."],
               ["Ajoutez une ligne dans Factures à chaque envoi. Ne changez plus le numéro ensuite.", "Ajoutez une ligne dans Paiements à chaque encaissement, avec le numéro de facture.", "Une fois par semaine, triez par jours de retard et appelez d'abord les plus anciens.", "Ce fichier suit les paiements. Il ne crée pas de factures et ne remplace pas votre comptabilité."],
               ["Tambah satu baris di Invoice setiap kali mengirim tagihan. Jangan ubah nomornya lagi.", "Tambah satu baris di Pembayaran setiap uang masuk, dengan nomor invoice.", "Seminggu sekali, urutkan menurut hari telat dan telepon yang paling lama dulu.", "File ini mencatat pembayaran. File ini tidak membuat invoice dan tidak menggantikan pembukuan Anda."])[l]
    save(file, [s, p, m, help_sheet(l, lines, "invoice-tracker-template", "custom-client-portal")])
    out = [[d[0], d[1], show(d[4], l, "money"), show(b, l, "money"), show(du, l), str(la), state] for d, a, b, du, la, state in calc]
    preview("invoice-tracker-template", l, file, [n_inv, n_pay, n_sum, HELP[l]], n_inv, [head[i] for i in (0, 1, 4, 6, 7, 8, 9)], out, 6)


# ── 3. Orders ───────────────────────────────────────────────────────────────
MONTHS = tr("January February March April May June July August September October November December".split(), "janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split(), "Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember".split())


def orders(l):
    file = tr("order-tracker-template.xlsx", "suivi-commandes-clients.xlsx", "template-orderan.xlsx")[l]
    n_ord, n_sum = tr("Orders", "Commandes", "Pesanan")[l], tr("Summary", "Synthèse", "Ringkasan")[l]
    st = tr(["New", "In progress", "Ready", "Delivered", "Cancelled"], ["Nouvelle", "En cours", "Prête", "Livrée", "Annulée"], ["Baru", "Diproses", "Siap", "Terkirim", "Batal"])[l]
    al = tr(["Late", "Due soon", "On time", "Done"], ["En retard", "Bientôt due", "Dans les temps", "Terminée"], ["Terlambat", "Segera", "Tepat waktu", "Selesai"])[l]
    cust = tr(["Hill Street Bakery", "Marlow Joinery", "Green Lane Garden"], ["Boulangerie du Pont", "Menuiserie Marlot", "Jardins de l'Allée"], ["Toko Roti Melati", "Mebel Jati Makmur", "Taman Hijau"])[l]
    item = tr(["Gift boxes", "Oak shelves", "Planters", "Gift boxes"], ["Coffrets cadeaux", "Étagères en chêne", "Jardinières", "Coffrets cadeaux"], ["Kotak hadiah", "Rak kayu jati", "Pot tanaman", "Kotak hadiah"])[l]
    k = 1000 if l == "id" else 1
    data = [("1001", D(2026, 12, 10), cust[0], item[0], 40, 12 * k, D(2026, 12, 18), st[3]), ("1002", D(2026, 12, 14), cust[1], item[1], 6, 85 * k, D(2026, 12, 28), st[1]), ("1003", D(2026, 12, 21), cust[2], item[2], 10, 34 * k, D(2027, 1, 2), st[2]), ("1004", D(2026, 12, 29), cust[0], item[3], 25, 12 * k, D(2027, 1, 15), st[0])]
    ROWS = 1500
    last = FIRST + ROWS - 1
    head = tr(["Order", "Date", "Customer", "Item", "Quantity", "Unit price", "Promised for", "Status", "Note", "Total", "Days left", "Alert"],
              ["Commande", "Date", "Client", "Article", "Quantité", "Prix unitaire", "Promise pour le", "Statut", "Note", "Total", "Jours restants", "Alerte"],
              ["No. pesanan", "Tanggal", "Pelanggan", "Barang", "Jumlah", "Harga satuan", "Dijanjikan", "Status", "Catatan", "Total", "Sisa hari", "Peringatan"])[l]
    s = Sheet(n_ord, tr("Customer orders", "Commandes clients", "Pesanan pelanggan")[l], WHITE[l], [12, 13, 26, 26, 11, 13, 15, 14, 30, 14, 11, 16])
    s.head(head)
    calc = []
    for i in range(ROWS):
        r, d = FIRST + i, data[i] if i < len(data) else None
        vals = (*d, None) if d else (None,) * 9
        for c, kd in enumerate(["text", "date", "text", "text", "num", "money", "date", "text", "text"]):
            s.put(f"{L(c)}{r}", vals[c], kd)
        if d:
            closed = d[7] in st[3:]
            left = "" if closed else (d[6] - BUILD_DAY).days
            v = (d[4] * d[5], left, st[4] if d[7] == st[4] else al[3] if closed else al[0] if left < 0 else al[1] if left <= 3 else al[2])
            calc.append((d, *v))
        else:
            v = ("",) * 3
        s.put(f"J{r}", v[0], "cmoney", f'IF($A{r}="","",ROUND(E{r}*F{r},2))')
        s.put(f"K{r}", v[1], "cnum", f'IF(OR($A{r}="",$G{r}="",$H{r}="{q(st[3])}",$H{r}="{q(st[4])}"),"",G{r}-TODAY())')
        s.put(f"L{r}", v[2], "ctext", f'IF($A{r}="","",IF($H{r}="{q(st[4])}","{q(st[4])}",IF($H{r}="{q(st[3])}","{q(al[3])}",IF($K{r}="","",IF($K{r}<0,"{q(al[0])}",IF($K{r}<=3,"{q(al[1])}","{q(al[2])}"))))))')
    s.options(f"H{FIRST}:H{last}", st)
    s.colour(f"K{FIRST}:L{last}", f'$L{FIRST}="{q(al[0])}"', RED)
    s.colour(f"K{FIRST}:L{last}", f'$L{FIRST}="{q(al[1])}"', AMBER)
    s.colour(f"L{FIRST}:L{last}", f'$L{FIRST}="{q(al[3])}"', GREEN)

    m = Sheet(n_sum, tr("Orders at a glance", "Les commandes en un coup d'œil", "Pesanan sekilas")[l], tr("Calculated from Orders. Change the year in the white cell.", "Calculé à partir de Commandes. Changez l'année dans la case blanche.", "Dihitung dari Pesanan. Ganti tahun di sel putih.")[l], [26, 14, 18], freeze=False)
    m.head(tr(["Status", "Orders", "Value"], ["Statut", "Commandes", "Montant"], ["Status", "Pesanan", "Nilai"])[l])
    H, J, B, A2, G2 = (f"'{n_ord}'!${c}${FIRST}:${c}${last}" for c in "HJBLG")
    for i, x in enumerate(st):
        r = FIRST + i
        m.put(f"A{r}", x, "ctext")
        m.put(f"B{r}", sum(d[7] == x for d in data), "cnum", f"COUNTIF({H},A{r})")
        m.put(f"C{r}", sum(c[1] for c in calc if c[0][7] == x), "cmoney", f"SUMIFS({J},{H},A{r})")
    m.put("A11", tr("Late orders", "Commandes en retard", "Pesanan terlambat")[l], "big")
    m.put("B11", 1, "big", f'COUNTIF({A2},"{q(al[0])}")')
    m.put("A13", tr("Year", "Année", "Tahun")[l], "big")
    m.put("B13", 2026, "num")
    m.head(tr(["Ordered in", "Orders", "Value, without cancelled"], ["Commandées en", "Commandes", "Montant, hors annulées"], ["Dipesan pada", "Pesanan", "Nilai, tanpa yang batal"])[l], 14)
    for i, name in enumerate(MONTHS[l], 1):
        r = 14 + i
        hit = [c for c in calc if c[0][1].month == i and c[0][1].year == 2026]
        span = f'{B},">="&DATE($B$13,{i},1),{B},"<"&DATE($B$13,{i + 1},1)'
        m.put(f"A{r}", name, "ctext")
        m.put(f"B{r}", len(hit), "cnum", f"COUNTIFS({span})")
        m.put(f"C{r}", sum(c[1] for c in hit), "cmoney", f'SUMIFS({J},{span},{H},"<>{q(st[4])}")')
    lines = tr(["One line per item ordered. If an order has three items, use three lines with the same order number.", "Fill in the date you promised to the customer: the alert is calculated from it.", "Change the status as the work moves. Delivered closes the line.", "Every morning, look at Late and Due soon first."],
               ["Une ligne par article commandé. Pour une commande de trois articles, faites trois lignes avec le même numéro.", "Remplissez la date promise au client : l'alerte se calcule à partir d'elle.", "Changez le statut quand le travail avance. Livrée ferme la ligne.", "Chaque matin, regardez d'abord En retard et Bientôt due."],
               ["Satu baris per barang. Kalau satu pesanan berisi tiga barang, pakai tiga baris dengan nomor yang sama.", "Isi tanggal yang dijanjikan ke pelanggan: peringatan dihitung dari sana.", "Ganti status saat pekerjaan berjalan. Terkirim menutup baris itu.", "Setiap pagi, lihat dulu Terlambat dan Segera."])[l]
    save(file, [s, m, help_sheet(l, lines, "order-tracker-template", "custom-client-portal")])
    out = [[d[0], d[2], d[3], str(d[4]), show(d[6], l), d[7], show(t, l, "money"), a] for d, t, _, a in calc]
    preview("order-tracker-template", l, file, [n_ord, n_sum, HELP[l]], n_ord, [head[i] for i in (0, 2, 3, 4, 6, 7, 9, 11)], out, 7)


# ── 4. Staff roster ─────────────────────────────────────────────────────────
def roster(l):
    file = tr("staff-roster-template.xlsx", "planning-equipe-excel.xlsx", "jadwal-shift-karyawan.xlsx")[l]
    n_staff, n_tot = tr("Staff", "Équipe", "Karyawan")[l], tr("Totals", "Totaux", "Total")[l]
    weeks = [f"{tr('Week', 'Semaine', 'Minggu')[l]} {i}" for i in range(1, 5)]
    days = tr("Mon Tue Wed Thu Fri Sat Sun".split(), "Lun Mar Mer Jeu Ven Sam Dim".split(), "Sen Sel Rab Kam Jum Sab Min".split())[l]
    a, b = tr(("in", "out"), ("début", "fin"), ("masuk", "pulang"))[l]
    people = tr([("Emma", "Counter"), ("Jack", "Kitchen"), ("Sara", "Evening")], [("Emma", "Vente"), ("Hugo", "Cuisine"), ("Sara", "Soir")], [("Ayu", "Kasir"), ("Budi", "Dapur"), ("Sari", "Malam")])[l]
    rate = tr((35, 25, 38), (35, 16, 35), (40, 25000, 40))[l]
    staff = [(*people[0], rate[0], rate[1]), (*people[1], rate[0], rate[1]), (*people[2], rate[2], rate[1])]
    T = dt.time
    shifts = [[(T(8), T(16))] * 5 + [None] * 2, [None, None] + [(T(9), T(17, 30))] * 5, [None] + [(T(17), T(1))] * 5 + [None]]
    N = 30
    last = FIRST + N - 1
    s = Sheet(n_staff, tr("Your team", "Votre équipe", "Tim Anda")[l], tr("Write each person once. The weeks read the names from here.", "Écrivez chaque personne une fois. Les semaines lisent les noms ici.", "Tulis setiap orang satu kali. Sheet minggu mengambil nama dari sini.")[l], [24, 20, 18, 18])
    s.head(tr(["Name", "Role", "Contract hours a week", "Cost per hour"], ["Nom", "Poste", "Heures par semaine au contrat", "Coût horaire"], ["Nama", "Posisi", "Jam kontrak per minggu", "Biaya per jam"])[l])
    for i in range(N):
        d = staff[i] if i < len(staff) else (None,) * 4
        for c, kd in enumerate(["text", "text", "num", "money"]):
            s.put(f"{L(c)}{FIRST + i}", d[c], kd)
    sheets, start = [s], D(2027, 1, 4)
    hours = lambda row: round(sum(((y.hour * 60 + y.minute - x.hour * 60 - x.minute) % 1440) / 60 - 0.5 for x, y in filter(None, row)), 2)
    out = []
    for w, name in enumerate(weeks):
        g = Sheet(name, tr("Roster", "Planning", "Jadwal shift")[l] + f" · {name.lower() if l == 'fr' else name}", tr("Type start and finish times (8:00). A shift can end after midnight. Leave days off empty.", "Tapez les heures de début et de fin (8:00). Un service peut finir après minuit. Laissez les repos vides.", "Ketik jam masuk dan pulang (8:00). Shift boleh lewat tengah malam. Kosongkan hari libur.")[l], [20] + [9] * 14 + [12, 11, 11, 12])
        g.put("A3", tr("Monday:", "Lundi :", "Senin:")[l] if w else tr("Monday (type it in the white cell):", "Lundi (à saisir dans la case blanche) :", "Senin (isi di sel putih):")[l], "help")
        for i in range(7):
            c = L(1 + 2 * i)
            if i == 0 and w == 0:
                g.put("B3", start, "date")
            else:
                f = f"$B$3+{i}" if i else f"'{weeks[0]}'!$B$3+{7 * w}"
                g.put(f"{c}3", start + dt.timedelta(7 * w + i), "cdate", f)
        g.head([tr("Name", "Nom", "Nama")[l]] + [f"{d} {x}" for d in days for x in (a, b)] + tr(["Break per shift (min)", "Hours", "Contract", "Difference"], ["Pause par service (min)", "Heures", "Contrat", "Écart"], ["Istirahat per shift (menit)", "Jam", "Kontrak", "Selisih"])[l])
        g.heights[4] = 46
        for i in range(N):
            r, d = FIRST + i, staff[i] if i < len(staff) else None
            sh = shifts[i] if d and w == 0 else [None] * 7
            g.put(f"A{r}", d[0] if d else "", "ctext", f"IF('{n_staff}'!A{r}=\"\",\"\",'{n_staff}'!A{r})")
            for j, x in enumerate(sh):
                g.put(f"{L(1 + 2 * j)}{r}", x[0] if x else None, "time")
                g.put(f"{L(2 + 2 * j)}{r}", x[1] if x else None, "time")
            g.put(f"P{r}", 30 if d else None, "num")
            cols = [(f"{L(1 + 2 * j)}{r}", f"{L(2 + 2 * j)}{r}") for j in range(7)]
            terms = "+".join(f"IF(COUNT({x}:{y})=2,({y}-{x}+IF({y}<{x},1,0))*24-$P{r}/60,0)" for x, y in cols)
            h = hours(sh) if d else ""
            g.put(f"Q{r}", h, "cnum", f'IF($A{r}="","",ROUND({terms},2))')
            g.put(f"R{r}", d[2] if d else "", "cnum", f"IF($A{r}=\"\",\"\",'{n_staff}'!C{r})")
            g.put(f"S{r}", round(h - d[2], 2) if d else "", "cnum", f'IF($A{r}="","",ROUND(Q{r}-R{r},2))')
            if d and w == 0:
                out.append([d[0]] + [f"{show(x[0], l)}–{show(x[1], l)}" if x else "·" for x in sh] + [show(h, l).removesuffix(".0").replace(".", "." if l == "en" else ",")])
        r = last + 2
        g.put(f"A{r}", tr("People working", "Personnes présentes", "Orang bekerja")[l], "big")
        for j in range(7):
            c = L(1 + 2 * j)
            g.put(f"{c}{r}", sum(bool(x[j]) for x in shifts) if w == 0 else 0, "cnum", f"COUNT({c}{FIRST}:{c}{last})")
        g.colour(f"S{FIRST}:S{last}", f"AND(ISNUMBER($S{FIRST}),$S{FIRST}>0)", AMBER)
        sheets.append(g)
    t = Sheet(n_tot, tr("Four weeks, person by person", "Quatre semaines, personne par personne", "Empat minggu, per orang")[l], tr("Calculated. Compare the hours planned with the contract before you publish the roster.", "Calculé. Comparez les heures prévues au contrat avant d'afficher le planning.", "Dihitung otomatis. Bandingkan jam terjadwal dengan kontrak sebelum jadwal dibagikan.")[l], [24, 12, 12, 12, 12, 13, 13, 13, 16])
    t.head([tr("Name", "Nom", "Nama")[l]] + weeks + tr(["Total hours", "Contract, 4 weeks", "Difference", "Cost"], ["Total heures", "Contrat, 4 semaines", "Écart", "Coût"], ["Total jam", "Kontrak, 4 minggu", "Selisih", "Biaya"])[l])
    for i in range(N):
        r, d = FIRST + i, staff[i] if i < len(staff) else None
        h = hours(shifts[i]) if d else 0
        w = lambda f: f'IF($A{r}="","",{f})'
        t.put(f"A{r}", d[0] if d else "", "ctext", f"IF('{n_staff}'!A{r}=\"\",\"\",'{n_staff}'!A{r})")
        for k2, name in enumerate(weeks):
            t.put(f"{L(1 + k2)}{r}", (h if k2 == 0 else 0) if d else "", "cnum", w(f"'{name}'!Q{r}"))
        t.put(f"F{r}", h if d else "", "cnum", w(f"SUM(B{r}:E{r})"))
        t.put(f"G{r}", d[2] * 4 if d else "", "cnum", w(f"'{n_staff}'!C{r}*4"))
        t.put(f"H{r}", h - d[2] * 4 if d else "", "cnum", w(f"F{r}-G{r}"))
        t.put(f"I{r}", h * d[3] if d else "", "cmoney", w(f"F{r}*'{n_staff}'!D{r}"))
    sheets.append(t)
    lines = tr(["Fill in the Staff sheet once: name, role, contract hours, cost per hour.", f"On {weeks[0]}, type the Monday date. The other weeks follow.", "Type start and finish times. Breaks are taken off each shift.", "Check Totals before you share the roster. The file does not check legal rest or overtime rules: that stays your job.", "Next month: save a copy, clear the times and change the Monday date."],
               ["Remplissez une fois la feuille Équipe : nom, poste, heures au contrat, coût horaire.", f"Dans {weeks[0]}, tapez la date du lundi. Les autres semaines suivent.", "Tapez les heures de début et de fin. La pause est déduite de chaque service.", "Vérifiez Totaux avant d'afficher le planning. Le fichier ne contrôle ni les repos légaux ni les heures supplémentaires : cela reste à vous.", "Le mois suivant : enregistrez une copie, effacez les horaires et changez la date du lundi."],
               ["Isi sheet Karyawan satu kali: nama, posisi, jam kontrak, biaya per jam.", f"Di {weeks[0]}, ketik tanggal hari Senin. Minggu lainnya mengikuti.", "Ketik jam masuk dan pulang. Istirahat dipotong dari setiap shift.", "Periksa sheet Total sebelum jadwal dibagikan. File ini tidak memeriksa aturan istirahat dan lembur: itu tetap tugas Anda.", "Bulan berikutnya: simpan salinan, kosongkan jam, dan ganti tanggal Senin."])[l]
    sheets.append(help_sheet(l, lines, "staff-roster-template", "custom-scheduling-system"))
    save(file, sheets)
    preview("staff-roster-template", l, file, [x.name for x in sheets], weeks[0], [tr("Name", "Nom", "Nama")[l], *days, tr("Hours", "Heures", "Jam")[l]], out, -1)


# ── 5. Cash book ────────────────────────────────────────────────────────────
def cashbook(l):
    file = tr("cash-book-template.xlsx", "livre-de-caisse-excel.xlsx", "buku-kas-excel.xlsx")[l]
    n_ent, n_mon, n_cat = tr("Entries", "Écritures", "Transaksi")[l], tr("Months", "Mois", "Bulanan")[l], tr("Categories", "Catégories", "Kategori")[l]
    cats = tr(["Sales", "Other income", "Purchases", "Wages", "Rent", "Energy", "Transport", "Bank fees", "Taxes", "Other"],
              ["Ventes", "Autres recettes", "Achats", "Salaires", "Loyer", "Énergie", "Transport", "Frais bancaires", "Impôts et taxes", "Divers"],
              ["Penjualan", "Pemasukan lain", "Belanja barang", "Gaji", "Sewa", "Listrik dan air", "Transportasi", "Biaya bank", "Pajak", "Lain-lain"])[l]
    how = tr(["Cash", "Card", "Transfer"], ["Espèces", "Carte", "Virement"], ["Tunai", "QRIS", "Transfer"])[l]
    k = 10000 if l == "id" else 1
    text = tr(["Sales of the day", "Supplier delivery", "Sales of the day", "January rent"], ["Ventes du jour", "Livraison fournisseur", "Ventes du jour", "Loyer de janvier"], ["Penjualan hari ini", "Kiriman pemasok", "Penjualan hari ini", "Sewa Januari"])[l]
    data = [(D(2027, 1, 4), text[0], cats[0], how[0], 640 * k, None), (D(2027, 1, 4), text[1], cats[2], how[2], None, 210 * k), (D(2027, 1, 5), text[2], cats[0], how[1], 580 * k, None), (D(2027, 1, 5), text[3], cats[4], how[2], None, 900 * k)]
    opening, ROWS = 500 * k, 1500
    last = FIRST + ROWS - 1
    head = tr(["Date", "Description", "Category", "How", "Money in", "Money out", "Balance"], ["Date", "Libellé", "Catégorie", "Moyen", "Recettes", "Dépenses", "Solde"], ["Tanggal", "Keterangan", "Kategori", "Cara bayar", "Masuk", "Keluar", "Saldo"])[l]
    s = Sheet(n_ent, tr("Cash book: money in and out", "Livre de caisse : recettes et dépenses", "Buku kas: uang masuk dan keluar")[l], WHITE[l], [13, 36, 20, 14, 15, 15, 16])
    s.head(head)
    bal, out = opening, []
    for i in range(ROWS):
        r, d = FIRST + i, data[i] if i < len(data) else None
        for c, kd in enumerate(["date", "text", "text", "text", "money", "money"]):
            s.put(f"{L(c)}{r}", d[c] if d else None, kd)
        if d:
            bal += (d[4] or 0) - (d[5] or 0)
            out.append([show(d[0], l), d[1], d[2], d[3], show(d[4], l, "money"), show(d[5], l, "money"), show(bal, l, "money")])
        s.put(f"G{r}", bal if d else "", "cmoney", f"IF($A{r}=\"\",\"\",'{n_mon}'!$B$4+SUM(E${FIRST}:E{r})-SUM(F${FIRST}:F{r}))")
    s.options(f"C{FIRST}:C{last}", f"'{n_cat}'!$A${FIRST}:$A${FIRST + 19}")
    s.options(f"D{FIRST}:D{last}", how)
    s.colour(f"G{FIRST}:G{last}", f"AND(ISNUMBER($G{FIRST}),$G{FIRST}<0)", RED)
    A, C, I, O = (f"'{n_ent}'!${c}${FIRST}:${c}${last}" for c in "ACEF")
    m = Sheet(n_mon, tr("Month by month", "Mois par mois", "Per bulan")[l], tr("Type the opening balance and the year in the white cells.", "Saisissez le solde de départ et l'année dans les cases blanches.", "Isi saldo awal dan tahun di sel putih.")[l], [24, 17, 17, 17], freeze=False)
    m.put("A4", tr("Opening balance", "Solde de départ", "Saldo awal")[l], "ctext")
    m.put("B4", opening, "money")
    m.put("A5", tr("Year", "Année", "Tahun")[l], "ctext")
    m.put("B5", 2027, "num")
    m.head(tr(["Month", "Money in", "Money out", "Result"], ["Mois", "Recettes", "Dépenses", "Résultat"], ["Bulan", "Masuk", "Keluar", "Selisih"])[l], 7)
    tin, tout = sum(d[4] or 0 for d in data), sum(d[5] or 0 for d in data)
    for i, name in enumerate(MONTHS[l], 1):
        r = 7 + i
        span = f'{A},">="&DATE($B$5,{i},1),{A},"<"&DATE($B$5,{i + 1},1)'
        x, y = (tin, tout) if i == 1 else (0, 0)
        m.put(f"A{r}", name, "ctext")
        m.put(f"B{r}", x, "cmoney", f"SUMIFS({I},{span})")
        m.put(f"C{r}", y, "cmoney", f"SUMIFS({O},{span})")
        m.put(f"D{r}", x - y, "cmoney", f"B{r}-C{r}")
    m.put("A20", tr("Year total", "Total de l'année", "Total setahun")[l], "big")
    for c, v in zip("BCD", (tin, tout, tin - tout)):
        m.put(f"{c}20", v, "cmoney", f"SUM({c}8:{c}19)")
    m.colour("D8:D20", "$D8<0", RED)
    g = Sheet(n_cat, tr("Totals by category", "Totaux par catégorie", "Total per kategori")[l], tr("Rename the categories or add your own, up to 20. Totals are for the year chosen in Months.", "Renommez les catégories ou ajoutez les vôtres, jusqu'à 20. Les totaux sont ceux de l'année choisie dans Mois.", "Ganti nama kategori atau tambah sendiri, sampai 20. Total mengikuti tahun yang dipilih di Bulanan.")[l], [26, 17, 17])
    g.head(tr(["Category", "Money in", "Money out"], ["Catégorie", "Recettes", "Dépenses"], ["Kategori", "Masuk", "Keluar"])[l])
    year = f"{A},\">=\"&DATE('{n_mon}'!$B$5,1,1),{A},\"<\"&DATE('{n_mon}'!$B$5+1,1,1)"
    for i in range(20):
        r, x = FIRST + i, cats[i] if i < len(cats) else None
        g.put(f"A{r}", x, "text")
        for c, rng, idx in (("B", I, 4), ("C", O, 5)):
            g.put(f"{c}{r}", sum(d[idx] or 0 for d in data if d[2] == x) if x else "", "cmoney", f'IF($A{r}="","",SUMIFS({rng},{C},$A{r},{year}))')
    lines = tr(["In Months, type your opening balance and the year.", "Add one line per movement, on the day it happens. Fill in Money in or Money out, never both.", "Count the till at closing and compare it with the balance of your cash lines.", "Rename the categories to match your business.", "Your official accounts may need software that cannot be edited afterwards. Ask your accountant what applies to you."],
               ["Dans Mois, saisissez votre solde de départ et l'année.", "Ajoutez une ligne par mouvement, le jour même. Remplissez Recettes ou Dépenses, jamais les deux.", "Comptez la caisse à la fermeture et comparez avec vos lignes en espèces.", "Renommez les catégories selon votre activité.", "Vos comptes officiels peuvent exiger un logiciel dont les écritures ne se modifient plus. Demandez à votre comptable ce qui s'applique à vous."],
               ["Di Bulanan, isi saldo awal dan tahun.", "Tambah satu baris per transaksi, di hari yang sama. Isi Masuk atau Keluar, jangan keduanya.", "Hitung uang kas saat tutup dan bandingkan dengan baris tunai Anda.", "Ganti nama kategori sesuai usaha Anda.", "Untuk laporan pajak resmi, tanyakan ke akuntan Anda apa yang berlaku."])[l]
    save(file, [s, m, g, help_sheet(l, lines, "cash-book-template", "custom-inventory-system")])
    preview("cash-book-template", l, file, [n_ent, n_mon, n_cat, HELP[l]], n_ent, head, out, -1)


# ── 6 and 7. Purchase orders and quotes: a register, its lines, a page to print ──
def documents(l, po):
    page = "purchase-order-template" if po else "quote-template"
    file = (tr("purchase-order-template.xlsx", "bon-de-commande-excel.xlsx", "template-purchase-order.xlsx") if po else tr("quote-template.xlsx", "modele-devis-excel.xlsx", "template-penawaran-harga.xlsx"))[l]
    n_f = (tr("Order to print", "Bon à imprimer", "PO siap cetak") if po else tr("Quote to print", "Devis à imprimer", "Penawaran siap cetak"))[l]
    n_r = (tr("Orders", "Commandes", "Daftar PO") if po else tr("Quotes", "Devis", "Penawaran"))[l]
    n_l = tr("Lines", "Lignes", "Rincian")[l]
    n_p = (tr("Suppliers", "Fournisseurs", "Pemasok") if po else tr("Customers", "Clients", "Pelanggan"))[l]
    who = (tr("Supplier", "Fournisseur", "Pemasok") if po else tr("Customer", "Client", "Pelanggan"))[l]
    k = tr(1, 1, 15000)[l]
    tax = tr(0.1, 0.2, 0.11)[l]
    if po:
        P = tr([("Harbour Packaging", "4 Dock Road", "orders@example.com"), ("Bright Coffee Roasters", "18 Mill Lane", "sales@example.com")], [("Emballages du Port", "4 rue du Port, Nantes", "commandes@example.com"), ("Torréfaction Lumière", "18 rue du Moulin, Rennes", "ventes@example.com")], [("Kemasan Bali Jaya", "Jl. Pelabuhan 4, Denpasar", "order@example.com"), ("Kopi Pagi Roastery", "Jl. Kawi 18, Malang", "sales@example.com")])[l]
        R = [("PO-001", 0, D(2026, 12, 1), D(2026, 12, 8)), ("PO-002", 1, D(2026, 12, 14), D(2026, 12, 21)), ("PO-003", 0, D(2026, 12, 28), D(2027, 1, 5))]
        it = tr(["Boxes 30 x 20", "Tape, 6 rolls", "Coffee beans 1 kg", "Paper cups, 1000"], ["Cartons 30 x 20", "Adhésif, 6 rouleaux", "Café en grains 1 kg", "Gobelets, 1000"], ["Kardus 30 x 20", "Lakban, 6 rol", "Biji kopi 1 kg", "Gelas kertas, 1000"])[l]
        LN = [("PO-001", it[0], 200, 0.6, 200), ("PO-001", it[1], 4, 9, 4), ("PO-002", it[2], 20, 18, 12), ("PO-003", it[3], 3, 62, None)]
        st = tr(["Received", "Part received", "Late", "Ordered", "No lines"], ["Reçue", "Reçue en partie", "En retard", "Commandée", "Sans lignes"], ["Diterima", "Diterima sebagian", "Terlambat", "Dipesan", "Belum ada rincian"])[l]
    else:
        P = tr([("Hill Street Bakery", "12 Hill Street", "owner@example.com"), ("Marlow Joinery", "3 Yard Close", "office@example.com")], [("Boulangerie du Pont", "12 rue du Pont, Lyon", "contact@example.com"), ("Menuiserie Marlot", "3 impasse des Ateliers, Lille", "bureau@example.com")], [("Toko Roti Melati", "Jl. Melati 12, Bandung", "toko@example.com"), ("Mebel Jati Makmur", "Jl. Raya 3, Jepara", "kantor@example.com")])[l]
        R = [("Q-001", 0, D(2026, 11, 20), 30, 0), ("Q-002", 1, D(2026, 12, 10), 30, None), ("Q-003", 0, D(2026, 12, 28), 30, None), ("Q-004", 1, D(2026, 11, 5), 30, 1)]
        it = tr(["Repaint shop front", "Paint and materials", "Oak shelves", "Fitting, half day"], ["Peinture de la devanture", "Peinture et fournitures", "Étagères en chêne", "Pose, demi-journée"], ["Cat ulang etalase", "Cat dan bahan", "Rak kayu jati", "Pemasangan, setengah hari"])[l]
        LN = [("Q-001", it[0], 2, 420, None), ("Q-001", it[1], 1, 180, None), ("Q-002", it[2], 6, 95, None), ("Q-002", it[3], 1, 210, None), ("Q-003", it[2], 2, 95, None), ("Q-004", it[3], 3, 210, None)]
        st = tr(["Accepted", "Refused", "Expired", "Follow up", "Sent"], ["Accepté", "Refusé", "Expiré", "À relancer", "Envoyé"], ["Diterima", "Ditolak", "Kedaluwarsa", "Perlu ditindaklanjuti", "Terkirim"])[l]
    NR, NL, NP = 300, 900, 150
    rl, ll, pl = FIRST + NR - 1, FIRST + NL - 1, FIRST + NP - 1
    price = lambda x: round(x * k, 2)
    col = lambda sh, c, end: f"'{sh}'!${c}${FIRST}:${c}${end}"
    num = tr("Number", "Numéro", "Nomor")[l]
    # register
    r_ = Sheet(n_r, (tr("Purchase orders", "Bons de commande", "Daftar purchase order") if po else tr("Quotes sent", "Devis envoyés", "Daftar penawaran harga"))[l], WHITE[l], [12, 28, 13, 14, 11, 15, 15, 14, 18])
    base = [num, who, "Date" if l != "id" else "Tanggal"]
    head = base + ((tr(["Expected on", "Tax rate", "Total ex tax", "Total incl. tax", "Received", "Status"], ["Livraison prévue", "TVA", "Total HT", "Total TTC", "Reçu", "Statut"], ["Perkiraan tiba", "PPN", "Total sebelum PPN", "Total dengan PPN", "Sudah diterima", "Status"]) if po else tr(["Valid (days)", "Tax rate", "Total ex tax", "Total incl. tax", "Answer", "Status"], ["Validité (jours)", "TVA", "Total HT", "Total TTC", "Réponse", "Statut"], ["Berlaku (hari)", "PPN", "Total sebelum PPN", "Total dengan PPN", "Jawaban", "Status"]))[l])
    r_.head(head)
    out, vals = [], []
    for i in range(NR):
        r, d = FIRST + i, R[i] if i < len(R) else None
        net = sum(q_ * price(p) for a, _, q_, p, _ in LN if d and a == d[0])
        r_.put(f"A{r}", d[0] if d else None, "text")
        r_.put(f"B{r}", P[d[1]][0] if d else None, "text")
        r_.put(f"C{r}", d[2] if d else None, "date")
        r_.put(f"D{r}", d[3] if d else None, "date" if po else "num")
        r_.put(f"E{r}", tax if d else None, "pct")
        w = lambda f: f'IF($A{r}="","",{f})'
        r_.put(f"F{r}", net if d else "", "cmoney", w(f"SUMIFS({col(n_l, 'F', ll)},{col(n_l, 'A', ll)},$A{r})"))
        r_.put(f"G{r}", round(net * (1 + tax), 2) if d else "", "cmoney", w(f"ROUND(F{r}*(1+E{r}),2)"))
        if po:
            qty = sum(x[2] for x in LN if d and x[0] == d[0])
            got = sum(x[4] or 0 for x in LN if d and x[0] == d[0])
            state = "" if not d else st[0] if got >= qty else st[1] if got else st[2] if BUILD_DAY > d[3] else st[3]
            ordered = f"SUMIFS({col(n_l, 'C', ll)},{col(n_l, 'A', ll)},$A{r})"
            r_.put(f"H{r}", got / qty if d else "", "cpct", w(f'IF({ordered}=0,0,SUMIFS({col(n_l, "E", ll)},{col(n_l, "A", ll)},$A{r})/{ordered})'))
            r_.put(f"I{r}", state, "ctext", w(f'IF(F{r}=0,"{st[4]}",IF(H{r}>=1,"{st[0]}",IF(H{r}>0,"{st[1]}",IF(AND(D{r}<>"",TODAY()>D{r}),"{st[2]}","{st[3]}"))))'))
        else:
            age = (BUILD_DAY - d[2]).days if d else 0
            state = "" if not d else st[d[4]] if d[4] is not None else st[2] if age > d[3] else st[3] if age >= 7 else st[4]
            r_.put(f"H{r}", st[d[4]] if d and d[4] is not None else None, "text")
            r_.put(f"I{r}", state, "ctext", w(f'IF(H{r}<>"",H{r},IF(TODAY()>C{r}+D{r},"{st[2]}",IF(TODAY()-C{r}>=7,"{st[3]}","{st[4]}")))'))
        if d:
            vals.append((state, net))
            out.append([d[0], P[d[1]][0], show(d[2], l), show(d[3], l), show(net, l, "money"), show(round(net * (1 + tax), 2), l, "money"), state])
    r_.options(f"B{FIRST}:B{rl}", col(n_p, "A", pl))
    if not po:
        r_.options(f"H{FIRST}:H{rl}", st[:2])
    for a, c in (((0, GREEN), (1, AMBER), (2, RED)) if po else ((0, GREEN), (1, RED), (2, RED), (3, AMBER))):
        r_.colour(f"I{FIRST}:I{rl}", f'$I{FIRST}="{st[a]}"', c)
    # lines
    s = Sheet(n_l, tr("One line per item", "Une ligne par article", "Satu baris per barang")[l], WHITE[l], [12, 40, 11, 14, 14, 15, 14])
    ex = tr("Received (qty)", "Quantité reçue", "Jumlah diterima")[l] if po else tr("Unit", "Unité", "Satuan")[l]
    s.head([num, tr("Description", "Désignation", "Uraian")[l], tr("Quantity", "Quantité", "Jumlah")[l], tr("Unit price ex tax", "Prix unitaire HT", "Harga satuan")[l], ex, tr("Line total", "Total de la ligne", "Total baris")[l], tr("Key", "Clé", "Kunci")[l]])
    seen = {}
    for i in range(NL):
        r, d = FIRST + i, LN[i] if i < len(LN) else None
        if d:
            seen[d[0]] = seen.get(d[0], 0) + 1
        for c, v, sty in zip("ABCDE", (d[0], d[1], d[2], price(d[3]), d[4]) if d else (None,) * 5, ("text", "text", "num", "money", "num" if po else "text")):
            s.put(f"{c}{r}", v, sty)
        s.put(f"F{r}", d[2] * price(d[3]) if d else "", "cmoney", f'IF($A{r}="","",ROUND(C{r}*D{r},2))')
        s.put(f"G{r}", f"{d[0]}#{seen[d[0]]}" if d else "", "ctext", f'IF($A{r}="","",$A{r}&"#"&COUNTIF($A${FIRST}:$A{r},$A{r}))')
    s.options(f"A{FIRST}:A{ll}", col(n_r, "A", rl))
    # partners
    p = Sheet(n_p, n_p, WHITE[l], [32, 44, 32, 18])
    p.head([who, tr("Address", "Adresse", "Alamat")[l], "E-mail" if l != "en" else "Email", (tr("Ordered so far (ex tax)", "Commandé à ce jour (HT)", "Total dipesan") if po else tr("Quoted so far (ex tax)", "Total des devis (HT)", "Total ditawarkan"))[l]])
    for i in range(NP):
        r, d = FIRST + i, P[i] if i < len(P) else None
        for c, v in zip("ABC", d or (None,) * 3):
            p.put(f"{c}{r}", v, "text")
        p.put(f"D{r}", sum(net for (state, net), x in zip(vals, R) if x[1] == i) if d else "", "cmoney", f'IF($A{r}="","",SUMIFS({col(n_r, "F", rl)},{col(n_r, "B", rl)},$A{r}))')
    # the page to print
    f = Sheet(n_f, (tr("PURCHASE ORDER", "BON DE COMMANDE", "PURCHASE ORDER") if po else tr("QUOTE", "DEVIS", "PENAWARAN HARGA"))[l], tr("Choose the number in B4: the rest fills in. Type your company once on the right, then print or save as PDF.", "Choisissez le numéro en B4 : le reste se remplit. Tapez votre entreprise une fois à droite, puis imprimez ou enregistrez en PDF.", "Pilih nomor di B4: sisanya terisi. Isi data perusahaan sekali di kanan, lalu cetak atau simpan sebagai PDF.")[l], [40, 26, 16, 34], freeze=False)
    doc = R[0]
    get = lambda c: f"IFERROR(INDEX({col(n_r, c, rl)},MATCH($B$4,{col(n_r, 'A', rl)},0)),\"\")"
    pget = lambda c: f"IFERROR(INDEX({col(n_p, c, pl)},MATCH($B$6,{col(n_p, 'A', pl)},0))&\"\",\"\")"
    f.put("A4", num, "ctext"); f.put("B4", doc[0], "text")
    f.options("B4", col(n_r, "A", rl))
    end = doc[3] if po else doc[2] + dt.timedelta(doc[3])
    for r, a, v, fm, sty in ((5, base[2], doc[2], get("C"), "cdate"), (6, who, P[doc[1]][0], f"IFERROR(INDEX({col(n_r, 'B', rl)},MATCH($B$4,{col(n_r, 'A', rl)},0))&\"\",\"\")", "ctext"), (7, p_ad := tr("Address", "Adresse", "Alamat")[l], P[doc[1]][1], pget("B"), "ctext"),
                             (8, (tr("Deliver by", "À livrer avant le", "Kirim sebelum") if po else tr("Valid until", "Valable jusqu'au", "Berlaku sampai"))[l], end, get("D") if po else f'IFERROR(B5+INDEX({col(n_r, "D", rl)},MATCH($B$4,{col(n_r, "A", rl)},0)),"")', "cdate")):
        f.put(f"A{r}", a, "ctext"); f.put(f"B{r}", v, sty, fm)
    for r, v in zip(range(4, 9), tr(["Your company", "Address", "Phone, email", "Company number", "Tax number"], ["Votre entreprise", "Adresse", "Téléphone, e-mail", "SIRET", "Numéro de TVA"], ["Nama perusahaan", "Alamat", "Telepon, email", "NIB", "NPWP"])[l]):
        f.put(f"D{r}", v, "text")
    for c, h in zip("ABCD", [tr("Description", "Désignation", "Uraian")[l], tr("Quantity", "Quantité", "Jumlah")[l], tr("Unit price ex tax", "Prix unitaire HT", "Harga satuan")[l], tr("Line total", "Total de la ligne", "Total baris")[l]]):
        f.put(f"{c}10", h, "head")
    mine = [x for x in LN if x[0] == doc[0]]
    for n in range(1, 21):
        r, d = 10 + n, mine[n - 1] if n <= len(mine) else None
        for c, src, v, sty in zip("ABCD", "BCDF", (d[1], d[2], price(d[3]), d[2] * price(d[3])) if d else ("",) * 4, ("ctext", "cnum", "cmoney", "cmoney")):
            f.put(f"{c}{r}", v, sty, f"IFERROR(INDEX({col(n_l, src, ll)},MATCH($B$4&\"#{n}\",{col(n_l, 'G', ll)},0)),\"\")")
    net = sum(d[2] * price(d[3]) for d in mine)
    for r, a, v, fm in ((31, head[5], net, "SUM(D11:D30)"), (32, head[4], round(net * tax, 2), f"ROUND(D31*IFERROR(INDEX({col(n_r, 'E', rl)},MATCH($B$4,{col(n_r, 'A', rl)},0)),0),2)"), (33, head[6], round(net * (1 + tax), 2), "D31+D32")):
        f.put(f"C{r}", a, "ctext"); f.put(f"D{r}", v, "cmoney", fm)
    f.put("A35", (tr("Delivery address and instructions", "Adresse et consignes de livraison", "Alamat dan catatan pengiriman") if po else tr("Payment terms and deposit", "Conditions de paiement et acompte", "Syarat pembayaran dan uang muka"))[l], "text")
    f.put("A37", (tr("Approved by, date", "Validé par, le", "Disetujui oleh, tanggal") if po else tr("Accepted by the customer, date and signature", "Bon pour accord, date et signature", "Disetujui pelanggan, tanggal dan tanda tangan"))[l], "text")
    f.heights[35] = f.heights[37] = 40
    sheets = [f, r_, s, p]
    if not po:
        m = Sheet(tr("Summary", "Synthèse", "Ringkasan")[l], tr("How many quotes you win", "Combien de devis sont acceptés", "Berapa penawaran yang diterima")[l], tr("Calculated from Quotes.", "Calculé depuis la feuille Devis.", "Dihitung dari sheet Penawaran.")[l], [36, 14, 18], freeze=False)
        m.head(tr(["Status", "Quotes", "Total ex tax"], ["Statut", "Devis", "Total HT"], ["Status", "Penawaran", "Total sebelum PPN"])[l])
        for i, x in enumerate(st):
            m.put(f"A{5 + i}", x, "ctext")
            m.put(f"B{5 + i}", sum(a == x for a, _ in vals), "cnum", f'COUNTIF({col(n_r, "I", rl)},A{5 + i})')
            m.put(f"C{5 + i}", sum(b for a, b in vals if a == x), "cmoney", f'SUMIFS({col(n_r, "F", rl)},{col(n_r, "I", rl)},A{5 + i})')
        m.put("A11", tr("Won, out of quotes with an answer", "Acceptés, sur les devis qui ont une réponse", "Diterima, dari yang sudah dijawab")[l], "ctext")
        m.put("B11", 0.5, "cpct", 'IF(B5+B6=0,"",B5/(B5+B6))')
        sheets.append(m)
    lines = (tr(["Add the supplier once on Suppliers.", "On Orders, give each order a new number, a supplier, a date and the expected delivery.", "On Lines, add one line per item with the same number.", "On Order to print, choose the number, then print or save as PDF. One order can print up to 20 lines.", "When goods arrive, type the quantity received on Lines. Late and part-received orders show up on their own."],
                ["Ajoutez une fois le fournisseur dans Fournisseurs.", "Dans Commandes, donnez à chaque commande un numéro nouveau, un fournisseur, une date et la livraison prévue.", "Dans Lignes, ajoutez une ligne par article avec le même numéro.", "Dans Bon à imprimer, choisissez le numéro, puis imprimez ou enregistrez en PDF. Un bon affiche jusqu'à 20 lignes.", "À la livraison, tapez la quantité reçue dans Lignes. Les retards et les livraisons partielles s'affichent seuls."],
                ["Tambah pemasok satu kali di sheet Pemasok.", "Di Daftar PO, beri setiap PO nomor baru, pemasok, tanggal, dan perkiraan tiba.", "Di Rincian, tambah satu baris per barang dengan nomor yang sama.", "Di PO siap cetak, pilih nomornya, lalu cetak atau simpan sebagai PDF. Satu PO memuat sampai 20 baris.", "Saat barang datang, isi jumlah diterima di Rincian. PO terlambat atau diterima sebagian terlihat otomatis."]) if po else
             tr(["Add the customer once on Customers.", "On Quotes, give each quote a new number, a customer, a date and how long it is valid.", "On Lines, add one line per item or task with the same number.", "On Quote to print, choose the number, then print or save as PDF. One quote can print up to 20 lines.", "When the customer answers, choose Accepted or Refused. After 7 days without an answer, the quote says Follow up."],
                ["Ajoutez une fois le client dans Clients.", "Dans Devis, donnez à chaque devis un numéro nouveau, un client, une date et une durée de validité.", "Dans Lignes, ajoutez une ligne par article ou tâche avec le même numéro.", "Dans Devis à imprimer, choisissez le numéro, puis imprimez ou enregistrez en PDF. Un devis affiche jusqu'à 20 lignes.", "Quand le client répond, choisissez Accepté ou Refusé. Après 7 jours sans réponse, le devis passe à relancer."],
                ["Tambah pelanggan satu kali di sheet Pelanggan.", "Di Penawaran, beri setiap penawaran nomor baru, pelanggan, tanggal, dan masa berlaku.", "Di Rincian, tambah satu baris per barang atau pekerjaan dengan nomor yang sama.", "Di Penawaran siap cetak, pilih nomornya, lalu cetak atau simpan sebagai PDF. Satu penawaran memuat sampai 20 baris.", "Saat pelanggan menjawab, pilih Diterima atau Ditolak. Setelah 7 hari tanpa jawaban, statusnya berubah."]))[l]
    save(file, [*sheets, help_sheet(l, lines, page, "custom-inventory-system" if po else "custom-crm")])
    preview(page, l, file, [x.name for x in sheets] + [HELP[l]], n_r, [head[i] for i in (0, 1, 2, 3, 5, 6, 8)], out, 6)


# ── 8. Timesheet ────────────────────────────────────────────────────────────
def timesheet(l):
    file = tr("timesheet-template.xlsx", "suivi-des-heures-excel.xlsx", "template-timesheet-karyawan.xlsx")[l]
    n_e, n_p, n_j, n_m = tr("Hours", "Heures", "Jam kerja")[l], tr("People", "Équipe", "Karyawan")[l], tr("Projects", "Projets", "Proyek")[l], tr("Months", "Mois", "Bulanan")[l]
    t = dt.time
    who = tr([("Alex", 32), ("Sam", 28)], [("Alex", 32), ("Sam", 28)], [("Ayu", 35000), ("Bagus", 30000)])[l]
    pj = tr([("Hill Street shop", 40), ("Marlow kitchen", 24), ("Office", 0)], [("Boutique du Pont", 40), ("Cuisine Marlot", 24), ("Bureau", 0)], [("Toko Melati", 40), ("Dapur Makmur", 24), ("Kantor", 0)])[l]
    E = [(D(2026, 12, 14), 0, 0, t(8), t(17), 60), (D(2026, 12, 14), 1, 0, t(8), t(16, 30), 30), (D(2026, 12, 15), 0, 1, t(8), t(12), 0), (D(2026, 12, 15), 0, 2, t(13), t(17), 0), (D(2026, 12, 16), 1, 1, t(20), t(2), 30)]
    NE, NP, NJ = 2500, 40, 60
    el, pl, jl = FIRST + NE - 1, FIRST + NP - 1, FIRST + NJ - 1
    s = Sheet(n_e, tr("Hours worked, one line per period", "Heures travaillées, une ligne par période", "Jam kerja, satu baris per periode")[l], WHITE[l], [13, 20, 28, 10, 10, 13, 11, 40])
    head = tr(["Date", "Name", "Project", "Start", "End", "Break (min)", "Hours", "What was done"], ["Date", "Nom", "Projet", "Début", "Fin", "Pause (min)", "Heures", "Travail effectué"], ["Tanggal", "Nama", "Proyek", "Mulai", "Selesai", "Istirahat (menit)", "Jam", "Pekerjaan"])[l]
    s.head(head)
    done, out = [], []
    for i in range(NE):
        r, d = FIRST + i, E[i] if i < len(E) else None
        h = ((d[4].hour * 60 + d[4].minute - d[3].hour * 60 - d[3].minute) % 1440 - d[5]) / 60 if d else ""
        for c, v, sty in zip("ABCDEF", (d[0], who[d[1]][0], pj[d[2]][0], d[3], d[4], d[5]) if d else (None,) * 6, ("date", "text", "text", "time", "time", "num")):
            s.put(f"{c}{r}", v, sty)
        s.put(f"G{r}", h, "cnum", f'IF(OR(D{r}="",E{r}=""),"",ROUND(IF(E{r}<D{r},E{r}+1-D{r},E{r}-D{r})*24-F{r}/60,2))')
        s.put(f"H{r}", None, "text")
        if d:
            done.append((d, h))
            out.append([show(d[0], l), who[d[1]][0], pj[d[2]][0], show(d[3], l), show(d[4], l), str(d[5]), show(h, l, "money")])
    s.options(f"B{FIRST}:B{el}", f"'{n_p}'!$A${FIRST}:$A${pl}")
    s.options(f"C{FIRST}:C{el}", f"'{n_j}'!$A${FIRST}:$A${jl}")
    A, B, C, G = (f"'{n_e}'!${c}${FIRST}:${c}${el}" for c in "ABCG")
    p = Sheet(n_p, tr("People and what an hour costs", "Équipe et coût d'une heure", "Karyawan dan biaya per jam")[l], WHITE[l], [28, 20, 18, 18])
    p.head(tr(["Name", "Cost per hour", "Hours, all time", "Cost, all time"], ["Nom", "Coût d'une heure", "Heures au total", "Coût total"], ["Nama", "Biaya per jam", "Total jam", "Total biaya"])[l])
    for i in range(NP):
        r, d = FIRST + i, who[i] if i < len(who) else None
        hh = sum(h for e, h in done if e[1] == i)
        p.put(f"A{r}", d[0] if d else None, "text"); p.put(f"B{r}", d[1] if d else None, "money")
        p.put(f"C{r}", hh if d else "", "cnum", f'IF($A{r}="","",SUMIFS({G},{B},$A{r}))')
        p.put(f"D{r}", hh * d[1] if d else "", "cmoney", f'IF($A{r}="","",C{r}*B{r})')
    j = Sheet(n_j, tr("Hours planned and used by project", "Heures prévues et passées par projet", "Jam rencana dan terpakai per proyek")[l], WHITE[l], [34, 16, 14, 16, 16])
    j.head(tr(["Project", "Hours planned", "Hours used", "Hours left", "Used"], ["Projet", "Heures prévues", "Heures passées", "Heures restantes", "Consommé"], ["Proyek", "Jam rencana", "Jam terpakai", "Sisa jam", "Terpakai"])[l])
    for i in range(NJ):
        r, d = FIRST + i, pj[i] if i < len(pj) else None
        hh = sum(h for e, h in done if e[2] == i)
        j.put(f"A{r}", d[0] if d else None, "text"); j.put(f"B{r}", (d[1] or None) if d else None, "num")
        j.put(f"C{r}", hh if d else "", "cnum", f'IF($A{r}="","",SUMIFS({G},{C},$A{r}))')
        ok = f'OR($A{r}="",SUM(B{r})=0)'
        j.put(f"D{r}", d[1] - hh if d and d[1] else "", "cnum", f'IF({ok},"",B{r}-C{r})')
        j.put(f"E{r}", hh / d[1] if d and d[1] else "", "cpct", f'IF({ok},"",C{r}/B{r})')
    j.colour(f"E{FIRST}:E{jl}", f'AND(E{FIRST}<>"",SUM(E{FIRST})>1)', RED)
    j.colour(f"E{FIRST}:E{jl}", f'AND(E{FIRST}<>"",SUM(E{FIRST})>=0.8)', AMBER)
    m = Sheet(n_m, tr("Hours per person and month", "Heures par personne et par mois", "Jam per orang dan bulan")[l], tr("Type the year in B3. Everything else is calculated.", "Tapez l'année en B3. Le reste se calcule.", "Ketik tahun di B3. Sisanya dihitung otomatis.")[l], [26] + [11] * 12 + [12])
    m.put("A3", tr("Year", "Année", "Tahun")[l], "ctext"); m.put("B3", 2026, "num")
    m.head([tr("Name", "Nom", "Nama")[l]] + [x.capitalize() for x in MONTHS[l]] + [tr("Year", "Année", "Setahun")[l]])
    for i in range(NP):
        r, d = FIRST + i, who[i] if i < len(who) else None
        m.put(f"A{r}", d[0] if d else "", "ctext", f"IF('{n_p}'!A{r}=\"\",\"\",'{n_p}'!A{r})")
        for k in range(12):
            hh = sum(h for e, h in done if e[1] == i and e[0].month == k + 1)
            m.put(f"{L(1 + k)}{r}", hh if d else "", "cnum", f'IF($A{r}="","",SUMIFS({G},{B},$A{r},{A},">="&DATE($B$3,{k + 1},1),{A},"<"&DATE($B$3,{k + 2},1)))')
        m.put(f"N{r}", sum(h for e, h in done if e[1] == i) if d else "", "cnum", f'IF($A{r}="","",SUM(B{r}:M{r}))')
    lines = tr(["Add your people and projects once. Planned hours are optional.", "On Hours, add one line per period worked. If someone changes project after lunch, use two lines.", "Work that ends after midnight is counted correctly.", "On Projects, orange means 80% of the planned hours are used, red means more than planned.", "The file adds up hours. It does not work out overtime pay or legal rest: ask your accountant."],
               ["Ajoutez une fois votre équipe et vos projets. Les heures prévues sont facultatives.", "Dans Heures, ajoutez une ligne par période. Si quelqu'un change de projet après le déjeuner, faites deux lignes.", "Un travail qui finit après minuit est compté correctement.", "Dans Projets, orange signifie que 80 % des heures prévues sont passées, rouge que le prévu est dépassé.", "Le fichier additionne des heures. Il ne calcule ni les majorations ni les repos obligatoires : demandez à votre comptable."],
               ["Tambah karyawan dan proyek satu kali. Jam rencana boleh dikosongkan.", "Di Jam kerja, tambah satu baris per periode. Kalau pindah proyek setelah makan siang, pakai dua baris.", "Pekerjaan yang selesai lewat tengah malam tetap dihitung benar.", "Di Proyek, oranye berarti 80% jam rencana terpakai, merah berarti sudah lewat.", "File ini menjumlahkan jam. Upah lembur dan aturan istirahat tidak dihitung: tanyakan ke bagian HR atau akuntan."])[l]
    save(file, [s, j, p, m, help_sheet(l, lines, "timesheet-template", "custom-scheduling-system")])
    preview("timesheet-template", l, file, [n_e, n_j, n_p, n_m, HELP[l]], n_e, head[:7], out, -1)


# ── 9. Job costs and schedule ───────────────────────────────────────────────
def jobs(l):
    file = tr("job-cost-tracker-template.xlsx", "suivi-de-chantier-excel.xlsx", "template-laporan-proyek.xlsx")[l]
    n_j, n_c, n_t, n_g = tr("Jobs", "Chantiers", "Proyek")[l], tr("Costs", "Dépenses", "Biaya")[l], tr("Tasks", "Tâches", "Pekerjaan")[l], tr("Schedule", "Planning", "Jadwal")[l]
    k = tr(1, 1, 10000)[l]
    cat = tr(["Materials", "Labour", "Subcontractor", "Equipment hire", "Other"], ["Matériaux", "Main-d'œuvre", "Sous-traitance", "Location de matériel", "Divers"], ["Material", "Tenaga kerja", "Subkontraktor", "Sewa alat", "Lain-lain"])[l]
    J = tr([("J-01", "Shop front, Hill Street", "Hill Street Bakery", 14000, 9500), ("J-02", "Kitchen, Marlow", "Marlow Joinery", 8600, 6000)], [("C-01", "Devanture rue du Pont", "Boulangerie du Pont", 14000, 9500), ("C-02", "Cuisine Marlot", "Menuiserie Marlot", 8600, 6000)], [("P-01", "Renovasi toko Melati", "Toko Roti Melati", 14000, 9500), ("P-02", "Dapur Makmur", "Mebel Jati Makmur", 8600, 6000)])[l]
    C = [(D(2026, 12, 2), 0, 0, 3100), (D(2026, 12, 11), 0, 1, 2400), (D(2026, 12, 18), 0, 2, 900), (D(2026, 12, 16), 1, 0, 2900), (D(2026, 12, 22), 1, 1, 1500)]
    tn = tr(["Remove old front", "Frame and glass", "Paint and sign", "Strip out", "Units and worktop"], ["Dépose de l'ancienne devanture", "Structure et vitrage", "Peinture et enseigne", "Démontage", "Meubles et plan de travail"], ["Bongkar etalase lama", "Rangka dan kaca", "Cat dan papan nama", "Bongkar dapur lama", "Kabinet dan meja"])[l]
    T = [(0, tn[0], "Alex", D(2026, 12, 1), 3, 1), (0, tn[1], "Sam", D(2026, 12, 7), 10, 1), (0, tn[2], "Alex", D(2027, 1, 4), 7, 0), (1, tn[3], "Sam", D(2026, 12, 14), 3, 1), (1, tn[4], "Alex", D(2026, 12, 17), 7, 0.5)]

    def workday(a, n):  # last day of n working days starting on a, weekends skipped
        while a.weekday() > 4:
            a += dt.timedelta(1)
        while n > 1:
            a += dt.timedelta(1)
            if a.weekday() < 5:
                n -= 1
        return a
    NJ, NC, NT = 60, 1500, 400
    jl, cl, tl = FIRST + NJ - 1, FIRST + NC - 1, FIRST + NT - 1
    st = tr(["Over budget", "Will go over", "On budget", "Not started"], ["Budget dépassé", "Va dépasser", "Dans le budget", "Pas commencé"], ["Lewat anggaran", "Akan lewat", "Sesuai anggaran", "Belum mulai"])[l]
    s = Sheet(n_j, tr("Jobs: planned, spent and expected margin", "Chantiers : prévu, dépensé et marge attendue", "Proyek: rencana, terpakai, dan perkiraan margin")[l], WHITE[l], [10, 32, 26, 15, 15, 15, 11, 18, 18, 18])
    head = tr(["Code", "Job", "Customer", "Price ex tax", "Planned cost", "Spent", "Done", "Expected final cost", "Expected margin", "Status"], ["Code", "Chantier", "Client", "Prix HT", "Coût prévu", "Dépensé", "Avancement", "Coût final estimé", "Marge estimée", "Statut"], ["Kode", "Proyek", "Pelanggan", "Nilai kontrak", "Anggaran biaya", "Terpakai", "Progres", "Perkiraan biaya akhir", "Perkiraan margin", "Status"])[l]
    s.head(head)
    out = []
    for i in range(NJ):
        r, d = FIRST + i, J[i] if i < len(J) else None
        for c, v, sty in zip("ABCDE", (*d[:3], d[3] * k, d[4] * k) if d else (None,) * 5, ("text", "text", "text", "money", "money")):
            s.put(f"{c}{r}", v, sty)
        if d:
            spent = sum(x[3] * k for x in C if x[1] == i)
            days = sum(x[4] for x in T if x[0] == i)
            pc = sum(x[4] * x[5] for x in T if x[0] == i) / days
            final = spent / pc
            v = (spent, pc, final, d[3] * k - final, st[0] if spent > d[4] * k else st[1] if final > d[4] * k else st[2])
            out.append([d[0], d[1], show(d[3] * k, l, "money"), show(d[4] * k, l, "money"), show(spent, l, "money"), f"{round(pc * 100)}{' %' if l == 'fr' else '%'}", show(round(v[3], 2), l, "money"), v[4]])
        else:
            v = ("",) * 5
        w = lambda f: f'IF($A{r}="","",{f})'
        tc = lambda c: f"'{n_t}'!${c}${FIRST}:${c}${tl}"
        s.put(f"F{r}", v[0], "cmoney", w(f"SUMIFS('{n_c}'!$F${FIRST}:$F${cl},'{n_c}'!$B${FIRST}:$B${cl},$A{r})"))
        s.put(f"G{r}", v[1], "cpct", w(f"IF(SUMIFS({tc('E')},{tc('A')},$A{r})=0,0,SUMIFS({tc('H')},{tc('A')},$A{r})/SUMIFS({tc('E')},{tc('A')},$A{r}))"))
        s.put(f"H{r}", v[2], "cmoney", w(f"IF(G{r}=0,MAX(E{r},F{r}),F{r}/G{r})"))
        s.put(f"I{r}", v[3], "cmoney", w(f"D{r}-H{r}"))
        s.put(f"J{r}", v[4], "ctext", w(f'IF(F{r}>E{r},"{st[0]}",IF(G{r}=0,"{st[3]}",IF(H{r}>E{r},"{st[1]}","{st[2]}")))'))
    for a, c in ((0, RED), (1, AMBER), (2, GREEN)):
        s.colour(f"J{FIRST}:J{jl}", f'$J{FIRST}="{st[a]}"', c)
    c_ = Sheet(n_c, tr("Every cost, on the day it happens", "Chaque dépense, le jour même", "Setiap biaya, di hari yang sama")[l], WHITE[l], [13, 10, 22, 26, 36, 15])
    c_.head(tr(["Date", "Job", "Category", "Supplier or person", "Details", "Amount ex tax"], ["Date", "Chantier", "Catégorie", "Fournisseur ou personne", "Détail", "Montant HT"], ["Tanggal", "Proyek", "Kategori", "Pemasok atau orang", "Keterangan", "Jumlah"])[l])
    for i in range(NC):
        r, d = FIRST + i, C[i] if i < len(C) else None
        for c, v, sty in zip("ABCDEF", (d[0], J[d[1]][0], cat[d[2]], None, None, d[3] * k) if d else (None,) * 6, ("date", "text", "text", "text", "text", "money")):
            c_.put(f"{c}{r}", v, sty)
    code = f"'{n_j}'!$A${FIRST}:$A${jl}"
    c_.options(f"B{FIRST}:B{cl}", code)
    c_.options(f"C{FIRST}:C{cl}", cat)
    ts = tr(["Done", "Late", "In progress", "Upcoming"], ["Terminé", "En retard", "En cours", "À venir"], ["Selesai", "Terlambat", "Berjalan", "Akan datang"])[l]
    t = Sheet(n_t, tr("Tasks of each job", "Tâches de chaque chantier", "Pekerjaan setiap proyek")[l], WHITE[l], [10, 34, 18, 13, 14, 11, 13, 13, 16])
    t.head(tr(["Job", "Task", "Who", "Start", "Working days", "Done", "End", "Days done", "Status"], ["Chantier", "Tâche", "Qui", "Début", "Jours ouvrés", "Avancement", "Fin", "Jours faits", "Statut"], ["Proyek", "Pekerjaan", "Siapa", "Mulai", "Hari kerja", "Progres", "Selesai", "Hari tercapai", "Status"])[l])
    ends = []
    for i in range(NT):
        r, d = FIRST + i, T[i] if i < len(T) else None
        e = workday(d[3], d[4]) if d else ""
        ends.append(e)
        for c, v, sty in zip("ABCDEF", (J[d[0]][0], *d[1:]) if d else (None,) * 6, ("text", "text", "text", "date", "num", "pct")):
            t.put(f"{c}{r}", v, sty)
        none = f'OR(D{r}="",E{r}="")'
        t.put(f"G{r}", e, "cdate", f'IF({none},"",WORKDAY(D{r}-1,E{r}))')
        t.put(f"H{r}", d[4] * d[5] if d else "", "cnum", f'IF({none},"",E{r}*F{r})')
        v = "" if not d else ts[0] if d[5] >= 1 else ts[1] if BUILD_DAY > e else ts[2] if BUILD_DAY >= d[3] else ts[3]
        t.put(f"I{r}", v, "ctext", f'IF({none},"",IF(F{r}>=1,"{ts[0]}",IF(TODAY()>G{r},"{ts[1]}",IF(TODAY()>=D{r},"{ts[2]}","{ts[3]}"))))')
    t.options(f"A{FIRST}:A{tl}", code)
    for a, c in ((0, GREEN), (1, RED), (2, AMBER)):
        t.colour(f"I{FIRST}:I{tl}", f'$I{FIRST}="{ts[a]}"', c)
    g = Sheet(n_g, tr("Schedule, one column per week", "Planning, une colonne par semaine", "Jadwal, satu kolom per minggu")[l], tr("Type a Monday in B3. The first 80 tasks are shown over 20 weeks.", "Tapez un lundi en B3. Les 80 premières tâches s'affichent sur 20 semaines.", "Ketik tanggal hari Senin di B3. 80 pekerjaan pertama tampil selama 20 minggu.")[l], [10, 34, 18] + [6.5] * 20)
    g.put("A3", tr("From", "Du", "Dari")[l], "ctext"); g.put("B3", D(2026, 11, 30), "date")
    for i, h in enumerate([tr("Job", "Chantier", "Proyek")[l], tr("Task", "Tâche", "Pekerjaan")[l], tr("Who", "Qui", "Siapa")[l]]):
        g.put(f"{L(i)}4", h, "head")
    for w in range(20):
        g.put(f"{L(3 + w)}4", D(2026, 11, 30) + dt.timedelta(7 * w), "cday", f"$B$3+{7 * w}")
    for i in range(80):
        r, d = FIRST + i, T[i] if i < len(T) else None
        for c, x in zip("ABC", (J[d[0]][0], d[1], d[2]) if d else ("",) * 3):
            g.put(f"{c}{r}", x, "ctext", f"IF('{n_t}'!{c}{r}=\"\",\"\",'{n_t}'!{c}{r})")
        for w in range(20):
            a = D(2026, 11, 30) + dt.timedelta(7 * w)
            x = "■" if d and d[3] <= a + dt.timedelta(6) and ends[i] >= a else ""
            c = L(3 + w)
            g.put(f"{c}{r}", x, "ctext", f"IF('{n_t}'!$G{r}=\"\",\"\",IF(AND('{n_t}'!$D{r}<={c}$4+6,'{n_t}'!$G{r}>={c}$4),\"■\",\"\"))")
    g.colour(f"D{FIRST}:W{FIRST + 79}", f'D{FIRST}="■"', GREEN)
    lines = tr(["On Jobs, give each job a code, its price and the cost you planned.", "On Costs, add every invoice and every day of labour, with the job code.", "On Tasks, type the start, the working days and how much is done. Weekends are skipped, public holidays are not.", "Expected final cost is what you spent divided by what is done. It is a warning light, not an exact figure.", "On Schedule, type the Monday to start from. The bars follow Tasks."],
               ["Dans Chantiers, donnez à chaque chantier un code, son prix et le coût prévu.", "Dans Dépenses, ajoutez chaque facture et chaque jour de main-d'œuvre, avec le code du chantier.", "Dans Tâches, tapez le début, les jours ouvrés et l'avancement. Les week-ends sont sautés, pas les jours fériés.", "Le coût final estimé est le dépensé divisé par l'avancement. C'est un voyant d'alerte, pas un chiffre exact.", "Dans Planning, tapez le lundi de départ. Les barres suivent les tâches."],
               ["Di Proyek, beri setiap proyek kode, nilai kontrak, dan anggaran biaya.", "Di Biaya, tambah setiap nota dan setiap hari tenaga kerja, dengan kode proyek.", "Di Pekerjaan, isi tanggal mulai, hari kerja, dan progres. Akhir pekan dilewati, hari libur nasional tidak.", "Perkiraan biaya akhir adalah biaya terpakai dibagi progres. Ini lampu peringatan, bukan angka pasti.", "Di Jadwal, ketik hari Senin awal. Batangnya mengikuti sheet Pekerjaan."])[l]
    save(file, [s, c_, t, g, help_sheet(l, lines, "job-cost-tracker-template", "custom-scheduling-system")])
    preview("job-cost-tracker-template", l, file, [n_j, n_c, n_t, n_g, HELP[l]], n_j, [head[i] for i in (0, 1, 3, 4, 5, 6, 8, 9)], out, 7)


# ── 10. Maintenance log ─────────────────────────────────────────────────────
def maintenance(l):
    file = tr("maintenance-log-template.xlsx", "suivi-maintenance-excel.xlsx", "template-jadwal-maintenance.xlsx")[l]
    n_e, n_l = tr("Equipment", "Équipements", "Alat")[l], tr("Log", "Journal", "Catatan")[l]
    ty = tr(["Service", "Repair", "Inspection"], ["Entretien", "Réparation", "Contrôle"], ["Servis", "Perbaikan", "Inspeksi"])[l]
    k = tr(1, 1, 15000)[l]
    E = tr([("V-01", "Van, white", "Yard", 365, 15000), ("M-01", "Compressor", "Workshop", 180, None), ("M-02", "Coffee machine", "Shop", 90, None)], [("V-01", "Fourgon blanc", "Dépôt", 365, 15000), ("M-01", "Compresseur", "Atelier", 180, None), ("M-02", "Machine à café", "Boutique", 90, None)], [("V-01", "Mobil pikap", "Garasi", 180, 10000), ("M-01", "Kompresor", "Bengkel", 180, None), ("M-02", "Mesin kopi", "Toko", 90, None)])[l]
    G = [(D(2026, 3, 9), 0, 0, 48200, 310), (D(2026, 11, 4), 0, 1, 61900 if l != "id" else 56900, 180), (D(2026, 6, 15), 1, 0, None, 95), (D(2026, 10, 12), 2, 0, None, 140)]
    NE, NG = 150, 1500
    el, gl = FIRST + NE - 1, FIRST + NG - 1
    st = tr(["Overdue", "Soon", "OK", "No service yet"], ["En retard", "Bientôt", "OK", "Aucun entretien"], ["Terlambat", "Segera", "OK", "Belum pernah"])[l]
    s = Sheet(n_e, tr("Equipment, vehicles and next service", "Machines, véhicules et prochain entretien", "Alat, kendaraan, dan servis berikutnya")[l], WHITE[l], [10, 28, 20, 14, 16, 14, 14, 14, 16, 16, 15])
    head = tr(["Code", "Equipment", "Place", "Every (days)", "Every (km or hours)", "Last service", "Last reading", "Next service", "Left (km or hours)", "Status", "Cost this year"], ["Code", "Équipement", "Lieu", "Tous les (jours)", "Tous les (km ou heures)", "Dernier entretien", "Dernier relevé", "Prochain entretien", "Reste (km ou heures)", "Statut", "Coût de l'année"], ["Kode", "Alat", "Lokasi", "Setiap (hari)", "Setiap (km atau jam)", "Servis terakhir", "Angka terakhir", "Servis berikutnya", "Sisa (km atau jam)", "Status", "Biaya tahun ini"])[l]
    s.head(head)
    A, B, C, R_, K = (f"'{n_l}'!${c}${FIRST}:${c}${gl}" for c in "ABCDG")
    out = []
    for i in range(NE):
        r, d = FIRST + i, E[i] if i < len(E) else None
        for c, v, sty in zip("ABCDE", d or (None,) * 5, ("text", "text", "text", "num", "num")):
            s.put(f"{c}{r}", v, sty)
        if d:
            mine = [x for x in G if x[1] == i]
            last = max(x[0] for x in mine if x[2] == 0)
            rd = max((x[3] or 0) for x in mine)
            at = max((x[3] or 0) for x in mine if x[2] == 0)
            nxt = last + dt.timedelta(d[3])
            left = at + d[4] - rd if d[4] else ""
            state = st[0] if BUILD_DAY > nxt or (left != "" and left < 0) else st[1] if (nxt - BUILD_DAY).days <= 30 or (left != "" and left < d[4] * 0.1) else st[2]
            v = (last, rd or "", nxt, left, state, sum(x[4] * k for x in mine))
            out.append([d[0], d[1], show(last, l), show(nxt, l), str(left), state, show(v[5], l, "money")])
        else:
            v = ("",) * 6
        s.put(f"F{r}", v[0], "cdate", f'IF($A{r}="","",IF(COUNTIFS({B},$A{r},{C},"{ty[0]}")=0,"",_xlfn.MAXIFS({A},{B},$A{r},{C},"{ty[0]}")))')
        s.put(f"G{r}", v[1], "cnum", f'IF($A{r}="","",IF(COUNTIFS({B},$A{r},{R_},">0")=0,"",_xlfn.MAXIFS({R_},{B},$A{r})))')
        s.put(f"H{r}", v[2], "cdate", f'IF(OR(F{r}="",SUM(D{r})=0),"",F{r}+D{r})')
        s.put(f"I{r}", v[3], "cnum", f'IF(OR(F{r}="",G{r}="",SUM(E{r})=0),"",_xlfn.MAXIFS({R_},{B},$A{r},{C},"{ty[0]}")+E{r}-G{r})')
        s.put(f"J{r}", v[4], "ctext", f'IF($A{r}="","",IF(F{r}="","{st[3]}",IF(OR(AND(H{r}<>"",TODAY()>H{r}),AND(I{r}<>"",SUM(I{r})<0)),"{st[0]}",IF(OR(AND(H{r}<>"",SUM(H{r})-TODAY()<=30),AND(I{r}<>"",SUM(I{r})<SUM(E{r})*0.1)),"{st[1]}","{st[2]}"))))')
        s.put(f"K{r}", v[5], "cmoney", f'IF($A{r}="","",SUMIFS({K},{B},$A{r},{A},">="&DATE(YEAR(TODAY()),1,1)))')
    for a, c in ((0, RED), (1, AMBER), (2, GREEN), (3, AMBER)):
        s.colour(f"J{FIRST}:J{el}", f'$J{FIRST}="{st[a]}"', c)
    g = Sheet(n_l, tr("Every service, repair and inspection", "Chaque entretien, réparation et contrôle", "Setiap servis, perbaikan, dan inspeksi")[l], WHITE[l], [13, 10, 14, 16, 40, 22, 14, 14])
    g.head(tr(["Date", "Code", "Type", "Reading (km or hours)", "What was done", "By", "Cost", "Hours stopped"], ["Date", "Code", "Type", "Relevé (km ou heures)", "Travail effectué", "Par", "Coût", "Heures d'arrêt"], ["Tanggal", "Kode", "Jenis", "Angka (km atau jam)", "Pekerjaan", "Oleh", "Biaya", "Jam berhenti"])[l])
    for i in range(NG):
        r, d = FIRST + i, G[i] if i < len(G) else None
        for c, v, sty in zip("ABCDEFGH", (d[0], E[d[1]][0], ty[d[2]], d[3], None, None, d[4] * k, None) if d else (None,) * 8, ("date", "text", "text", "num", "text", "text", "money", "num")):
            g.put(f"{c}{r}", v, sty)
    g.options(f"B{FIRST}:B{gl}", f"'{n_e}'!$A${FIRST}:$A${el}")
    g.options(f"C{FIRST}:C{gl}", ty)
    lines = tr(["Give each machine or vehicle a code and write it on the machine itself.", "Type how often it needs a service: in days, in km or running hours, or both.", "On Log, add a line for every service, repair and inspection. Add the reading for vehicles and machines with a counter.", "Orange means the service is due within 30 days, or less than 10% of the distance is left. Red means it is late.", "Follow the maker's manual and any legal inspection dates. The file only reminds you."],
               ["Donnez un code à chaque machine ou véhicule et écrivez-le dessus.", "Tapez la fréquence d'entretien : en jours, en km ou heures de marche, ou les deux.", "Dans Journal, ajoutez une ligne par entretien, réparation ou contrôle. Notez le relevé s'il y a un compteur.", "Orange : entretien dans les 30 jours, ou moins de 10 % de la distance restante. Rouge : en retard.", "Suivez la notice du fabricant et les contrôles obligatoires. Le fichier ne fait que rappeler les dates."],
               ["Beri kode untuk setiap mesin atau kendaraan dan tulis di alatnya.", "Isi seberapa sering perlu servis: dalam hari, dalam km atau jam pakai, atau keduanya.", "Di Catatan, tambah satu baris untuk setiap servis, perbaikan, dan inspeksi. Isi angka meteran kalau ada.", "Oranye berarti servis dalam 30 hari, atau sisa jarak kurang dari 10%. Merah berarti terlambat.", "Ikuti buku manual dan jadwal inspeksi wajib. File ini hanya mengingatkan."])[l]
    save(file, [s, g, help_sheet(l, lines, "maintenance-log-template", "custom-inventory-system")])
    preview("maintenance-log-template", l, file, [n_e, n_l, HELP[l]], n_e, [head[i] for i in (0, 1, 5, 7, 8, 9, 10)], out, 5)


# ── 11. Cash-flow forecast ──────────────────────────────────────────────────
def cashflow(l):
    file = tr("cash-flow-forecast-template.xlsx", "plan-de-tresorerie-excel.xlsx", "template-cash-flow.xlsx")[l]
    n_s, n_f = tr("Settings", "Réglages", "Pengaturan")[l], tr("Forecast", "Prévisionnel", "Proyeksi")[l]
    k = tr(1, 1, 10000)[l]
    s = Sheet(n_s, tr("Settings and result", "Réglages et résultat", "Pengaturan dan hasil")[l], tr("Fill in the white cells. The result is read from Forecast.", "Remplissez les cases blanches. Le résultat vient du prévisionnel.", "Isi sel putih. Hasilnya dibaca dari sheet Proyeksi.")[l], [58, 20], freeze=False)
    open_, p0, p1, floor, drop = 9000 * k, 0.4, 0.4, 5000 * k, 0.2
    start = D(2027, 1, 1)
    q_ = tr(["First month (type the 1st)", "Money in the bank on that day", "Sales paid in the same month", "Sales paid one month later", "Sales paid two months later", "Lowest balance you accept", "Test: sales lower by"],
            ["Premier mois (tapez le 1er)", "Argent en banque ce jour-là", "Ventes payées le mois même", "Ventes payées un mois après", "Ventes payées deux mois après", "Solde minimum que vous acceptez", "Test : ventes en baisse de"],
            ["Bulan pertama (ketik tanggal 1)", "Uang di bank pada hari itu", "Penjualan dibayar di bulan yang sama", "Penjualan dibayar satu bulan kemudian", "Penjualan dibayar dua bulan kemudian", "Saldo minimum yang Anda terima", "Tes: penjualan turun"])[l]
    for i, (v, sty, fm) in enumerate(((start, "date", None), (open_, "money", None), (p0, "pct", None), (p1, "pct", None), (0.2, "cpct", "1-B6-B7"), (floor, "money", None), (drop, "pct", None))):
        s.put(f"A{4 + i}", q_[i], "ctext"); s.put(f"B{4 + i}", v, sty, fm)
    names = tr(["Sales invoiced (incl. tax)", "Cash received from these sales", "Old invoices still to be paid to you", "Loan or money put in", "Other money in", "Total in", "Suppliers", "Wages", "Payroll taxes", "Rent", "Energy, phone, insurance", "Loan repayments", "VAT or GST to pay", "Equipment", "Income tax", "Other", "Total out", "Change in the month", "Balance at the end", "Alert", "Balance if sales fall"],
               ["Ventes facturées (TTC)", "Encaissement de ces ventes", "Anciennes factures à encaisser", "Prêt ou apport", "Autres entrées", "Total des entrées", "Fournisseurs", "Salaires nets", "Cotisations sociales", "Loyer", "Énergie, téléphone, assurances", "Remboursement d'emprunt", "TVA à payer", "Investissements", "Impôts", "Divers", "Total des sorties", "Variation du mois", "Solde en fin de mois", "Alerte", "Solde si les ventes baissent"],
               ["Penjualan ditagih", "Uang masuk dari penjualan", "Piutang lama yang akan dibayar", "Pinjaman atau modal masuk", "Uang masuk lain", "Total masuk", "Pemasok", "Gaji", "BPJS dan pajak gaji", "Sewa", "Listrik, internet, asuransi", "Cicilan pinjaman", "PPN disetor", "Beli alat", "Pajak penghasilan", "Lain-lain", "Total keluar", "Selisih bulan ini", "Saldo akhir bulan", "Peringatan", "Saldo kalau penjualan turun"])[l]
    al = tr(["OK", "Below your minimum", "Negative"], ["OK", "Sous le minimum", "Négatif"], ["OK", "Di bawah minimum", "Minus"])[l]
    f = Sheet(n_f, tr("Cash-flow forecast, 12 months", "Plan de trésorerie sur 12 mois", "Proyeksi cash flow 12 bulan")[l], tr("Type sales and costs in the month you expect them. Amounts include tax: this is money, not profit.", "Tapez ventes et dépenses au mois prévu. Montants TTC : on suit l'argent, pas le bénéfice.", "Isi penjualan dan biaya di bulan yang Anda perkirakan. Ini uang masuk dan keluar, bukan laba.")[l], [38] + [13] * 12 + [14])
    sale = [18000, 17000, 19000, 20000, 21000, 22000, 16000, 12000, 21000, 23000, 24000, 26000]
    inp = {5: sale, 7: [6500, 2500] + [None] * 10, 8: [None] * 12, 9: [None] * 12, 11: [6200, 5900, 6600, 6900, 7300, 7600, 5600, 4200, 7300, 8000, 8300, 9000], 12: [5200] * 12, 13: [2100] * 12, 14: [1500] * 12, 15: [620] * 12, 16: [450] * 12, 17: [None, None, 2900, None, None, 3300, None, None, 2500, None, None, 3600], 18: [None, None, None, None, 6000] + [None] * 7, 19: [None] * 12, 20: [300] * 12}
    f.put("A4", tr("Month", "Mois", "Bulan")[l], "head")
    bal, low, res = open_, open_, []
    val = lambda r, m: (inp[r][m] or 0) * k
    for r in range(5, 26):
        f.put(f"A{r}", names[r - 5], "text" if r in inp else "ctext")
    for m in range(12):
        c, pv, pp = L(1 + m), L(m), L(m - 1)
        f.put(f"{c}4", D(2027, m + 1, 1), "cmonth", f"EDATE('{n_s}'!$B$4,{m})")
        for r in inp:
            f.put(f"{c}{r}", val(r, m) or None, "money")
        cash = val(5, m) * p0 + (val(5, m - 1) * p1 if m else 0) + (val(5, m - 2) * 0.2 if m > 1 else 0)
        f.put(f"{c}6", cash, "cmoney", f"{c}5*'{n_s}'!$B$6" + (f"+{pv}5*'{n_s}'!$B$7" if m else "") + (f"+{pp}5*'{n_s}'!$B$8" if m > 1 else ""))
        other = sum(val(r, m) for r in (7, 8, 9))
        o = sum(val(r, m) for r in range(11, 21))
        bal += cash + other - o
        low += cash * (1 - drop) + other - o
        res.append((bal, low))
        f.put(f"{c}10", cash + other, "cmoney", f"SUM({c}6:{c}9)")
        f.put(f"{c}21", o, "cmoney", f"SUM({c}11:{c}20)")
        f.put(f"{c}22", cash + other - o, "cmoney", f"{c}10-{c}21")
        f.put(f"{c}23", bal, "cmoney", (f"'{n_s}'!$B$5" if m == 0 else f"{pv}23") + f"+{c}22")
        f.put(f"{c}24", al[2] if bal < 0 else al[1] if bal < floor else al[0], "ctext", f"IF({c}23<0,\"{al[2]}\",IF({c}23<'{n_s}'!$B$9,\"{al[1]}\",\"{al[0]}\"))")
        f.put(f"{c}25", low, "cmoney", (f"'{n_s}'!$B$5" if m == 0 else f"{pv}25") + f"+{c}22-{c}6*'{n_s}'!$B$10")
    f.put("N4", tr("Year", "Année", "Setahun")[l], "head")
    for r in range(5, 23):
        y = sum(val(r, m) for m in range(12)) if r in inp else None
        if r == 6: y = sum(val(5, m) * p0 + (val(5, m - 1) * p1 if m else 0) + (val(5, m - 2) * 0.2 if m > 1 else 0) for m in range(12)); yc = y
        if r == 10: y = yc + sum(val(x, m) for x in (7, 8, 9) for m in range(12))
        if r == 21: y = sum(val(x, m) for x in range(11, 21) for m in range(12))
        if r == 22: y = res[-1][0] - open_
        f.put(f"N{r}", y, "cmoney", f"SUM(B{r}:M{r})")
    f.colour("B23:M25", "AND(ISNUMBER(B23),B23<0)", RED)
    f.colour("B24:M24", f'B24="{al[2]}"', RED)
    f.colour("B24:M24", f'B24="{al[1]}"', AMBER)
    f.colour("B24:M24", f'B24="{al[0]}"', GREEN)
    a_, b_ = [x for x, _ in res], [y for _, y in res]
    rr = f"'{n_f}'!$B$23:$M$23"
    rr2 = f"'{n_f}'!$B$25:$M$25"
    s.put("A12", tr("Result", "Résultat", "Hasil")[l], "head"); s.put("B12", None, "head")
    R = [(tr("Lowest balance of the year", "Solde le plus bas de l'année", "Saldo terendah setahun"), min(a_), f"MIN({rr})", "cmoney"),
         (tr("In which month", "En quel mois", "Di bulan"), D(2027, a_.index(min(a_)) + 1, 1), f"INDEX('{n_f}'!$B$4:$M$4,1,MATCH(B13,{rr},0))", "cmonth"),
         (tr("Balance at the end of the year", "Solde en fin d'année", "Saldo akhir tahun"), a_[-1], f"'{n_f}'!M23", "cmoney"),
         (tr("Lowest balance if sales fall", "Solde le plus bas si les ventes baissent", "Saldo terendah kalau penjualan turun"), min(b_), f"MIN({rr2})", "cmoney"),
         (tr("Money to find to stay above your minimum", "Argent à trouver pour rester au-dessus du minimum", "Dana yang perlu dicari agar di atas minimum"), max(0, floor - min(a_)), "MAX(0,B9-B13)", "cmoney")]
    for i, (a, v, fm, sty) in enumerate(R):
        s.put(f"A{13 + i}", a[l], "ctext"); s.put(f"B{13 + i}", v, sty, fm)
    s.colour("B13:B16", "AND(ISNUMBER(B13),B13<0)", RED)
    lines = tr(["On Settings, type the first month, your bank balance and how fast customers pay.", "On Forecast, type sales in the month you invoice them. The file moves the cash to the month you receive it.", "Type costs in the month the money leaves: yearly insurance goes in one month, not twelve.", "Look at the lowest balance, then at the same line if sales fall.", "Once a month, replace the forecast with what really happened and correct the months that follow."],
               ["Dans Réglages, tapez le premier mois, votre solde bancaire et la vitesse de paiement des clients.", "Dans Prévisionnel, tapez les ventes au mois de la facture. Le fichier déplace l'argent au mois où il arrive.", "Tapez les dépenses au mois où l'argent part : une assurance annuelle va dans un seul mois, pas dans douze.", "Regardez le solde le plus bas, puis la même ligne si les ventes baissent.", "Une fois par mois, remplacez la prévision par le réel et corrigez les mois suivants."],
               ["Di Pengaturan, isi bulan pertama, saldo bank, dan kecepatan pelanggan membayar.", "Di Proyeksi, isi penjualan di bulan penagihan. File memindahkan uangnya ke bulan saat diterima.", "Isi biaya di bulan uang keluar: asuransi tahunan masuk di satu bulan, bukan dua belas.", "Lihat saldo terendah, lalu baris yang sama kalau penjualan turun.", "Sebulan sekali, ganti proyeksi dengan angka nyata dan perbaiki bulan berikutnya."])[l]
    save(file, [s, f, help_sheet(l, lines, "cash-flow-forecast-template", "custom-client-portal")])
    out = [[f"{MONTHS[l][m].capitalize()}", show(sum((val(5, m) * p0, (val(5, m - 1) * p1 if m else 0), (val(5, m - 2) * 0.2 if m > 1 else 0))) + sum(val(r, m) for r in (7, 8, 9)), l, "money"), show(sum(val(r, m) for r in range(11, 21)), l, "money"), show(res[m][0], l, "money"), show(res[m][1], l, "money"), al[2] if res[m][0] < 0 else al[1] if res[m][0] < floor else al[0]] for m in range(6)]
    preview("cash-flow-forecast-template", l, file, [n_s, n_f, HELP[l]], n_f, [tr("Month", "Mois", "Bulan")[l], names[5], names[16], names[18], names[20], names[19]], out, 5)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for lang in LANGS:
        for build in (customers, invoices, orders, roster, cashbook, lambda x: documents(x, True), lambda x: documents(x, False), timesheet, jobs, maintenance, cashflow):
            build(lang)
    # The stock workbook is built by make-stock-template.py; its preview lives here.
    S = {
        "en": ("stock-template.xlsx", ["Items", "Movements", "Ten questions"], ["Code", "Item", "Opening stock", "Reorder level", "In", "Out", "Corrections", "In stock", "To do"], ["Coffee beans 1 kg", "Oat milk 1 L", "Paper cups 25 cl"], ["OK", "Reorder"]),
        "fr": ("modele-gestion-stock.xlsx", ["Articles", "Mouvements", "Dix questions"], ["Code", "Article", "Stock de départ", "Seuil de commande", "Entrées", "Sorties", "Corrections", "En stock", "À faire"], ["Café en grains 1 kg", "Lait d'avoine 1 L", "Gobelets 25 cl"], ["OK", "À commander"]),
        "id": ("template-stok-barang.xlsx", ["Barang", "Mutasi", "Sepuluh pertanyaan"], ["Kode", "Barang", "Stok awal", "Batas pesan ulang", "Masuk", "Keluar", "Koreksi", "Stok sekarang", "Tindakan"], ["Biji kopi 1 kg", "Susu oat 1 L", "Gelas kertas 25 cl"], ["OK", "Pesan ulang"]),
    }
    for lang, (f, sh, hd, it, stt) in S.items():
        nums = [(12, 6, 10, 7, -1), (24, 12, 0, 15, 0), (10, 5, 0, 6, 0)]
        rows = []
        for n, (o, lim, i_, o_, c_) in enumerate(nums):
            now = o + i_ - o_ + c_
            rows.append([f"A00{n + 1}", it[n], *map(str, (o, lim, i_, o_, c_, now)), stt[1] if now <= lim else stt[0]])
        preview("stock-inventory-template", lang, f, sh, sh[0], hd, rows, 8)
    with open(PREVIEW, "w", encoding="utf8") as fh:
        json.dump(previews, fh, ensure_ascii=False, indent=1)
        fh.write("\n")
