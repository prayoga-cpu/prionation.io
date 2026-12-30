#!/usr/bin/env python3
"""Builds the free workbooks of /templates (customers, invoices, orders, roster,
cash book), one file per language, and the page previews drawn from the same data.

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


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for lang in LANGS:
        for build in (customers, invoices, orders, roster, cashbook):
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
