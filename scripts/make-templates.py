#!/usr/bin/env python3
"""Builds the free workbooks of /templates (customers, invoices, orders, roster,
cash book, purchase orders, quotes, timesheet, job costs, maintenance, cash flow,
invoice, delivery note, expenses, leave, Gantt chart, assets, sales, loan, break-even, projects, production, vendor comparison, indicators,
work orders, action plan, prices, budget, attendance, packing list, bill of
materials, bank reconciliation, skills, bookings), one file per language, and the page previews drawn from the same data.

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
    "pct": (9, 0, 0, 1, 0), "cpct": (9, 0, 3, 1, 0), "cmonth": (17, 4, 3, 1, 0), "cday": (164, 0, 3, 1, 1), "pct2": (10, 0, 0, 1, 0),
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
CALL = tr("Show us this file: book a free 30-minute call", "Montrez-nous ce fichier : réservez un appel gratuit de 30 minutes", "Tunjukkan file ini kepada kami: pesan panggilan gratis 30 menit")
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
    call = CALL[l]
    s.put(f"A{r + 7}", call, "big", f'HYPERLINK("https://www.prionation.io/{l}/book#tab=call&from=templates/{page}","{call}")')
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
        g = Sheet(name, tr("Roster", "Planning", "Jadwal shift")[l] + f" · {name.lower() if l == 'fr' else name}", tr("Type start and finish times (8:00). A shift can end after midnight. Leave days off empty.", "Tapez les heures de début et de fin (8:00). Un service peut finir après minuit. Laissez les repos vides.", "Ketik jam masuk dan pulang (8:00). Shift boleh lewat tengah malam. Kosongkan hari libur.")[l], [20] + [10.8] * 14 + [12, 11, 11, 12])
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
    f = Sheet(n_f, tr("Cash-flow forecast, 12 months", "Plan de trésorerie sur 12 mois", "Proyeksi cash flow 12 bulan")[l], tr("Type sales and costs in the month you expect them. Amounts include tax: this is money, not profit.", "Tapez ventes et dépenses au mois prévu. Montants TTC : on suit l'argent, pas le bénéfice.", "Isi penjualan dan biaya di bulan yang Anda perkirakan. Ini uang masuk dan keluar, bukan laba.")[l], [38] + [16 if l == "id" else 13] * 12 + [18 if l == "id" else 14])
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


# ── 12. Invoice and delivery note ───────────────────────────────────────────
def paper(l, inv):
    page = "invoice-template" if inv else "delivery-note-template"
    file = (tr("invoice-template.xlsx", "modele-facture-excel.xlsx", "contoh-invoice-excel.xlsx") if inv else tr("delivery-note-template.xlsx", "modele-bon-de-livraison-excel.xlsx", "template-surat-jalan-excel.xlsx"))[l]
    n_f = (tr("Invoice to print", "Facture à imprimer", "Invoice siap cetak") if inv else tr("Note to print", "Bon à imprimer", "Surat jalan siap cetak"))[l]
    n_r = (tr("Invoices", "Factures", "Daftar invoice") if inv else tr("Deliveries", "Livraisons", "Pengiriman"))[l]
    n_l, n_p = tr("Lines", "Lignes", "Rincian")[l], tr("Customers", "Clients", "Pelanggan")[l]
    who, num = tr("Customer", "Client", "Pelanggan")[l], tr("Number", "Numéro", "Nomor")[l]
    k, tax = tr(1, 1, 15000)[l], tr(0.1, 0.2, 0.11)[l]
    P = tr([("Hill Street Bakery", "12 Hill Street", "owner@example.com"), ("Marlow Joinery", "3 Yard Close", "office@example.com")], [("Boulangerie du Pont", "12 rue du Pont, Lyon", "contact@example.com"), ("Menuiserie Marlot", "3 impasse des Ateliers, Lille", "bureau@example.com")], [("Toko Roti Melati", "Jl. Melati 12, Bandung", "toko@example.com"), ("Mebel Jati Makmur", "Jl. Raya 3, Jepara", "kantor@example.com")])[l]
    it = tr(["Oak shelves", "Fitting, half day", "Brackets"], ["Étagères en chêne", "Pose, demi-journée", "Équerres"], ["Rak kayu jati", "Pemasangan, setengah hari", "Siku besi"])[l]
    pr = lambda x: round(x * k, 2)
    if inv:
        pre = tr("INV-", "F-2026-", "INV-")[l]
        LN = [(pre + "001", it[0], 6, 95, None), (pre + "001", it[1], 1, 210, None), (pre + "002", it[0], 2, 95, None), (pre + "003", it[1], 3, 210, None)]
        net = lambda a: sum(x[2] * pr(x[3]) for x in LN if x[0] == a)
        g = lambda a: round(net(a) * (1 + tax), 2)
        R = [(pre + "001", 0, D(2026, 11, 16), D(2026, 12, 16), g(pre + "001")), (pre + "002", 1, D(2026, 11, 24), D(2026, 12, 24), None), (pre + "003", 0, D(2026, 12, 21), D(2027, 1, 20), pr(300))]
        st = tr(["Paid", "Overdue", "Part paid", "To be paid", "No lines"], ["Payée", "En retard", "Payée en partie", "À payer", "Sans lignes"], ["Lunas", "Terlambat", "Dibayar sebagian", "Belum dibayar", "Belum ada rincian"])[l]
        head = tr([num, who, "Date", "Due on", "Tax rate", "Total ex tax", "Total incl. tax", "Paid so far", "Status"], [num, who, "Date", "Échéance", "TVA", "Total HT", "Total TTC", "Déjà payé", "Statut"], [num, who, "Tanggal", "Jatuh tempo", "PPN", "Total sebelum PPN", "Total dengan PPN", "Sudah dibayar", "Status"])[l]
    else:
        pre = tr("DN-", "BL-", "SJ-")[l]
        LN = [(pre + "001", it[0], 6, 6, None), (pre + "001", it[2], 24, 24, None), (pre + "002", it[0], 1, 2, None), (pre + "003", it[2], 12, 12, None)]
        R = [(pre + "001", 0, D(2026, 12, 9), "PO-114", 2, D(2026, 12, 9)), (pre + "002", 1, D(2026, 12, 18), "PO-120", 1, D(2026, 12, 18)), (pre + "003", 0, D(2026, 12, 29), "PO-121", 1, None)]
        st = tr(["Delivered", "Delivered, items missing", "Not signed yet", "No lines"], ["Livré", "Livré, reste à livrer", "Pas encore signé", "Sans lignes"], ["Diterima lengkap", "Diterima, masih kurang", "Belum ditandatangani", "Belum ada rincian"])[l]
        head = tr([num, who, "Date", "Order number", "Parcels", "Quantity ordered", "Quantity sent", "Signed on", "Status"], [num, who, "Date", "N° de commande", "Colis", "Quantité commandée", "Quantité livrée", "Signé le", "Statut"], [num, who, "Tanggal", "Nomor pesanan", "Jumlah koli", "Jumlah dipesan", "Jumlah dikirim", "Ditandatangani", "Status"])[l]
    NR, NL, NP = 300, 1200, 200
    rl, ll, pl = FIRST + NR - 1, FIRST + NL - 1, FIRST + NP - 1
    col = lambda sh, c, end: f"'{sh}'!${c}${FIRST}:${c}${end}"
    title = (tr("Invoices sent", "Factures envoyées", "Daftar invoice terkirim") if inv else tr("Deliveries sent out", "Livraisons envoyées", "Daftar pengiriman"))[l]
    r_ = Sheet(n_r, title, WHITE[l], [14, 28, 13, 15, 11, 15, 15, 15, 24])
    r_.head(head)
    out, tot = [], []
    for i in range(NR):
        r, d = FIRST + i, R[i] if i < len(R) else None
        w = lambda f: f'IF($A{r}="","",{f})'
        r_.put(f"A{r}", d[0] if d else None, "text"); r_.put(f"B{r}", P[d[1]][0] if d else None, "text"); r_.put(f"C{r}", d[2] if d else None, "date")
        r_.put(f"D{r}", d[3] if d else None, "date" if inv else "text")
        if inv:
            n_, t_ = (net(d[0]), g(d[0])) if d else ("", "")
            s_ = "" if not d else st[0] if (d[4] or 0) >= t_ else st[1] if BUILD_DAY > d[3] else st[2] if d[4] else st[3]
            r_.put(f"E{r}", tax if d else None, "pct")
            r_.put(f"F{r}", n_, "cmoney", w(f"SUMIFS({col(n_l, 'F', ll)},{col(n_l, 'A', ll)},$A{r})"))
            r_.put(f"G{r}", t_, "cmoney", w(f"ROUND(F{r}*(1+E{r}),2)"))
            r_.put(f"H{r}", d[4] if d else None, "money")
            r_.put(f"I{r}", s_, "ctext", w(f'IF(F{r}=0,"{st[4]}",IF(H{r}>=G{r},"{st[0]}",IF(AND(D{r}<>"",TODAY()>D{r}),"{st[1]}",IF(H{r}>0,"{st[2]}","{st[3]}"))))'))
            if d:
                tot.append((d[1], n_))
                out.append([d[0], P[d[1]][0], show(d[2], l), show(d[3], l), show(t_, l, "money"), show(d[4] or 0, l, "money"), s_])
        else:
            o_, q_ = (sum(x[3] for x in LN if x[0] == d[0]), sum(x[2] for x in LN if x[0] == d[0])) if d else ("", "")
            s_ = "" if not d else st[2] if not d[5] else st[0] if q_ >= o_ else st[1]
            r_.put(f"E{r}", d[4] if d else None, "num")
            r_.put(f"F{r}", o_, "cnum", w(f"SUMIFS({col(n_l, 'D', ll)},{col(n_l, 'A', ll)},$A{r})"))
            r_.put(f"G{r}", q_, "cnum", w(f"SUMIFS({col(n_l, 'C', ll)},{col(n_l, 'A', ll)},$A{r})"))
            r_.put(f"H{r}", d[5] if d else None, "date")
            r_.put(f"I{r}", s_, "ctext", w(f'IF(G{r}=0,"{st[3]}",IF(H{r}="","{st[2]}",IF(G{r}>=F{r},"{st[0]}","{st[1]}")))'))
            if d:
                tot.append((d[1], q_))
                out.append([d[0], P[d[1]][0], show(d[2], l), d[3], str(o_), str(q_), s_])
    r_.options(f"B{FIRST}:B{rl}", col(n_p, "A", pl))
    for a, c in (((0, GREEN), (1, RED), (2, AMBER)) if inv else ((0, GREEN), (1, RED), (2, AMBER))):
        r_.colour(f"I{FIRST}:I{rl}", f'$I{FIRST}="{st[a]}"', c)
    s = Sheet(n_l, tr("One line per item", "Une ligne par article", "Satu baris per barang")[l], WHITE[l], [14, 40, 14, 16, 12, 16, 16])
    lh = (tr([num, "Description", "Quantity", "Unit price ex tax", "Unit", "Line total", "Key"], [num, "Désignation", "Quantité", "Prix unitaire HT", "Unité", "Total de la ligne", "Clé"], [num, "Uraian", "Jumlah", "Harga satuan", "Satuan", "Total baris", "Kunci"]) if inv else tr([num, "Description", "Quantity sent", "Quantity ordered", "Unit", "Still to deliver", "Key"], [num, "Désignation", "Quantité livrée", "Quantité commandée", "Unité", "Reste à livrer", "Clé"], [num, "Uraian", "Jumlah dikirim", "Jumlah dipesan", "Satuan", "Sisa kirim", "Kunci"]))[l]
    s.head(lh)
    seen = {}
    for i in range(NL):
        r, d = FIRST + i, LN[i] if i < len(LN) else None
        if d: seen[d[0]] = seen.get(d[0], 0) + 1
        for c, v, sty in zip("ABCDE", (d[0], d[1], d[2], pr(d[3]) if inv else d[3], None) if d else (None,) * 5, ("text", "text", "num", "money" if inv else "num", "text")):
            s.put(f"{c}{r}", v, sty)
        s.put(f"F{r}", (d[2] * pr(d[3]) if inv else max(0, d[3] - d[2])) if d else "", "cmoney" if inv else "cnum", f'IF($A{r}="","",ROUND(C{r}*D{r},2))' if inv else f'IF($A{r}="","",MAX(0,D{r}-C{r}))')
        s.put(f"G{r}", f"{d[0]}#{seen[d[0]]}" if d else "", "ctext", f'IF($A{r}="","",$A{r}&"#"&COUNTIF($A${FIRST}:$A{r},$A{r}))')
    s.options(f"A{FIRST}:A{ll}", col(n_r, "A", rl))
    p = Sheet(n_p, n_p, WHITE[l], [32, 44, 32, 20])
    p.head([who, tr("Address", "Adresse", "Alamat")[l], tr("Email", "E-mail", "Email")[l], (tr("Invoiced so far (ex tax)", "Facturé à ce jour (HT)", "Total ditagih") if inv else tr("Items delivered so far", "Articles livrés à ce jour", "Total barang dikirim"))[l]])
    for i in range(NP):
        r, d = FIRST + i, P[i] if i < len(P) else None
        for c, v in zip("ABC", d or (None,) * 3): p.put(f"{c}{r}", v, "text")
        p.put(f"D{r}", sum(v for a, v in tot if a == i) if d else "", "cmoney" if inv else "cnum", f'IF($A{r}="","",SUMIFS({col(n_r, "F" if inv else "G", rl)},{col(n_r, "B", rl)},$A{r}))')
    f = Sheet(n_f, (tr("INVOICE", "FACTURE", "INVOICE") if inv else tr("DELIVERY NOTE", "BON DE LIVRAISON", "SURAT JALAN"))[l], tr("Choose the number in B4: the rest fills in. Type your company once on the right, then print or save as PDF.", "Choisissez le numéro en B4 : le reste se remplit. Tapez votre entreprise une fois à droite, puis imprimez ou enregistrez en PDF.", "Pilih nomor di B4: sisanya terisi. Isi data perusahaan sekali di kanan, lalu cetak atau simpan sebagai PDF.")[l], [42, 28, 20, 34], freeze=False)
    doc = R[0]
    M_ = f"MATCH($B$4,{col(n_r, 'A', rl)},0)"
    get = lambda c, t="": f"IFERROR(INDEX({col(n_r, c, rl)},{M_}){t},\"\")"
    f.put("A4", num, "ctext"); f.put("B4", doc[0], "text"); f.options("B4", col(n_r, "A", rl))
    for r, a, v, fm, sty in ((5, head[2], doc[2], get("C"), "cdate"), (6, who, P[doc[1]][0], get("B", '&""'), "ctext"), (7, tr("Address", "Adresse", "Alamat")[l], P[doc[1]][1], f"IFERROR(INDEX({col(n_p, 'B', pl)},MATCH($B$6,{col(n_p, 'A', pl)},0))&\"\",\"\")", "ctext"), (8, head[3], doc[3], get("D") if inv else get("D", '&""'), "cdate" if inv else "ctext")):
        f.put(f"A{r}", a, "ctext"); f.put(f"B{r}", v, sty, fm)
    for r, v in zip(range(4, 9), tr(["Your company", "Address", "Phone, email", "Company number", "Tax number"], ["Votre entreprise", "Adresse", "Téléphone, e-mail", "SIREN ou SIRET", "Numéro de TVA"], ["Nama perusahaan", "Alamat", "Telepon, email", "NIB", "NPWP"])[l]):
        f.put(f"D{r}", v, "text")
    for c, h in zip("ABCD", [lh[1], lh[2], lh[3], lh[5]]): f.put(f"{c}10", h, "head")
    mine = [x for x in LN if x[0] == doc[0]]
    for n in range(1, 21):
        r, d = 10 + n, mine[n - 1] if n <= len(mine) else None
        vals = ((d[1], d[2], pr(d[3]), d[2] * pr(d[3])) if inv else (d[1], d[2], d[3], max(0, d[3] - d[2]))) if d else ("",) * 4
        for c, src, v, sty in zip("ABCD", "BCDF", vals, ("ctext", "cnum", "cmoney", "cmoney") if inv else ("ctext", "cnum", "cnum", "cnum")):
            f.put(f"{c}{r}", v, sty, f"IFERROR(INDEX({col(n_l, src, ll)},MATCH($B$4&\"#{n}\",{col(n_l, 'G', ll)},0)),\"\")")
    if inv:
        n_, t_ = net(doc[0]), g(doc[0])
        for r, a, v, fm in ((31, head[5], n_, "SUM(D11:D30)"), (32, head[4], round(t_ - n_, 2), "D33-D31"), (33, head[6], t_, f"IFERROR(INDEX({col(n_r, 'G', rl)},{M_}),0)"), (34, head[7], doc[4], f"IFERROR(SUM(INDEX({col(n_r, 'H', rl)},{M_})),0)"), (35, tr("Left to pay", "Reste à payer", "Sisa tagihan")[l], 0, "ROUND(D33-D34,2)")):
            f.put(f"C{r}", a, "ctext"); f.put(f"D{r}", v, "cmoney", fm)
        f.put("A37", tr("Bank details for payment", "IBAN et mode de règlement", "Rekening bank untuk pembayaran")[l], "text")
        f.put("A39", tr("Notes, tax mentions, late-payment terms", "Mentions : exonération de TVA, pénalités de retard, indemnité de 40 €", "Catatan dan syarat pembayaran")[l], "text")
        f.heights[37] = f.heights[39] = 40
    else:
        for r, v in ((32, tr("Remarks or damage seen on arrival", "Réserves ou dommages constatés à l'arrivée", "Catatan atau kerusakan saat diterima")), (34, tr("Received by: name, date, signature", "Reçu par : nom, date, signature", "Diterima oleh: nama, tanggal, tanda tangan")), (36, tr("Delivered by: name, vehicle", "Livré par : nom, véhicule", "Dikirim oleh: nama, kendaraan"))):
            f.put(f"A{r}", v[l], "text"); f.heights[r] = 40
    lines = (tr(["Add the customer once on Customers.", "On Invoices, give each invoice the next number, a customer, a date, a due date and the tax rate (0% if none applies).", "On Lines, add one line per item with the same number.", "On Invoice to print, choose the number, then save as PDF. One invoice prints up to 20 lines.", "When money arrives, add it to Paid so far. Overdue and part-paid invoices show up on their own.", "Never change or delete an invoice you have sent: issue a credit note with a negative quantity."],
                ["Ajoutez une fois le client dans Clients.", "Dans Factures, donnez à chaque facture le numéro suivant, un client, une date, une échéance et le taux de TVA (0 % si vous n'en facturez pas).", "Dans Lignes, ajoutez une ligne par article avec le même numéro.", "Dans Facture à imprimer, choisissez le numéro, puis enregistrez en PDF. Une facture affiche jusqu'à 20 lignes.", "Quand l'argent arrive, ajoutez-le dans Déjà payé. Les retards et paiements partiels s'affichent seuls.", "Ne modifiez jamais une facture envoyée : faites un avoir, avec une quantité négative."],
                ["Tambah pelanggan satu kali di sheet Pelanggan.", "Di Daftar invoice, beri nomor berikutnya, pelanggan, tanggal, jatuh tempo, dan PPN (0% kalau tidak kena).", "Di Rincian, tambah satu baris per barang dengan nomor yang sama.", "Di Invoice siap cetak, pilih nomornya, lalu simpan sebagai PDF. Satu invoice memuat sampai 20 baris.", "Saat uang masuk, isi di Sudah dibayar. Invoice terlambat dan dibayar sebagian terlihat otomatis.", "Jangan mengubah invoice yang sudah dikirim: buat nota kredit dengan jumlah negatif."]) if inv else
             tr(["Add the customer once on Customers.", "On Deliveries, give each delivery a new number, a customer, a date and the order number.", "On Lines, type the quantity ordered and the quantity you really put in the van.", "On Note to print, choose the number and print two copies: one stays with the customer.", "When the signed copy comes back, type the date in Signed on. Missing items stay visible."],
                ["Ajoutez une fois le client dans Clients.", "Dans Livraisons, donnez à chaque livraison un numéro nouveau, un client, une date et le numéro de commande.", "Dans Lignes, tapez la quantité commandée et la quantité vraiment chargée.", "Dans Bon à imprimer, choisissez le numéro et imprimez deux exemplaires : un reste chez le client.", "Au retour du bon signé, tapez la date dans Signé le. Ce qui manque reste visible."],
                ["Tambah pelanggan satu kali di sheet Pelanggan.", "Di Pengiriman, beri setiap kiriman nomor baru, pelanggan, tanggal, dan nomor pesanan.", "Di Rincian, isi jumlah dipesan dan jumlah yang benar-benar dimuat.", "Di Surat jalan siap cetak, pilih nomornya dan cetak dua lembar: satu untuk pelanggan.", "Saat lembar bertanda tangan kembali, isi tanggalnya di Ditandatangani. Barang yang kurang tetap terlihat."]))[l]
    save(file, [f, r_, s, p, help_sheet(l, lines, page, "custom-crm" if inv else "custom-inventory-system")])
    preview(page, l, file, [n_f, n_r, n_l, n_p, HELP[l]], n_r, [head[i] for i in ((0, 1, 2, 3, 6, 7, 8) if inv else (0, 1, 2, 3, 5, 6, 8))], out, 6)


# ── 13. Expense report ──────────────────────────────────────────────────────
def expenses(l):
    file = tr("expense-report-template.xlsx", "note-de-frais-excel.xlsx", "template-laporan-pengeluaran-excel.xlsx")[l]
    n_e, n_k, n_r, n_s = tr("Expenses", "Dépenses", "Pengeluaran")[l], tr("Mileage", "Kilomètres", "Perjalanan")[l], tr("Report to print", "Note à imprimer", "Laporan siap cetak")[l], tr("Lists", "Listes", "Daftar")[l]
    k = tr(1, 1, 10000)[l]
    who = tr(["Alex Reed", "Sam Porter"], ["Alex Morel", "Sam Petit"], ["Ayu Lestari", "Bagus Putra"])[l]
    cat = tr(["Meals", "Hotel", "Train and plane", "Fuel and parking", "Supplies", "Phone", "Other"], ["Repas", "Hôtel", "Train et avion", "Carburant et parking", "Fournitures", "Téléphone", "Autre"], ["Makan", "Hotel", "Kereta dan pesawat", "Bensin dan parkir", "Perlengkapan", "Telepon", "Lainnya"])[l]
    rate = tr(0.5, 0.5, 3000)[l]
    yes = tr("Yes", "Oui", "Ya")[l]
    X = [(D(2026, 12, 2), 0, 2, tr("Client visit", "Visite client", "Kunjungan klien")[l], 88, 0.1), (D(2026, 12, 2), 0, 0, tr("Lunch with client", "Déjeuner client", "Makan siang klien")[l], 46.2, 0.1), (D(2026, 12, 9), 1, 4, tr("Printer ink", "Cartouches d'encre", "Tinta printer")[l], 60, 0.2), (D(2026, 12, 15), 0, 1, tr("Trade fair, 1 night", "Salon, 1 nuit", "Pameran, 1 malam")[l], 121, 0.1)]
    K = [(D(2026, 12, 11), 0, tr("Office to warehouse, return", "Bureau à l'entrepôt, aller-retour", "Kantor ke gudang, pulang pergi")[l], 84)]
    NE, NK = 1000, 500
    el, kl = FIRST + NE - 1, FIRST + NK - 1
    s = Sheet(n_e, tr("One line per receipt", "Une ligne par justificatif", "Satu baris per struk")[l], WHITE[l], [13, 22, 22, 34, 15, 11, 14, 15, 13, 14])
    head = tr(["Date", "Name", "Category", "Reason", "Amount paid", "Tax rate", "Tax", "Ex tax", "Receipt no.", "Paid back?"], ["Date", "Nom", "Catégorie", "Motif", "Montant TTC", "TVA", "Montant TVA", "Montant HT", "N° justificatif", "Remboursé ?"], ["Tanggal", "Nama", "Kategori", "Keperluan", "Jumlah dibayar", "PPN", "Nilai PPN", "Sebelum PPN", "No. struk", "Sudah diganti?"])[l]
    s.head(head)
    out = []
    for i in range(NE):
        r, d = FIRST + i, X[i] if i < len(X) else None
        a = round(d[4] * k, 2) if d else None
        t_ = round(a - a / (1 + d[5]), 2) if d else ""
        for c, v, sty in zip("ABCDEF", (d[0], who[d[1]], cat[d[2]], d[3], a, d[5]) if d else (None,) * 6, ("date", "text", "text", "text", "money", "pct")): s.put(f"{c}{r}", v, sty)
        s.put(f"G{r}", t_, "cmoney", f'IF(E{r}="","",ROUND(E{r}-E{r}/(1+F{r}),2))')
        s.put(f"H{r}", round(a - t_, 2) if d else "", "cmoney", f'IF(E{r}="","",ROUND(E{r}-G{r},2))')
        s.put(f"I{r}", i + 1 if d else None, "num"); s.put(f"J{r}", yes if i == 2 else None, "text")
        if d: out.append([show(d[0], l), who[d[1]], cat[d[2]], d[3], show(a, l, "money"), show(t_, l, "money"), show(round(a - t_, 2), l, "money")])
    s.options(f"B{FIRST}:B{el}", f"'{n_s}'!$A${FIRST}:$A$44"); s.options(f"C{FIRST}:C{el}", f"'{n_s}'!$B${FIRST}:$B$24"); s.options(f"J{FIRST}:J{el}", [yes])
    s.colour(f"I{FIRST}:I{el}", f'AND($E{FIRST}<>"",$I{FIRST}="")', AMBER)
    m = Sheet(n_k, tr("Trips with a private vehicle", "Trajets avec un véhicule personnel", "Perjalanan dengan kendaraan pribadi")[l], WHITE[l], [13, 22, 46, 14, 16, 16, 14])
    m.head(tr(["Date", "Name", "Trip and reason", "Distance", "Rate per unit", "Amount", "Paid back?"], ["Date", "Nom", "Trajet et motif", "Kilomètres", "Barème par km", "Montant", "Remboursé ?"], ["Tanggal", "Nama", "Rute dan keperluan", "Jarak (km)", "Tarif per km", "Jumlah", "Sudah diganti?"])[l])
    for i in range(NK):
        r, d = FIRST + i, K[i] if i < len(K) else None
        for c, v, sty in zip("ABCD", (d[0], who[d[1]], d[2], d[3]) if d else (None,) * 4, ("date", "text", "text", "num")): m.put(f"{c}{r}", v, sty)
        m.put(f"E{r}", rate if d else "", "cmoney", f"IF(D{r}=\"\",\"\",IFERROR(INDEX('{n_s}'!$C${FIRST}:$C$44,MATCH(B{r},'{n_s}'!$A${FIRST}:$A$44,0)),0))")
        m.put(f"F{r}", round(d[3] * rate, 2) if d else "", "cmoney", f'IF(D{r}="","",ROUND(D{r}*E{r},2))'); m.put(f"G{r}", None, "text")
    m.options(f"B{FIRST}:B{kl}", f"'{n_s}'!$A${FIRST}:$A$44"); m.options(f"G{FIRST}:G{kl}", [yes])
    q_ = Sheet(n_s, tr("People, categories and mileage rate", "Équipe, catégories et barème", "Karyawan, kategori, dan tarif")[l], WHITE[l], [28, 28, 20])
    q_.head(tr(["Name", "Category", "Mileage rate"], ["Nom", "Catégorie", "Barème par km"], ["Nama", "Kategori", "Tarif per km"])[l])
    for i in range(40):
        r = FIRST + i
        q_.put(f"A{r}", who[i] if i < 2 else None, "text"); q_.put(f"C{r}", rate if i < 2 else None, "money")
        if i < 20: q_.put(f"B{r}", cat[i] if i < len(cat) else None, "text")
    f = Sheet(n_r, tr("EXPENSE REPORT", "NOTE DE FRAIS", "LAPORAN PENGELUARAN")[l], tr("Choose a name and two dates: the totals fill in. Print, sign and attach the receipts.", "Choisissez un nom et deux dates : les totaux se remplissent. Imprimez, signez et joignez les justificatifs.", "Pilih nama dan dua tanggal: totalnya terisi. Cetak, tanda tangani, dan lampirkan struk.")[l], [44, 20, 20, 20], freeze=False)
    d0, d1 = D(2026, 12, 1), D(2026, 12, 31)
    for r, a, v, sty in ((4, head[1], who[0], "text"), (5, tr("From", "Du", "Dari")[l], d0, "date"), (6, tr("To", "Au", "Sampai")[l], d1, "date")):
        f.put(f"A{r}", a, "ctext"); f.put(f"B{r}", v, sty)
    f.options("B4", f"'{n_s}'!$A${FIRST}:$A$44")
    for c, h in zip("ABCD", [head[2], head[4], head[6], head[7]]): f.put(f"{c}8", h, "head")
    rng = lambda c: f"'{n_e}'!${c}${FIRST}:${c}${el}"
    for i in range(20):
        r = 9 + i
        nm = cat[i] if i < len(cat) else ""
        f.put(f"A{r}", nm, "ctext", f"IF('{n_s}'!B{FIRST + i}=\"\",\"\",'{n_s}'!B{FIRST + i})")
        sel = [(round(x[4] * k, 2), round(x[4] * k - x[4] * k / (1 + x[5]), 2)) for x in X if x[1] == 0 and nm and cat[x[2]] == nm]
        for c, src, v in (("B", "E", sum(a for a, _ in sel)), ("C", "G", sum(b for _, b in sel)), ("D", "H", round(sum(a - b for a, b in sel), 2))):
            f.put(f"{c}{r}", v if nm else "", "cmoney", f'IF($A{r}="","",SUMIFS({rng(src)},{rng("B")},$B$4,{rng("C")},$A{r},{rng("A")},">="&$B$5,{rng("A")},"<="&$B$6))')
    km, tt = round(K[0][3] * rate, 2), sum(round(x[4] * k, 2) for x in X if x[1] == 0)
    mk = lambda c: f"'{n_k}'!${c}${FIRST}:${c}${kl}"
    back = f'SUMIFS({rng("E")},{rng("B")},$B$4,{rng("J")},"{yes}",{rng("A")},">="&$B$5,{rng("A")},"<="&$B$6)+SUMIFS({mk("F")},{mk("B")},$B$4,{mk("G")},"{yes}",{mk("A")},">="&$B$5,{mk("A")},"<="&$B$6)'
    for r, a, v, fm in ((30, n_k, km, f'SUMIFS({mk("F")},{mk("B")},$B$4,{mk("A")},">="&$B$5,{mk("A")},"<="&$B$6)'), (31, tr("Total", "Total", "Total")[l], round(tt + km, 2), "SUM(B9:B28)+B30"), (32, tr("Already paid back", "Déjà remboursé", "Sudah diganti")[l], 0, back), (33, tr("To pay back", "À rembourser", "Yang harus diganti")[l], round(tt + km, 2), "ROUND(B31-B32,2)")):
        f.put(f"A{r}", a, "ctext"); f.put(f"B{r}", v, "cmoney", fm)
    f.put("A35", tr("Employee: date and signature", "Salarié : date et signature", "Karyawan: tanggal dan tanda tangan")[l], "text"); f.put("A37", tr("Approved by: date and signature", "Validé par : date et signature", "Disetujui oleh: tanggal dan tanda tangan")[l], "text")
    f.heights[35] = f.heights[37] = 40
    lines = tr(["On Lists, type your people, your categories and the mileage rate your company or tax office uses. The rate in the example is only an example.", "On Expenses, add one line per receipt, on the day you pay. Type the amount with tax and the tax rate printed on the receipt.", "Write the receipt number on the paper itself. An orange cell means the number is missing.", "On Report to print, choose a name and two dates, then print or save as PDF.", "Once the money is paid back, choose Yes in the last column."],
               ["Dans Listes, tapez votre équipe, vos catégories et le barème kilométrique applicable. Celui de l'exemple est fictif : prenez celui de l'année sur le site des impôts.", "Dans Dépenses, ajoutez une ligne par justificatif, le jour même. Tapez le montant TTC et le taux de TVA imprimé.", "Écrivez le numéro sur le justificatif. Une case orange signifie que le numéro manque.", "Dans Note à imprimer, choisissez un nom et deux dates, puis imprimez ou enregistrez en PDF.", "Après le remboursement, choisissez Oui dans la dernière colonne."],
               ["Di Daftar, isi karyawan, kategori, dan tarif per km yang berlaku di perusahaan Anda. Tarif di contoh hanya contoh.", "Di Pengeluaran, tambah satu baris per struk pada hari itu juga. Isi jumlah dengan PPN dan tarif PPN di struk.", "Tulis nomornya di struk. Sel oranye berarti nomornya belum diisi.", "Di Laporan siap cetak, pilih nama dan dua tanggal, lalu cetak atau simpan sebagai PDF.", "Setelah uang diganti, pilih Ya di kolom terakhir."])[l]
    save(file, [s, m, f, q_, help_sheet(l, lines, "expense-report-template", "custom-client-portal")])
    preview("expense-report-template", l, file, [n_e, n_k, n_r, n_s, HELP[l]], n_e, [head[i] for i in (0, 1, 2, 3, 4, 6, 7)], out, -1)


# ── 14. Leave tracker ───────────────────────────────────────────────────────
def workdays(a, b, off=()):
    return sum(1 for i in range((b - a).days + 1) if (a + dt.timedelta(i)).weekday() < 5 and a + dt.timedelta(i) not in off)


def leave(l):
    file = tr("leave-tracker-template.xlsx", "planning-conges-excel.xlsx", "template-cuti-karyawan-excel.xlsx")[l]
    n_r, n_p, n_c, n_h = tr("Requests", "Demandes", "Pengajuan")[l], tr("Balances", "Soldes", "Saldo cuti")[l], tr("Calendar", "Calendrier", "Kalender")[l], tr("Holidays", "Jours fériés", "Hari libur")[l]
    who = tr([("Alex", 20, 2), ("Sam", 20, 0), ("Priya", 16, 1)], [("Alex", 25, 2), ("Sam", 25, 0), ("Inès", 20, 1)], [("Ayu", 12, 0), ("Bagus", 12, 2), ("Citra", 12, 0)])[l]
    ty = tr(["Annual leave", "Sick", "Unpaid", "Other"], ["Congés payés", "Maladie", "Sans solde", "Autre"], ["Cuti tahunan", "Sakit", "Tanpa gaji", "Lainnya"])[l]
    an = tr(["Approved", "Refused"], ["Accepté", "Refusé"], ["Disetujui", "Ditolak"])[l]
    wait = tr("To answer", "À traiter", "Perlu dijawab")[l]
    hol = [(D(2027, 1, 1), tr("New Year's Day", "Jour de l'an", "Tahun Baru")[l])]
    X = [(0, 0, D(2027, 1, 1), D(2027, 1, 8), 0), (1, 0, D(2027, 1, 7), D(2027, 1, 13), 0), (2, 1, D(2027, 1, 12), D(2027, 1, 12), 0), (1, 0, D(2027, 2, 15), D(2027, 2, 19), None)]
    NX, NP, NH = 800, 40, 40
    xl, pl, hl = FIRST + NX - 1, FIRST + NP - 1, FIRST + NH - 1
    off = [h[0] for h in hol]
    s = Sheet(n_r, tr("Leave requests, one line each", "Demandes de congés, une ligne chacune", "Pengajuan cuti, satu baris per pengajuan")[l], WHITE[l], [22, 20, 14, 14, 14, 15, 15, 18])
    head = tr(["Name", "Type", "First day", "Last day", "Working days", "Answer", "Status", "Others away"], ["Nom", "Type", "Premier jour", "Dernier jour", "Jours ouvrés", "Réponse", "Statut", "Autres absents"], ["Nama", "Jenis", "Hari pertama", "Hari terakhir", "Hari kerja", "Jawaban", "Status", "Orang lain cuti"])[l]
    s.head(head)
    R = lambda c: f"${c}${FIRST}:${c}${xl}"
    out, calc = [], []
    for i in range(NX):
        r, d = FIRST + i, X[i] if i < len(X) else None
        for c, v, sty in zip("ABCDF", (who[d[0]][0], ty[d[1]], d[2], d[3], an[d[4]] if d[4] is not None else None) if d else (None,) * 5, ("text", "text", "date", "date", "text")): s.put(f"{c}{r}", v, sty)
        n = workdays(d[2], d[3], off) if d else ""
        ov = sum(1 for x in X if x[4] == 0 and x[2] <= d[3] and x[3] >= d[2]) - (1 if d[4] == 0 else 0) if d else ""
        s.put(f"E{r}", n, "cnum", f"IF(OR(C{r}=\"\",D{r}=\"\"),\"\",NETWORKDAYS(C{r},D{r},'{n_h}'!$A${FIRST}:$A${hl}))")
        state = "" if not d else an[d[4]] if d[4] is not None else wait
        s.put(f"G{r}", state, "ctext", f'IF($A{r}="","",IF(F{r}="","{wait}",F{r}))')
        s.put(f"H{r}", ov, "cnum", f'IF(OR(C{r}="",D{r}=""),"",COUNTIFS({R("C")},"<="&D{r},{R("D")},">="&C{r},{R("F")},"{an[0]}")-IF(F{r}="{an[0]}",1,0))')
        if d:
            calc.append((d, n)); out.append([who[d[0]][0], ty[d[1]], show(d[2], l), show(d[3], l), str(n), str(ov), state])
    s.options(f"A{FIRST}:A{xl}", f"'{n_p}'!$A${FIRST}:$A${pl}"); s.options(f"B{FIRST}:B{xl}", ty); s.options(f"F{FIRST}:F{xl}", an)
    s.colour(f"G{FIRST}:G{xl}", f'$G{FIRST}="{wait}"', AMBER); s.colour(f"G{FIRST}:G{xl}", f'$G{FIRST}="{an[0]}"', GREEN); s.colour(f"G{FIRST}:G{xl}", f'$G{FIRST}="{an[1]}"', RED)
    s.colour(f"H{FIRST}:H{xl}", f'AND(H{FIRST}<>"",SUM(H{FIRST})>=1)', AMBER)
    p = Sheet(n_p, tr("Days left for each person", "Jours restants par personne", "Sisa cuti setiap karyawan")[l], tr("Type the year in B3 and fill in the white columns. Use one file per leave year.", "Tapez l'année en B3 et remplissez les colonnes blanches.", "Ketik tahun di B3 dan isi kolom putih.")[l], [24, 16, 16, 16, 16, 16, 16])
    p.put("A3", tr("Year", "Année", "Tahun")[l], "ctext"); p.put("B3", 2027, "num")
    p.head(tr(["Name", "Days per year", "Carried over", "Taken or approved", "Waiting for answer", "Days left", "Sick days"], ["Nom", "Droits de l'année", "Report", "Pris ou acceptés", "En attente", "Jours restants", "Jours maladie"], ["Nama", "Jatah setahun", "Sisa tahun lalu", "Diambil atau disetujui", "Menunggu jawaban", "Sisa cuti", "Hari sakit"])[l])
    Q = lambda c: f"'{n_r}'!${c}${FIRST}:${c}${xl}"
    yr = f'{Q("C")},">="&DATE($B$3,1,1),{Q("C")},"<"&DATE($B$3+1,1,1)'
    for i in range(NP):
        r, d = FIRST + i, who[i] if i < len(who) else None
        for c, v, sty in zip("ABC", d or (None,) * 3, ("text", "num", "num")): p.put(f"{c}{r}", v, sty)
        tk = sum(n for x, n in calc if x[0] == i and x[1] == 0 and x[4] == 0); wt = sum(n for x, n in calc if x[0] == i and x[1] == 0 and x[4] is None); sk = sum(n for x, n in calc if x[0] == i and x[1] == 1)
        w = lambda f: f'IF($A{r}="","",{f})'
        p.put(f"D{r}", tk if d else "", "cnum", w(f'SUMIFS({Q("E")},{Q("A")},$A{r},{Q("B")},"{ty[0]}",{Q("G")},"{an[0]}",{yr})'))
        p.put(f"E{r}", wt if d else "", "cnum", w(f'SUMIFS({Q("E")},{Q("A")},$A{r},{Q("B")},"{ty[0]}",{Q("G")},"{wait}",{yr})'))
        p.put(f"F{r}", d[1] + d[2] - tk if d else "", "cnum", w(f"B{r}+C{r}-D{r}"))
        p.put(f"G{r}", sk if d else "", "cnum", w(f'SUMIFS({Q("E")},{Q("A")},$A{r},{Q("B")},"{ty[1]}",{yr})'))
    p.colour(f"F{FIRST}:F{pl}", f'AND(F{FIRST}<>"",SUM(F{FIRST})<0)', RED)
    mon = D(2027, 1, 4)
    c_ = Sheet(n_c, tr("Who is away, four weeks at a time", "Qui est absent, quatre semaines à la fois", "Siapa yang cuti, empat minggu sekaligus")[l], tr("Type a Monday in B3. A square is an approved absence.", "Tapez un lundi en B3. Un carré est une absence acceptée.", "Ketik hari Senin di B3. Kotak berarti cuti disetujui.")[l], [22] + [8] * 20)
    c_.put("A3", tr("First Monday", "Premier lundi", "Senin pertama")[l], "ctext"); c_.put("B3", mon, "date"); c_.widths[1] = 12
    c_.put("A4", head[0], "head"); c_.heights[4] = 22
    days = [mon + dt.timedelta(7 * w + x) for w in range(4) for x in range(5)]
    for j, day in enumerate(days): c_.put(f"{L(1 + j)}4", day, "cday", f"$B$3+{(day - mon).days}")
    for i in range(NP):
        r, d = FIRST + i, who[i] if i < len(who) else None
        c_.put(f"A{r}", d[0] if d else "", "ctext", f"IF('{n_p}'!A{r}=\"\",\"\",'{n_p}'!A{r})")
        for j, day in enumerate(days):
            a = any(x[0] == i and x[4] == 0 and x[2] <= day <= x[3] for x in X)
            c = L(1 + j)
            c_.put(f"{c}{r}", "■" if d and a else "", "ctext", f'IF($A{r}="","",IF(COUNTIFS({Q("A")},$A{r},{Q("C")},"<="&{c}$4,{Q("D")},">="&{c}$4,{Q("F")},"{an[0]}")>0,"■",""))')
    c_.colour(f"B{FIRST}:U{pl}", f'B{FIRST}="■"', AMBER)
    h = Sheet(n_h, n_h, tr("Type the public holidays of your country. They are not counted as leave.", "Tapez les jours fériés de l'année. Ils ne sont pas décomptés.", "Isi hari libur nasional dan cuti bersama. Hari ini tidak dihitung sebagai cuti.")[l], [16, 40])
    h.head(tr(["Date", "Name"], ["Date", "Nom"], ["Tanggal", "Nama"])[l])
    for i in range(NH):
        d = hol[i] if i < len(hol) else (None, None)
        h.put(f"A{FIRST + i}", d[0], "date"); h.put(f"B{FIRST + i}", d[1], "text")
    lines = tr(["On Holidays, type the public holidays of the year.", "On Balances, type each person, their days per year and what they carried over.", "On Requests, add a line per request. Working days are counted without weekends and holidays.", "Before you answer, read Others away: it says how many colleagues are already off on those dates.", "On Calendar, type any Monday to see the next four weeks.", "The file counts whole working days, Monday to Friday. Check your contract and local law for the rules on leave."],
               ["Dans Jours fériés, tapez les jours fériés de l'année.", "Dans Soldes, tapez chaque personne, ses droits et son report.", "Dans Demandes, ajoutez une ligne par demande. Les jours ouvrés se comptent sans week-ends ni jours fériés.", "Avant de répondre, lisez Autres absents : combien de collègues sont déjà en congé à ces dates.", "Dans Calendrier, tapez un lundi pour voir les quatre semaines suivantes.", "Le fichier compte en jours ouvrés, du lundi au vendredi. Si votre entreprise compte en jours ouvrables, adaptez les droits."],
               ["Di Hari libur, isi hari libur nasional dan cuti bersama.", "Di Saldo cuti, isi nama, jatah setahun, dan sisa tahun lalu.", "Di Pengajuan, tambah satu baris per pengajuan. Hari kerja dihitung tanpa akhir pekan dan hari libur.", "Sebelum menjawab, lihat kolom Orang lain cuti: berapa rekan yang sudah cuti di tanggal itu.", "Di Kalender, ketik hari Senin mana saja untuk melihat empat minggu berikutnya.", "File ini menghitung Senin sampai Jumat. Kalau Sabtu juga hari kerja, sesuaikan jatahnya dan cek aturan perusahaan."])[l]
    save(file, [s, p, c_, h, help_sheet(l, lines, "leave-tracker-template", "custom-scheduling-system")])
    preview("leave-tracker-template", l, file, [n_r, n_p, n_c, n_h, HELP[l]], n_r, [head[i] for i in (0, 1, 2, 3, 4, 7, 6)], out, 6)


# ── 15. Gantt chart ─────────────────────────────────────────────────────────
def gantt(l):
    file = tr("gantt-chart-template.xlsx", "diagramme-de-gantt-excel.xlsx", "template-gantt-chart-excel.xlsx")[l]
    n_t, n_g = tr("Tasks", "Tâches", "Tugas")[l], tr("Gantt chart", "Diagramme de Gantt", "Gantt chart")[l]
    T = tr(["Agree the plan", "Order materials", "Prepare the site", "Build", "Test with the team", "Open"], ["Valider le plan", "Commander le matériel", "Préparer le lieu", "Réaliser les travaux", "Tester avec l'équipe", "Ouvrir"], ["Sepakati rencana", "Pesan bahan", "Siapkan lokasi", "Pengerjaan", "Uji coba dengan tim", "Pembukaan"])[l]
    who = tr(["Alex", "Sam"], ["Alex", "Sam"], ["Ayu", "Bagus"])[l]
    X = [(0, D(2026, 12, 14), None, 5, 1), (1, None, 1, 8, 1), (1, None, 1, 4, 0.5), (0, None, 2, 15, 0), (0, None, 4, 5, 0), (0, D(2027, 2, 15), None, 1, 0)]
    st = tr(["Done", "Late", "In progress", "To start"], ["Terminé", "En retard", "En cours", "À démarrer"], ["Selesai", "Terlambat", "Berjalan", "Belum mulai"])[l]
    N = 150
    last = FIRST + N - 1
    def wd(a, n):
        while n > 0:
            a += dt.timedelta(1); n -= a.weekday() < 5
        return a
    s = Sheet(n_t, tr("Tasks: type a start date, or the number of the task before", "Tâches : tapez une date de début, ou le numéro de la tâche d'avant", "Tugas: isi tanggal mulai, atau nomor tugas sebelumnya")[l], WHITE[l], [7, 34, 18, 14, 13, 14, 14, 14, 12, 15])
    head = tr(["No.", "Task", "Who", "Start (typed)", "After task no.", "Working days", "Starts", "Ends", "Done", "Status"], ["N°", "Tâche", "Qui", "Début (saisi)", "Après la tâche n°", "Jours ouvrés", "Commence", "Finit", "Fait", "Statut"], ["No.", "Tugas", "Siapa", "Mulai (diisi)", "Setelah tugas no.", "Hari kerja", "Mulai", "Selesai", "Progres", "Status"])[l]
    s.head(head)
    G, H, out = [], [], []
    for i in range(N):
        r, d = FIRST + i, X[i] if i < len(X) else None
        s.put(f"A{r}", i + 1 if d else "", "cnum", f'IF(B{r}="","",ROW()-{FIRST - 1})')
        for c, v, sty in zip("BCDEF", (T[i], who[d[0]], d[1], d[2], d[3]) if d else (None,) * 5, ("text", "text", "date", "num", "num")): s.put(f"{c}{r}", v, sty)
        if d:
            a = d[1] or wd(H[d[2] - 1], 1); b = wd(a, d[3] - 1); G.append(a); H.append(b)
            state = st[0] if d[4] >= 1 else st[1] if BUILD_DAY > b else st[2] if d[4] > 0 or BUILD_DAY >= a else st[3]
            out.append([str(i + 1), T[i], who[d[0]], show(a, l), show(b, l), f"{round(d[4] * 100)}%", state])
        else: a = b = state = ""
        dep = f'IF(E{r}="",IF(D{r}="","",D{r}),IFERROR(WORKDAY(INDEX(H${FIRST - 1}:H{r - 1},E{r}+1,1),1),""))'
        s.put(f"G{r}", a, "cdate", f'IF(B{r}="","",{dep})')
        s.put(f"H{r}", b, "cdate", f'IF(OR(G{r}="",SUM(F{r})<1),"",WORKDAY(G{r},F{r}-1))')
        s.put(f"I{r}", d[4] if d else None, "pct")
        s.put(f"J{r}", state, "ctext", f'IF(H{r}="","",IF(SUM(I{r})>=1,"{st[0]}",IF(TODAY()>H{r},"{st[1]}",IF(OR(SUM(I{r})>0,TODAY()>=G{r}),"{st[2]}","{st[3]}"))))')
    for a, c in ((0, GREEN), (1, RED), (2, AMBER)): s.colour(f"J{FIRST}:J{last}", f'$J{FIRST}="{st[a]}"', c)
    first, step = D(2026, 12, 14), 7
    g = Sheet(n_g, tr("Gantt chart", "Diagramme de Gantt", "Gantt chart")[l], tr("B3: first day shown. D3: days per column (1 = by day, 7 = by week, 30 = by month).", "B3 : premier jour affiché. D3 : jours par colonne (1 = par jour, 7 = par semaine, 30 = par mois).", "B3: hari pertama. D3: jumlah hari per kolom (1 = harian, 7 = mingguan, 30 = bulanan).")[l], [34] + [7] * 24)
    g.widths[1] = 12
    g.put("A3", tr("First day", "Premier jour", "Hari pertama")[l], "ctext"); g.put("B3", first, "date"); g.put("C3", tr("Step", "Pas", "Langkah")[l], "ctext"); g.put("D3", step, "num")
    g.options("D3", ["1", "7", "14", "30"])
    g.put("A4", head[1], "head"); g.heights[4] = 22
    for j in range(24): g.put(f"{L(1 + j)}4", first + dt.timedelta(j * step), "cday", f"$B$3+{j}*$D$3")
    for i in range(N):
        r, d = FIRST + i, X[i] if i < len(X) else None
        g.put(f"A{r}", T[i] if d else "", "ctext", f"IF('{n_t}'!B{r}=\"\",\"\",'{n_t}'!B{r})")
        for j in range(24):
            c, day = L(1 + j), first + dt.timedelta(j * step)
            v = ""
            if d and G[i] < day + dt.timedelta(step) and H[i] >= day:
                v = "■" if day + dt.timedelta(0) < G[i] + dt.timedelta(((H[i] - G[i]).days + 1) * d[4]) and d[4] > 0 else "□"
            a_, b_, p_ = f"'{n_t}'!$G{r}", f"'{n_t}'!$H{r}", f"SUM('{n_t}'!$I{r})"
            g.put(f"{c}{r}", v, "ctext", f'IF({b_}="","",IF(AND({a_}<{c}$4+$D$3,{b_}>={c}$4,OR($D$3>1,WEEKDAY({c}$4,2)<6)),IF(AND({p_}>0,{c}$4<{a_}+({b_}-{a_}+1)*{p_}),"■","□"),""))')
    g.colour(f"B{FIRST}:Y{last}", f'B{FIRST}="■"', GREEN); g.colour(f"B{FIRST}:Y{last}", f'B{FIRST}="□"', AMBER)
    lines = tr(["On Tasks, type one task per line, who does it, and how many working days it takes.", "Give the first task a start date. For the others, type the number of the task that must finish first: the dates follow.", "The task before must be higher in the list.", "Type the progress as a percentage. Status and colours follow.", "On Gantt chart, choose the first day and the step. Green is done, orange is planned.", "Weekends are skipped. Public holidays are not: add a day to the task if one falls inside."],
               ["Dans Tâches, tapez une tâche par ligne, la personne et le nombre de jours ouvrés.", "Donnez une date de début à la première. Pour les autres, tapez le numéro de la tâche à finir avant : les dates suivent.", "La tâche d'avant doit être plus haut dans la liste.", "Tapez l'avancement en pourcentage. Le statut et les couleurs suivent.", "Dans Diagramme de Gantt, choisissez le premier jour et le pas. Vert : fait. Orange : prévu.", "Les week-ends sont sautés, pas les jours fériés : ajoutez un jour à la tâche si besoin."],
               ["Di Tugas, tulis satu tugas per baris, siapa yang mengerjakan, dan berapa hari kerja.", "Isi tanggal mulai untuk tugas pertama. Untuk yang lain, isi nomor tugas yang harus selesai dulu: tanggalnya mengikuti.", "Tugas sebelumnya harus berada di atas dalam daftar.", "Isi progres dalam persen. Status dan warnanya mengikuti.", "Di Gantt chart, pilih hari pertama dan langkahnya. Hijau berarti selesai, oranye berarti rencana.", "Akhir pekan dilewati, hari libur nasional tidak: tambahkan satu hari kalau perlu."])[l]
    save(file, [s, g, help_sheet(l, lines, "gantt-chart-template", "custom-scheduling-system")])
    preview("gantt-chart-template", l, file, [n_t, n_g, HELP[l]], n_t, [head[i] for i in (0, 1, 2, 6, 7, 8, 9)], out, 6)


# ── 16. Asset register ──────────────────────────────────────────────────────
def assets(l):
    file = tr("asset-register-template.xlsx", "inventaire-materiel-excel.xlsx", "template-inventaris-barang-excel.xlsx")[l]
    n_a, n_c = tr("Assets", "Matériel", "Inventaris")[l], tr("By category", "Par catégorie", "Per kategori")[l]
    k = tr(1, 1, 15000)[l]
    cat = tr(["Computers", "Vehicles", "Machines", "Furniture", "Tools", "Other"], ["Informatique", "Véhicules", "Machines", "Mobilier", "Outillage", "Autre"], ["Komputer", "Kendaraan", "Mesin", "Furnitur", "Peralatan", "Lainnya"])[l]
    st = tr(["In use", "In repair", "In storage", "Sold or thrown away"], ["En service", "En réparation", "En réserve", "Vendu ou jeté"], ["Dipakai", "Diperbaiki", "Disimpan", "Dijual atau dibuang"])[l]
    al = tr(["Warranty ends soon", "Not seen for a year", "OK"], ["Garantie bientôt finie", "Pas vu depuis un an", "OK"], ["Garansi segera habis", "Setahun belum dicek", "OK"])[l]
    X = [("A-001", tr("Laptop, 14 inch", "Ordinateur portable 14 pouces", "Laptop 14 inci")[l], 0, "Alex" if l != "id" else "Ayu", D(2025, 2, 10), 1200, 4, D(2027, 2, 10), D(2026, 9, 1), 0), ("A-002", tr("Delivery van", "Fourgon", "Mobil boks")[l], 1, tr("Yard", "Dépôt", "Garasi")[l], D(2023, 6, 1), 18000, 5, None, D(2026, 9, 1), 0), ("A-003", tr("Coffee machine", "Machine à café", "Mesin kopi")[l], 2, tr("Shop", "Boutique", "Toko")[l], D(2021, 3, 15), 4500, 5, None, D(2025, 10, 5), 1)]
    N = 500
    last = FIRST + N - 1
    s = Sheet(n_a, tr("Everything your business owns", "Tout le matériel de l'entreprise", "Semua barang milik usaha")[l], WHITE[l], [10, 32, 17, 20, 14, 14, 11, 16, 16, 14, 14, 20, 22])
    head = tr(["Code", "Asset", "Category", "Who or where", "Bought on", "Price paid", "Years of use", "Lost per year", "Value today", "Warranty until", "Last seen", "State", "Alert"], ["Code", "Matériel", "Catégorie", "Qui ou où", "Acheté le", "Prix d'achat", "Années d'usage", "Perte par an", "Valeur aujourd'hui", "Garantie jusqu'au", "Vu le", "État", "Alerte"], ["Kode", "Barang", "Kategori", "Siapa atau di mana", "Tanggal beli", "Harga beli", "Umur pakai (tahun)", "Penyusutan per tahun", "Nilai sekarang", "Garansi sampai", "Terakhir dicek", "Kondisi", "Peringatan"])[l]
    s.head(head)
    out, calc = [], []
    for i in range(N):
        r, d = FIRST + i, X[i] if i < len(X) else None
        vals = (d[0], d[1], cat[d[2]], d[3], d[4], d[5] * k, d[6]) if d else (None,) * 7
        for c, v, sty in zip("ABCDEFG", vals, ("text", "text", "text", "text", "date", "money", "num")): s.put(f"{c}{r}", v, sty)
        if d:
            y = round(d[5] * k / d[6], 2); val = round(max(0, d[5] * k * (1 - (BUILD_DAY - d[4]).days / (d[6] * 365.25))), 2)
            a = al[0] if d[7] and 0 <= (d[7] - BUILD_DAY).days <= 60 else al[1] if (BUILD_DAY - d[8]).days > 365 else al[2]
            calc.append((d[2], d[5] * k, val)); out.append([d[0], d[1], d[3], show(d[5] * k, l, "money"), show(val, l, "money"), st[d[9]], a])
        else: y = val = a = ""
        ok = f'OR(E{r}="",SUM(F{r})=0,SUM(G{r})=0)'
        s.put(f"H{r}", y, "cmoney", f'IF({ok},"",ROUND(F{r}/G{r},2))')
        s.put(f"I{r}", val, "cmoney", f'IF({ok},"",IF(L{r}="{st[3]}",0,ROUND(MAX(0,F{r}*(1-(TODAY()-E{r})/(G{r}*365.25))),2)))')
        s.put(f"J{r}", d[7] if d else None, "date"); s.put(f"K{r}", d[8] if d else None, "date"); s.put(f"L{r}", st[d[9]] if d else None, "text")
        s.put(f"M{r}", a, "ctext", f'IF(OR($A{r}="",L{r}="{st[3]}"),"",IF(AND(J{r}<>"",J{r}>=TODAY(),SUM(J{r})-TODAY()<=60),"{al[0]}",IF(TODAY()-SUM(K{r})>365,"{al[1]}","{al[2]}")))')
    s.options(f"C{FIRST}:C{last}", f"'{n_c}'!$A${FIRST}:$A$24"); s.options(f"L{FIRST}:L{last}", st)
    s.colour(f"M{FIRST}:M{last}", f'$M{FIRST}="{al[0]}"', AMBER); s.colour(f"M{FIRST}:M{last}", f'$M{FIRST}="{al[1]}"', RED)
    c_ = Sheet(n_c, tr("Totals by category", "Totaux par catégorie", "Total per kategori")[l], WHITE[l], [28, 14, 18, 18])
    c_.head([head[2], tr("Number", "Nombre", "Jumlah")[l], head[5], head[8]])
    q_ = lambda c: f"'{n_a}'!${c}${FIRST}:${c}${last}"
    for i in range(20):
        r, d = FIRST + i, cat[i] if i < len(cat) else None
        c_.put(f"A{r}", d, "text")
        w = lambda f: f'IF($A{r}="","",{f})'
        mine = [x for x in calc if x[0] == i]
        c_.put(f"B{r}", len(mine) if d else "", "cnum", w(f'COUNTIFS({q_("C")},$A{r},{q_("L")},"<>{st[3]}")'))
        c_.put(f"C{r}", sum(x[1] for x in mine) if d else "", "cmoney", w(f'SUMIFS({q_("F")},{q_("C")},$A{r},{q_("L")},"<>{st[3]}")'))
        c_.put(f"D{r}", sum(x[2] for x in mine) if d else "", "cmoney", w(f'SUMIFS({q_("I")},{q_("C")},$A{r})'))
    c_.put("A26", tr("Total", "Total", "Total")[l], "ctext")
    for c, sty, v in (("B", "cnum", len(calc)), ("C", "cmoney", sum(x[1] for x in calc)), ("D", "cmoney", round(sum(x[2] for x in calc), 2))): c_.put(f"{c}26", v, sty, f"SUM({c}{FIRST}:{c}24)")
    lines = tr(["Give each object a code and stick a label on it.", "Type the purchase date, the price and how many years you expect to use it. The file works out what it loses each year and its value today.", "Once or twice a year, walk around with the list and type the date in Last seen. Objects not seen for a year turn red.", "Do not delete a sold object: choose Sold or thrown away. It leaves the totals and stays in your history.", "The value is an estimate in a straight line. Your accountant's figures follow the tax rules and may differ."],
               ["Donnez un code à chaque objet et collez une étiquette dessus.", "Tapez la date d'achat, le prix et les années d'usage prévues. Le fichier calcule la perte par an et la valeur du jour.", "Une ou deux fois par an, faites le tour avec la liste et tapez la date dans Vu le. Au-delà d'un an, la ligne passe en rouge.", "Ne supprimez pas un objet vendu : choisissez Vendu ou jeté. Il sort des totaux et reste dans l'historique.", "La valeur est une estimation linéaire. Les amortissements de votre comptable suivent les règles fiscales et peuvent différer."],
               ["Beri kode untuk setiap barang dan tempel labelnya.", "Isi tanggal beli, harga, dan umur pakai. File menghitung penyusutan per tahun dan nilainya sekarang.", "Sekali atau dua kali setahun, berkeliling dengan daftar ini dan isi tanggal di Terakhir dicek. Lebih dari setahun menjadi merah.", "Jangan hapus barang yang dijual: pilih Dijual atau dibuang. Barang keluar dari total tetapi tetap ada di riwayat.", "Nilainya perkiraan garis lurus. Penyusutan untuk pajak mengikuti aturan tersendiri: tanyakan ke akuntan."])[l]
    save(file, [s, c_, help_sheet(l, lines, "asset-register-template", "custom-inventory-system")])
    preview("asset-register-template", l, file, [n_a, n_c, HELP[l]], n_a, [head[i] for i in (0, 1, 3, 5, 8, 11, 12)], out, 6)


# ── 17. Sales tracker ───────────────────────────────────────────────────────
def sales(l):
    file = tr("sales-tracker-template.xlsx", "tableau-de-bord-commercial-excel.xlsx", "template-laporan-penjualan-sales-excel.xlsx")[l]
    n_d, n_b, n_s = tr("Deals", "Affaires", "Prospek")[l], tr("Dashboard", "Tableau de bord", "Dashboard")[l], tr("Settings", "Réglages", "Pengaturan")[l]
    k = tr(1, 1, 15000)[l]
    stg = tr(["New", "Meeting done", "Quote sent", "Negotiation", "Won", "Lost"], ["Nouveau", "Rendez-vous fait", "Devis envoyé", "Négociation", "Gagné", "Perdu"], ["Baru", "Sudah bertemu", "Penawaran terkirim", "Negosiasi", "Menang", "Kalah"])[l]
    pc = [0.1, 0.25, 0.5, 0.7, 1, 0]
    who = tr(["Alex", "Sam"], ["Alex", "Sam"], ["Ayu", "Bagus"])[l]
    cu = tr(["Hill Street Bakery", "Marlow Joinery", "Green Garage", "Oak Clinic", "Bay Studio"], ["Boulangerie du Pont", "Menuiserie Marlot", "Garage Vert", "Clinique du Chêne", "Studio de la Baie"], ["Toko Roti Melati", "Mebel Jati Makmur", "Bengkel Hijau", "Klinik Sehat", "Studio Teluk"])[l]
    X = [(0, 0, 4200, 4, D(2026, 10, 5), D(2026, 11, 12), None), (1, 1, 2600, 2, D(2026, 12, 3), D(2027, 1, 20), D(2026, 12, 22)), (2, 0, 6000, 3, D(2026, 11, 18), D(2027, 1, 15), D(2027, 1, 6)), (3, 1, 1800, 5, D(2026, 10, 20), D(2026, 12, 4), None), (4, 0, 3500, 0, D(2026, 12, 21), D(2027, 2, 28), None)]
    al = tr(["Follow up", "No next step", "OK"], ["À relancer", "Aucune suite prévue", "OK"], ["Hubungi lagi", "Belum ada rencana", "OK"])[l]
    N = 800
    last = FIRST + N - 1
    tgt = 3000 * k
    s = Sheet(n_d, tr("One line per possible sale", "Une ligne par vente possible", "Satu baris per peluang penjualan")[l], WHITE[l], [28, 26, 15, 15, 20, 14, 15, 15, 11, 16, 20])
    head = tr(["Customer", "What they want", "Salesperson", "Amount", "Stage", "Opened on", "Closing date", "Next action on", "Chance", "Weighted amount", "Alert"], ["Client", "Besoin", "Commercial", "Montant", "Étape", "Ouverte le", "Date de signature", "Prochaine action", "Chance", "Montant pondéré", "Alerte"], ["Pelanggan", "Kebutuhan", "Sales", "Nilai", "Tahap", "Tanggal masuk", "Tanggal closing", "Aksi berikutnya", "Peluang", "Nilai tertimbang", "Peringatan"])[l]
    s.head(head)
    S = lambda c, e: f"'{n_s}'!${c}${FIRST}:${c}${e}"
    out = []
    for i in range(N):
        r, d = FIRST + i, X[i] if i < len(X) else None
        for c, v, sty in zip("ABCDEFGH", (cu[d[0]], None, who[d[1]], d[2] * k, stg[d[3]], d[4], d[5], d[6]) if d else (None,) * 8, ("text", "text", "text", "money", "text", "date", "date", "date")): s.put(f"{c}{r}", v, sty)
        a = "" if not d or d[3] > 3 else al[1] if not d[6] else al[0] if BUILD_DAY >= d[6] else al[2]
        s.put(f"I{r}", pc[d[3]] if d else "", "cpct", f'IF(E{r}="","",IFERROR(INDEX({S("B", 10)},MATCH(E{r},{S("A", 10)},0)),0))')
        s.put(f"J{r}", d[2] * k * pc[d[3]] if d else "", "cmoney", f'IF(E{r}="","",ROUND(D{r}*I{r},2))')
        s.put(f"K{r}", a, "ctext", f"IF(OR(E{r}=\"\",E{r}='{n_s}'!$A$9,E{r}='{n_s}'!$A$10),\"\",IF(H{r}=\"\",\"{al[1]}\",IF(TODAY()>=H{r},\"{al[0]}\",\"{al[2]}\")))")
        if d: out.append([cu[d[0]], who[d[1]], show(d[2] * k, l, "money"), stg[d[3]], show(d[5], l), show(d[2] * k * pc[d[3]], l, "money"), a])
    s.options(f"C{FIRST}:C{last}", S("D", 24)); s.options(f"E{FIRST}:E{last}", S("A", 10))
    s.colour(f"K{FIRST}:K{last}", f'$K{FIRST}="{al[0]}"', RED); s.colour(f"K{FIRST}:K{last}", f'$K{FIRST}="{al[1]}"', AMBER); s.colour(f"K{FIRST}:K{last}", f'$K{FIRST}="{al[2]}"', GREEN)
    q_ = lambda c: f"'{n_d}'!${c}${FIRST}:${c}${last}"
    b = Sheet(n_b, tr("Sales dashboard", "Tableau de bord commercial", "Dashboard penjualan")[l], tr("Type the year in B3. Everything else is calculated.", "Tapez l'année en B3. Le reste se calcule.", "Ketik tahun di B3. Sisanya dihitung otomatis.")[l], [26, 14, 17, 17, 14], freeze=False)
    b.put("A3", tr("Year", "Année", "Tahun")[l], "ctext"); b.put("B3", 2026, "num")
    b.head([head[4], tr("Deals", "Affaires", "Jumlah")[l], head[3], head[9]])
    for i in range(6):
        r, mine = FIRST + i, [x for x in X if x[3] == i]
        b.put(f"A{r}", stg[i], "ctext", f"'{n_s}'!A{r}&\"\"")
        b.put(f"B{r}", len(mine), "cnum", f"COUNTIFS({q_('E')},$A{r})"); b.put(f"C{r}", sum(x[2] for x in mine) * k, "cmoney", f"SUMIFS({q_('D')},{q_('E')},$A{r})"); b.put(f"D{r}", sum(x[2] for x in mine) * k * pc[i], "cmoney", f"SUMIFS({q_('J')},{q_('E')},$A{r})")
    for c, h in zip("ABCD", tr(["Month", "Deals won", "Won", "Target"], ["Mois", "Ventes gagnées", "Montant gagné", "Objectif"], ["Bulan", "Jumlah menang", "Nilai menang", "Target"])[l]): b.put(f"{c}13", h, "head")
    b.put("E13", tr("Reached", "Atteint", "Tercapai")[l], "head")
    won = f"'{n_s}'!$A$9"
    for m in range(12):
        r, mine = 14 + m, [x for x in X if x[3] == 4 and x[5].year == 2026 and x[5].month == m + 1]
        cond = f'{q_("E")},{won},{q_("G")},">="&DATE($B$3,{m + 1},1),{q_("G")},"<"&DATE($B$3,{m + 2},1)'
        v = sum(x[2] for x in mine) * k
        b.put(f"A{r}", MONTHS[l][m].capitalize(), "ctext"); b.put(f"B{r}", len(mine), "cnum", f"COUNTIFS({cond})"); b.put(f"C{r}", v, "cmoney", f"SUMIFS({q_('D')},{cond})")
        b.put(f"D{r}", tgt, "cmoney", f"'{n_s}'!$F${FIRST}"); b.put(f"E{r}", v / tgt, "cpct", f'IF(D{r}=0,"",C{r}/D{r})')
    b.colour("E14:E25", "AND(ISNUMBER(E14),E14>=1)", GREEN)
    for c, h in zip("ABCDE", tr(["Salesperson", "Open deals", "Open amount", "Won", "Win rate"], ["Commercial", "Affaires ouvertes", "Montant ouvert", "Montant gagné", "Taux de réussite"], ["Sales", "Prospek terbuka", "Nilai terbuka", "Nilai menang", "Tingkat menang"])[l]): b.put(f"{c}28", h, "head")
    for i in range(20):
        r, d = 29 + i, who[i] if i < 2 else None
        mine = [x for x in X if x[1] == i]
        op = [x for x in mine if x[3] < 4]; w_ = [x for x in mine if x[3] == 4]; lo = [x for x in mine if x[3] == 5]
        b.put(f"A{r}", d or "", "ctext", f"IF('{n_s}'!D{FIRST + i}=\"\",\"\",'{n_s}'!D{FIRST + i})")
        w = lambda f: f'IF($A{r}="","",{f})'
        cl = f"COUNTIFS({q_('C')},$A{r},{q_('E')},{won})"; ls = f"COUNTIFS({q_('C')},$A{r},{q_('E')},'{n_s}'!$A$10)"
        ws = f"SUMIFS({q_('D')},{q_('C')},$A{r},{q_('E')},{won})"; lsa = f"SUMIFS({q_('D')},{q_('C')},$A{r},{q_('E')},'{n_s}'!$A$10)"
        b.put(f"B{r}", len(op) if d else "", "cnum", w(f"COUNTIFS({q_('C')},$A{r})-{cl}-{ls}")); b.put(f"C{r}", sum(x[2] for x in op) * k if d else "", "cmoney", w(f"SUMIFS({q_('D')},{q_('C')},$A{r})-{ws}-{lsa}"))
        b.put(f"D{r}", sum(x[2] for x in w_) * k if d else "", "cmoney", w(ws)); b.put(f"E{r}", (len(w_) / (len(w_) + len(lo)) if w_ or lo else "") if d else "", "cpct", w(f'IF({cl}+{ls}=0,"",{cl}/({cl}+{ls}))'))
    t = Sheet(n_s, tr("Stages, people and target", "Étapes, équipe et objectif", "Tahap, tim, dan target")[l], tr("Rename the stages if you like, but keep Won in A9 and Lost in A10.", "Renommez les étapes si besoin, mais gardez Gagné en A9 et Perdu en A10.", "Nama tahap boleh diganti, tetapi Menang tetap di A9 dan Kalah di A10.")[l], [24, 12, 4, 24, 4, 20])
    for c, h in (("A", head[4]), ("B", head[8]), ("D", head[2]), ("F", tr("Target per month", "Objectif par mois", "Target per bulan")[l])): t.put(f"{c}4", h, "head")
    for i in range(6): t.put(f"A{FIRST + i}", stg[i], "text"); t.put(f"B{FIRST + i}", pc[i], "pct")
    for i in range(20): t.put(f"D{FIRST + i}", who[i] if i < 2 else None, "text")
    t.put(f"F{FIRST}", tgt, "money")
    lines = tr(["On Settings, type your salespeople and the monthly target. The chances are a starting point: replace them with your own results after a few months.", "On Deals, add one line per possible sale. Move the stage forward as the talks advance.", "Always type the date of the next action. Red means today or late, orange means nobody has planned anything.", "When a deal is won or lost, type the real closing date.", "On Dashboard, read the weighted amount: it is what your open deals are worth on average, not what you will invoice."],
               ["Dans Réglages, tapez votre équipe et l'objectif du mois. Les chances sont un point de départ : remplacez-les par vos résultats après quelques mois.", "Dans Affaires, ajoutez une ligne par vente possible. Faites avancer l'étape au fil des échanges.", "Tapez toujours la date de la prochaine action. Rouge : aujourd'hui ou en retard. Orange : rien n'est prévu.", "Quand une affaire est gagnée ou perdue, tapez la vraie date.", "Dans Tableau de bord, lisez le montant pondéré : c'est la valeur moyenne des affaires ouvertes, pas ce que vous facturerez."],
               ["Di Pengaturan, isi nama sales dan target bulanan. Angka peluang hanya titik awal: ganti dengan hasil Anda sendiri setelah beberapa bulan.", "Di Prospek, tambah satu baris per peluang. Majukan tahapnya sesuai perkembangan.", "Selalu isi tanggal aksi berikutnya. Merah berarti hari ini atau terlambat, oranye berarti belum ada rencana.", "Saat menang atau kalah, isi tanggal closing yang sebenarnya.", "Di Dashboard, baca nilai tertimbang: itu nilai rata-rata prospek terbuka, bukan jumlah yang pasti ditagih."])[l]
    save(file, [s, b, t, help_sheet(l, lines, "sales-tracker-template", "custom-crm")])
    preview("sales-tracker-template", l, file, [n_d, n_b, n_s, HELP[l]], n_d, [head[i] for i in (0, 2, 3, 4, 6, 9, 10)], out, 6)


# ── 18. Loan schedule ───────────────────────────────────────────────────────
def loan(l):
    file = tr("loan-amortization-template.xlsx", "tableau-amortissement-excel.xlsx", "template-cicilan-pinjaman-excel.xlsx")[l]
    n_s, n_t = tr("Loan", "Emprunt", "Pinjaman")[l], tr("Schedule", "Échéancier", "Jadwal cicilan")[l]
    k = tr(1, 1, 10000)[l]
    amt, rate, n, start, extra = 30000 * k, tr(0.075, 0.042, 0.11)[l], 60, D(2027, 1, 5), 100 * k
    s = Sheet(n_s, tr("Loan and result", "Emprunt et résultat", "Pinjaman dan hasil")[l], tr("Fill in the white cells.", "Remplissez les cases blanches.", "Isi sel putih.")[l], [54, 20], freeze=False)
    for i, (a, v, sty) in enumerate(zip(tr(["Amount borrowed", "Interest rate per year", "Number of monthly payments (up to 360)", "Date of the first payment", "Extra paid each month (0 if none)"], ["Montant emprunté", "Taux d'intérêt annuel", "Nombre de mensualités (jusqu'à 360)", "Date de la première mensualité", "Remboursement anticipé par mois (0 si aucun)"], ["Jumlah pinjaman", "Bunga per tahun (efektif)", "Jumlah cicilan bulanan (sampai 360)", "Tanggal cicilan pertama", "Bayar lebih setiap bulan (0 kalau tidak)"])[l], (amt, rate, n, start, extra), ("money", "pct2", "num", "date", "money"))):
        s.put(f"A{4 + i}", a, "ctext"); s.put(f"B{4 + i}", v, sty)
    i_ = rate / 12
    pmt = round(amt * i_ / (1 - (1 + i_) ** -n), 2)
    t = Sheet(n_t, tr("Payment by payment", "Mensualité par mensualité", "Cicilan demi cicilan")[l], tr("Everything here is calculated.", "Tout est calculé.", "Semua dihitung otomatis.")[l], [8, 14, 18, 16, 16, 18, 18])
    head = tr(["No.", "Date", "Owed before", "Payment", "Interest", "Loan repaid", "Owed after"], ["N°", "Date", "Capital dû avant", "Mensualité", "Intérêts", "Capital remboursé", "Capital restant dû"], ["No.", "Tanggal", "Sisa sebelum", "Cicilan", "Bunga", "Pokok", "Sisa pinjaman"])[l]
    t.head(head)
    def run(ex):
        bal, res = amt, []
        for m in range(n):
            if bal <= 0: break
            it = round(bal * i_ + 1e-9, 2); pay = min(bal + it, pmt + ex) if m < n - 1 else bal + it
            pay = round(pay, 2); res.append((bal, pay, it, round(pay - it, 2), round(bal - pay + it, 2))); bal = res[-1][4]
        return res
    res, base = run(extra), run(0)
    out = []
    for m in range(360):
        r = FIRST + m
        x = res[m] if m < len(res) else None
        y, mo = divmod(start.month - 1 + m, 12)
        dd = min(start.day, [31, 29 if (start.year + y) % 4 == 0 else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo])
        day = D(start.year + y, mo + 1, dd)
        prev = f"'{n_s}'!$B$4" if m == 0 else f"G{r - 1}"
        t.put(f"A{r}", m + 1 if x else "", "cnum", f"IF('{n_s}'!$B$4>0,1,\"\")" if m == 0 else f"IF(OR(A{r - 1}=\"\",SUM(G{r - 1})<=0),\"\",{m + 1})")
        w = lambda f: f'IF($A{r}="","",{f})'
        t.put(f"B{r}", day if x else "", "cdate", w(f"EDATE('{n_s}'!$B$7,{m})"))
        t.put(f"C{r}", x[0] if x else "", "cmoney", w(prev))
        t.put(f"D{r}", x[1] if x else "", "cmoney", w(f"IF(A{r}>='{n_s}'!$B$6,ROUND(C{r}+E{r},2),ROUND(MIN(C{r}+E{r},'{n_s}'!$B$11+'{n_s}'!$B$8),2))"))
        t.put(f"E{r}", x[2] if x else "", "cmoney", w(f"ROUND(C{r}*'{n_s}'!$B$5/12,2)"))
        t.put(f"F{r}", x[3] if x else "", "cmoney", w(f"ROUND(D{r}-E{r},2)")); t.put(f"G{r}", x[4] if x else "", "cmoney", w(f"ROUND(C{r}-F{r},2)"))
        if x and m < 6: out.append([str(m + 1), show(day, l), *(show(v, l, "money") for v in (x[1], x[2], x[3], x[4]))])
    end = FIRST + 359
    q_ = lambda c: f"'{n_t}'!${c}${FIRST}:${c}${end}"
    s.put("A10", tr("Result", "Résultat", "Hasil")[l], "head"); s.put("B10", None, "head")
    ti, plain = round(sum(x[2] for x in res), 2), round(pmt * n - amt, 2)
    lastd = D(start.year + (start.month - 1 + len(res) - 1) // 12, (start.month - 1 + len(res) - 1) % 12 + 1, 1)
    ym = (lastd.year, lastd.month); dm = [31, 29 if ym[0] % 4 == 0 else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][ym[1] - 1]
    lastd = D(ym[0], ym[1], min(start.day, dm))
    for i, (a, v, fm, sty) in enumerate(zip(tr(["Monthly payment", "Total interest with your extra payments", "Total interest without them", "Interest saved", "Number of payments", "Last payment on"], ["Mensualité", "Intérêts au total, avec vos remboursements anticipés", "Intérêts au total, sans eux", "Intérêts économisés", "Nombre de mensualités", "Dernière mensualité le"], ["Cicilan per bulan", "Total bunga dengan bayar lebih", "Total bunga tanpa bayar lebih", "Bunga yang dihemat", "Jumlah cicilan", "Cicilan terakhir"])[l], (pmt, ti, plain, round(plain - ti, 2), len(res), lastd),
                                                 ("IF(B5=0,ROUND(B4/B6,2),ROUND(B4*(B5/12)/(1-(1+B5/12)^-B6),2))", f"SUM({q_('E')})", "ROUND(B11*B6-B4,2)", "IF(B8>0,ROUND(B13-B12,2),0)", f"MAX({q_('A')})", f"MAX({q_('B')})"), ("cmoney", "cmoney", "cmoney", "cmoney", "cnum", "cdate"))):
        s.put(f"A{11 + i}", a, "ctext"); s.put(f"B{11 + i}", v, sty, fm)
    lines = tr(["On Loan, type the amount, the yearly rate, the number of payments and the first date.", "Read the monthly payment, then open Schedule: it splits every payment into interest and loan repaid.", "Type an extra amount per month to see how much interest it saves and how much earlier you finish.", "Fees and insurance are not included. Ask the bank for the total cost, and whether it charges for early repayment.", "In your accounts, only the interest is a cost. The loan repaid is not."],
               ["Dans Emprunt, tapez le montant, le taux annuel, le nombre de mensualités et la première date.", "Lisez la mensualité, puis ouvrez Échéancier : chaque paiement est séparé en intérêts et en capital.", "Tapez un remboursement anticipé mensuel pour voir les intérêts économisés et la nouvelle date de fin.", "Les frais de dossier, l'assurance et la garantie ne sont pas compris. Demandez le TAEG et les frais de remboursement anticipé à la banque.", "En comptabilité, seuls les intérêts sont une charge. Le capital remboursé n'en est pas une."],
               ["Di Pinjaman, isi jumlah, bunga efektif per tahun, jumlah cicilan, dan tanggal pertama.", "Lihat cicilan per bulan, lalu buka Jadwal cicilan: setiap pembayaran dibagi menjadi bunga dan pokok.", "Isi bayar lebih per bulan untuk melihat bunga yang dihemat dan kapan lunas.", "Biaya admin, provisi, dan asuransi tidak termasuk. Tanyakan juga penalti pelunasan dipercepat.", "Untuk bunga flat, minta bunga efektifnya ke bank atau leasing: angkanya berbeda jauh."])[l]
    save(file, [s, t, help_sheet(l, lines, "loan-amortization-template", "custom-client-portal")])
    preview("loan-amortization-template", l, file, [n_s, n_t, HELP[l]], n_t, [head[i] for i in (0, 1, 3, 4, 5, 6)], out, -1)


# ── 19. Break-even ──────────────────────────────────────────────────────────
def breakeven(l):
    file = tr("break-even-template.xlsx", "seuil-de-rentabilite-excel.xlsx", "template-bep-excel.xlsx")[l]
    n_r, n_p, n_f = tr("Result", "Résultat", "Hasil")[l], tr("Products", "Produits", "Produk")[l], tr("Fixed costs", "Charges fixes", "Biaya tetap")[l]
    k = tr(1, 1, 5000)[l]
    F = list(zip(tr(["Rent", "Wages and payroll taxes", "Energy and internet", "Insurance", "Software", "Loan interest", "Accountant"], ["Loyer", "Salaires et cotisations", "Énergie et internet", "Assurances", "Logiciels", "Intérêts d'emprunt", "Comptable"], ["Sewa", "Gaji dan BPJS", "Listrik dan internet", "Asuransi", "Aplikasi", "Bunga pinjaman", "Akuntan"])[l], [1500, 5200, 420, 180, 120, 150, 230]))
    X = list(zip(tr(["Repair, standard", "Repair, large", "Parts sold"], ["Réparation simple", "Réparation lourde", "Pièces vendues"], ["Servis ringan", "Servis besar", "Suku cadang"])[l], [80, 240, 35], [12, 60, 21], [70, 22, 90]))
    NF, NP = 40, 100
    fl, pl = FIRST + NF - 1, FIRST + NP - 1
    f = Sheet(n_f, tr("Costs you pay even if you sell nothing", "Ce que vous payez même sans rien vendre", "Biaya yang tetap dibayar walau tidak ada penjualan")[l], WHITE[l], [40, 20, 40])
    f.head(tr(["Cost", "Per month (ex tax)", "Note"], ["Charge", "Par mois (HT)", "Note"], ["Biaya", "Per bulan", "Catatan"])[l])
    for i in range(NF):
        d = F[i] if i < len(F) else (None, None)
        f.put(f"A{FIRST + i}", d[0], "text"); f.put(f"B{FIRST + i}", d[1] * k if d[1] else None, "money"); f.put(f"C{FIRST + i}", None, "text")
    p = Sheet(n_p, tr("What each sale brings in", "Ce que rapporte chaque vente", "Yang dihasilkan setiap penjualan")[l], WHITE[l], [32, 16, 18, 16, 16, 12, 17, 17])
    head = tr(["Product or service", "Price ex tax", "Cost of one sale", "Sales per month", "Margin on one", "Margin", "Sales amount", "Total margin"], ["Produit ou service", "Prix HT", "Coût d'une vente", "Ventes par mois", "Marge unitaire", "Marge", "Chiffre d'affaires", "Marge totale"], ["Produk atau jasa", "Harga jual", "Biaya per unit", "Penjualan per bulan", "Margin per unit", "Margin", "Omzet", "Total margin"])[l]
    p.head(head)
    out = []
    for i in range(NP):
        r, d = FIRST + i, X[i] if i < len(X) else None
        for c, v, sty in zip("ABCD", (d[0], d[1] * k, d[2] * k, d[3]) if d else (None,) * 4, ("text", "money", "money", "num")): p.put(f"{c}{r}", v, sty)
        w = lambda e: f'IF(OR($A{r}="",SUM(B{r})=0),"",{e})'
        v = ((d[1] - d[2]) * k, (d[1] - d[2]) / d[1], d[1] * d[3] * k, (d[1] - d[2]) * d[3] * k) if d else ("",) * 4
        for c, a, e, sty in zip("EFGH", v, (f"B{r}-C{r}", f"E{r}/B{r}", f"B{r}*D{r}", f"E{r}*D{r}"), ("cmoney", "cpct", "cmoney", "cmoney")): p.put(f"{c}{r}", a, sty, w(e))
        if d: out.append([d[0], show(d[1] * k, l, "money"), show(d[2] * k, l, "money"), str(d[3]), show(v[0], l, "money"), f"{round(v[1] * 100)}%", show(v[3], l, "money")])
    p.colour(f"E{FIRST}:E{pl}", f'AND(E{FIRST}<>"",SUM(E{FIRST})<=0)', RED)
    s = Sheet(n_r, tr("Your break-even point", "Votre seuil de rentabilité", "Titik impas (BEP) Anda")[l], tr("Fill in the white cells. The rest comes from the two other sheets.", "Remplissez les cases blanches. Le reste vient des deux autres feuilles.", "Isi sel putih. Sisanya dari dua sheet lain.")[l], [58, 20, 20], freeze=False)
    fix, rev, mar = sum(x[1] for x in F) * k, sum(x[1] * x[3] for x in X) * k, sum((x[1] - x[2]) * x[3] for x in X) * k
    var = rev - mar
    s.put("A4", None, "head"); s.put("B4", tr("Today", "Aujourd'hui", "Sekarang")[l], "head"); s.put("C4", tr("Your test", "Votre test", "Tes Anda")[l], "head")
    dy, pch, cch, fch = 22, -0.05, 0.05, 0.1
    names = tr(["Days open per month", "Test: change in prices", "Test: change in cost of sales", "Test: change in fixed costs", "Fixed costs per month", "Sales per month", "Margin on sales", "Break-even: sales needed per month", "Break-even: sales needed per open day", "Profit or loss per month", "Sales can fall by, before a loss"],
               ["Jours d'ouverture par mois", "Test : évolution des prix", "Test : évolution du coût des ventes", "Test : évolution des charges fixes", "Charges fixes par mois", "Chiffre d'affaires par mois", "Taux de marge", "Seuil de rentabilité par mois", "Seuil de rentabilité par jour d'ouverture", "Bénéfice ou perte par mois", "Baisse possible des ventes avant une perte"],
               ["Hari buka per bulan", "Tes: perubahan harga jual", "Tes: perubahan biaya per unit", "Tes: perubahan biaya tetap", "Biaya tetap per bulan", "Omzet per bulan", "Persentase margin", "BEP: omzet yang dibutuhkan per bulan", "BEP: omzet yang dibutuhkan per hari buka", "Laba atau rugi per bulan", "Penjualan boleh turun sebelum rugi"])[l]
    for i, x in enumerate(names): s.put(f"A{5 + i}", x, "ctext")
    s.put("B5", dy, "num"); s.put("C5", dy, "cnum", "B5")
    for r, v in ((6, pch), (7, cch), (8, fch)): s.put(f"B{r}", None, "ctext"); s.put(f"C{r}", v, "pct")
    Pq = lambda c: f"'{n_p}'!${c}${FIRST}:${c}${pl}"
    for c, a, b_, c_, fm9, fm10, cost in (("B", fix, rev, var, f"SUM('{n_f}'!$B${FIRST}:$B${fl})", f"SUM({Pq('G')})", f"(SUM({Pq('G')})-SUM({Pq('H')}))"), ("C", fix * (1 + fch), rev * (1 + pch), var * (1 + cch), "B9*(1+C8)", "B10*(1+C6)", f"((SUM({Pq('G')})-SUM({Pq('H')}))*(1+C7))")):
        mr = (b_ - c_) / b_; be = a / mr
        for r, v, fm, sty in ((9, a, fm9, "cmoney"), (10, b_, fm10, "cmoney"), (11, mr, f'IF({c}10=0,"",({c}10-{cost})/{c}10)', "cpct"), (12, be, f'IF(SUM({c}11)<=0,"",{c}9/{c}11)', "cmoney"), (13, be / dy, f'IF(OR({c}12="",SUM({c}5)=0),"",{c}12/{c}5)', "cmoney"), (14, b_ - c_ - a, f"{c}10-{cost}-{c}9", "cmoney"), (15, 1 - be / b_, f'IF(OR({c}12="",{c}10=0),"",1-{c}12/{c}10)', "cpct")):
            s.put(f"{c}{r}", v, sty, fm)
    s.colour("B14:C15", "AND(ISNUMBER(B14),B14<0)", RED); s.colour("B14:C15", "AND(ISNUMBER(B14),B14>0)", GREEN)
    lines = tr(["On Fixed costs, type what you pay every month even with no sales. Divide yearly bills by twelve, and include a normal wage for yourself.", "On Products, type the price without tax, what one sale costs you, and how many you sell in a normal month.", "On Result, read the sales you need per month and per open day.", "Use the test column to see what a price cut or a rent rise does before you decide.", "A product with a negative margin turns red: selling more of it makes the loss bigger."],
               ["Dans Charges fixes, tapez ce que vous payez chaque mois même sans vente. Divisez les factures annuelles par douze, et comptez un salaire normal pour vous.", "Dans Produits, tapez le prix HT, ce que coûte une vente et le nombre vendu dans un mois normal.", "Dans Résultat, lisez le chiffre d'affaires nécessaire par mois et par jour d'ouverture.", "La colonne de test montre l'effet d'une baisse de prix ou d'une hausse de loyer avant de décider.", "Un produit à marge négative passe en rouge : en vendre plus augmente la perte."],
               ["Di Biaya tetap, isi yang dibayar setiap bulan walau tidak ada penjualan. Bagi tagihan tahunan dengan dua belas, dan masukkan gaji wajar untuk Anda.", "Di Produk, isi harga jual, biaya untuk satu unit, dan jumlah terjual di bulan biasa.", "Di Hasil, lihat omzet yang dibutuhkan per bulan dan per hari buka.", "Pakai kolom tes untuk melihat akibat turun harga atau naik sewa sebelum memutuskan.", "Produk dengan margin negatif menjadi merah: menjual lebih banyak justru memperbesar kerugian."])[l]
    save(file, [s, p, f, help_sheet(l, lines, "break-even-template", "custom-client-portal")])
    preview("break-even-template", l, file, [n_r, n_p, n_f, HELP[l]], n_p, [head[i] for i in (0, 1, 2, 3, 4, 5, 7)], out, -1)


# ── 21-27. Projects, production, suppliers, indicators, work orders, actions, prices ──
def grid(s, n, rows, typed, calc):
    """n rows: typed columns first, then calculated ones. rows = (typed values, calculated values); calc = (style, formula of row r)."""
    for i in range(n):
        r = FIRST + i
        a, b = rows[i] if i < len(rows) else ((None,) * len(typed), ("",) * len(calc))
        assert len(a) == len(typed) and len(b) == len(calc), (s.name, a, b)
        for c, (v, sty) in enumerate(zip(a, typed)):
            s.put(f"{L(c)}{r}", v, sty)
        for c, (v, (sty, f)) in enumerate(zip(b, calc), len(typed)):
            s.put(f"{L(c)}{r}", v, sty, f(r))


def rng(sheet, col, n):
    return f"'{sheet}'!${col}${FIRST}:${col}${FIRST + n - 1}"


def states(s, col, n, pairs):
    for text, c in pairs:
        s.colour(f"{col}{FIRST}:{col}{FIRST + n - 1}", f'${col}{FIRST}="{text}"', c)


def percent(v, l):
    return f"{round(v * 100)}{' %' if l == 'fr' else '%'}"


def projects(l):
    slug = "project-tracker-template"
    file = tr("project-tracker-template.xlsx", "suivi-de-projet-excel.xlsx", "template-project-tracker.xlsx")[l]
    n_p, n_t, n_w = tr("Projects", "Projets", "Proyek")[l], tr("Tasks", "Tâches", "Tugas")[l], tr("People", "Équipe", "Tim")[l]
    done, late, week, later, nodate = st = tr(["Done", "Late", "This week", "Later", "No date"], ["Terminé", "En retard", "Cette semaine", "Plus tard", "Sans date"], ["Selesai", "Terlambat", "Minggu ini", "Nanti", "Tanpa tanggal"])[l]
    ps = tr(["Done", "Deadline passed", "At risk", "On track", "No tasks"], ["Terminé", "Échéance dépassée", "À surveiller", "Dans les temps", "Sans tâche"], ["Selesai", "Lewat tenggat", "Perlu perhatian", "Sesuai rencana", "Belum ada tugas"])[l]
    pr = tr(["High", "Normal", "Low"], ["Haute", "Normale", "Basse"], ["Tinggi", "Normal", "Rendah"])[l]
    P = list(zip(tr(["New website", "Shop refit", "Hire two people"], ["Nouveau site web", "Travaux du magasin", "Recruter deux personnes"], ["Website baru", "Renovasi toko", "Rekrut dua orang"])[l], ("Alex", "Sam", "Nina"), (D(2027, 1, 29), D(2027, 2, 26), D(2027, 1, 15))))
    tn = tr(["Write the texts", "Choose the photos", "Test on phones", "Get three quotes", "Order the counter", "Publish the job ad", "First interviews"], ["Écrire les textes", "Choisir les photos", "Tester sur téléphone", "Demander trois devis", "Commander le comptoir", "Publier l'annonce", "Premiers entretiens"], ["Tulis teks", "Pilih foto", "Tes di HP", "Minta tiga penawaran", "Pesan meja kasir", "Pasang lowongan", "Wawancara pertama"])[l]
    T = [(0, tn[0], "Alex", 0, D(2026, 12, 18), 1), (0, tn[1], "Nina", 1, D(2026, 12, 28), .5), (0, tn[2], "Sam", 1, D(2027, 1, 22), 0), (1, tn[3], "Sam", 0, D(2027, 1, 5), .6), (1, tn[4], "Sam", 1, D(2027, 1, 29), 0), (2, tn[5], "Nina", 0, D(2026, 12, 22), 1), (2, tn[6], "Nina", 0, D(2027, 1, 12), 0)]
    NP, NT, NW = 40, 500, 30

    def status(d):
        return done if d[5] >= 1 else late if d[4] < BUILD_DAY else week if d[4] <= BUILD_DAY + dt.timedelta(7) else later
    t = Sheet(n_t, tr("Every task, one line each", "Toutes les tâches, une par ligne", "Semua tugas, satu baris per tugas")[l], WHITE[l], [26, 36, 16, 12, 14, 12, 12, 16])
    t.head(tr(["Project", "Task", "Who", "Priority", "Due", "Done", "Days left", "Status"], ["Projet", "Tâche", "Qui", "Priorité", "Échéance", "Avancement", "Jours restants", "Statut"], ["Proyek", "Tugas", "Siapa", "Prioritas", "Tenggat", "Progres", "Sisa hari", "Status"])[l])
    grid(t, NT, [((P[d[0]][0], d[1], d[2], pr[d[3]], d[4], d[5]), ("" if d[5] >= 1 else (d[4] - BUILD_DAY).days, status(d))) for d in T],
         ("text", "text", "text", "text", "date", "pct"),
         (("cnum", lambda r: f'IF(OR(B{r}="",E{r}="",F{r}>=1),"",E{r}-TODAY())'),
          ("ctext", lambda r: f'IF(B{r}="","",IF(F{r}>=1,"{done}",IF(E{r}="","{nodate}",IF(E{r}<TODAY(),"{late}",IF(E{r}<=TODAY()+7,"{week}","{later}")))))')))
    t.options(f"A{FIRST}:A{FIRST + NT - 1}", rng(n_p, "A", NP)); t.options(f"C{FIRST}:C{FIRST + NT - 1}", rng(n_w, "A", NW)); t.options(f"D{FIRST}:D{FIRST + NT - 1}", pr)
    states(t, "H", NT, ((done, GREEN), (late, RED), (week, AMBER)))
    s = Sheet(n_p, tr("Your projects at a glance", "Vos projets en un coup d'œil", "Semua proyek dalam satu layar")[l], WHITE[l], [28, 16, 14, 10, 10, 10, 13, 20])
    head = tr(["Project", "Lead", "Deadline", "Tasks", "Done", "Late", "Progress", "Status"], ["Projet", "Responsable", "Échéance", "Tâches", "Terminées", "En retard", "Avancement", "Statut"], ["Proyek", "Penanggung jawab", "Tenggat", "Tugas", "Selesai", "Terlambat", "Progres", "Status"])[l]
    s.head(head)
    R = []
    for i, p in enumerate(P):
        m = [d for d in T if d[0] == i]
        a, b, c = len(m), sum(status(d) == done for d in m), sum(status(d) == late for d in m)
        R.append((p, (a, b, c, sum(d[5] for d in m) / a, ps[0] if a == b else ps[1] if p[2] < BUILD_DAY else ps[2] if c else ps[3])))
    A, H, F = rng(n_t, "A", NT), rng(n_t, "H", NT), rng(n_t, "F", NT)
    w = lambda r, f: f'IF($A{r}="","",{f})'
    grid(s, NP, R, ("text", "text", "date"), (
        ("cnum", lambda r: w(r, f"COUNTIFS({A},$A{r})")), ("cnum", lambda r: w(r, f'COUNTIFS({A},$A{r},{H},"{done}")')), ("cnum", lambda r: w(r, f'COUNTIFS({A},$A{r},{H},"{late}")')),
        ("cpct", lambda r: w(r, f"IF(D{r}=0,0,SUMIFS({F},{A},$A{r})/D{r})")),
        ("ctext", lambda r: w(r, f'IF(D{r}=0,"{ps[4]}",IF(E{r}=D{r},"{ps[0]}",IF(AND(C{r}<>"",C{r}<TODAY()),"{ps[1]}",IF(F{r}>0,"{ps[2]}","{ps[3]}"))))'))))
    states(s, "H", NP, ((ps[0], GREEN), (ps[1], RED), (ps[2], AMBER)))
    g = Sheet(n_w, tr("Who has too much on their plate?", "Qui est surchargé ?", "Siapa yang terlalu banyak tugas?")[l], WHITE[l], [22, 16, 12, 16])
    g.head(tr(["Name", "Open tasks", "Late", "Due in 7 days"], ["Nom", "Tâches ouvertes", "En retard", "À finir sous 7 jours"], ["Nama", "Tugas terbuka", "Terlambat", "Tenggat 7 hari"])[l])
    C = rng(n_t, "C", NT)
    cnt = lambda n, x: sum(d[2] == n and status(d) in x for d in T)
    grid(g, NW, [((n,), (cnt(n, (late, week, later)), cnt(n, (late,)), cnt(n, (week,)))) for n in ("Alex", "Nina", "Sam")], ("text",), (
        ("cnum", lambda r: w(r, f'COUNTIFS({C},$A{r})-COUNTIFS({C},$A{r},{H},"{done}")')), ("cnum", lambda r: w(r, f'COUNTIFS({C},$A{r},{H},"{late}")')), ("cnum", lambda r: w(r, f'COUNTIFS({C},$A{r},{H},"{week}")'))))
    lines = tr(["On Projects, type each project, the person leading it and the deadline.", "On People, type the names of your team.", "On Tasks, add one line per task. Choose the project and the person from the lists.", "Type 100% when a task is finished. Half done is 50%: do not look for a more exact figure.", "Open Projects once a week and read the red and orange lines first."],
               ["Dans Projets, tapez chaque projet, la personne responsable et l'échéance.", "Dans Équipe, tapez les prénoms de votre équipe.", "Dans Tâches, ajoutez une ligne par tâche. Choisissez le projet et la personne dans les listes.", "Tapez 100 % quand une tâche est finie. À moitié faite, c'est 50 % : inutile d'être plus précis.", "Ouvrez Projets une fois par semaine et lisez d'abord les lignes rouges et orange."],
               ["Di Proyek, isi setiap proyek, penanggung jawab, dan tenggatnya.", "Di Tim, isi nama anggota tim Anda.", "Di Tugas, tambah satu baris per tugas. Pilih proyek dan orangnya dari daftar.", "Isi 100% saat tugas selesai. Setengah jadi berarti 50%: tidak perlu lebih rinci.", "Buka Proyek sekali seminggu dan baca baris merah dan oranye dulu."])[l]
    save(file, [s, t, g, help_sheet(l, lines, slug, "custom-client-portal")])
    preview(slug, l, file, [n_p, n_t, n_w, HELP[l]], n_p, head, [[p[0], p[1], show(p[2], l), *map(str, v[:3]), percent(v[3], l), v[4]] for p, v in R], 7)


def production(l):
    slug = "production-schedule-template"
    file = tr("production-schedule-template.xlsx", "planning-de-production-excel.xlsx", "template-jadwal-produksi.xlsx")[l]
    n_o, n_p, n_l = tr("Orders", "Ordres", "Pesanan")[l], tr("Products", "Produits", "Produk")[l], tr("Load", "Charge", "Beban")[l]
    done, late, today, plan, noday = tr(["Done", "Late", "Today", "Planned", "No day yet"], ["Terminé", "En retard", "Aujourd'hui", "Prévu", "Sans date"], ["Selesai", "Terlambat", "Hari ini", "Terjadwal", "Belum dijadwalkan"])[l]
    P = list(zip(tr(["Oak table", "Oak chair", "Wall shelf"], ["Table en chêne", "Chaise en chêne", "Étagère murale"], ["Meja jati", "Kursi jati", "Rak dinding"])[l], (.5, 2, 6), (45, 30, 15)))
    W = list(zip(tr(["Cutting", "Assembly", "Finishing"], ["Découpe", "Montage", "Finition"], ["Pemotongan", "Perakitan", "Finishing"])[l], (8, 8, 7)))
    O = [(0, 6, 0, D(2026, 12, 29), 4), (1, 24, 1, D(2026, 12, 30), 0), (2, 30, 2, D(2026, 12, 30), 30), (0, 4, 1, D(2027, 1, 4), 0), (1, 12, 2, D(2027, 1, 5), 0)]
    NO, NP, NW, NDAY = 500, 100, 10, 14

    def hours(d):
        left = d[1] - d[4]
        return 0 if left <= 0 else round(left / P[d[0]][1] + (P[d[0]][2] / 60 if d[4] == 0 else 0), 2)

    def status(d):
        return done if d[4] >= d[1] else late if d[3] < BUILD_DAY else today if d[3] == BUILD_DAY else plan
    s = Sheet(n_o, tr("What to make, where and when", "Quoi produire, où et quand", "Apa yang dibuat, di mana, kapan")[l], WHITE[l], [12, 26, 12, 16, 15, 12, 13, 14, 18])
    head = tr(["Order", "Product", "Quantity", "Station", "Planned day", "Made", "Hours left", "Ready", "Status"], ["Ordre", "Produit", "Quantité", "Poste", "Jour prévu", "Fabriqué", "Heures restantes", "Avancement", "Statut"], ["Nomor", "Produk", "Jumlah", "Stasiun", "Hari produksi", "Sudah jadi", "Sisa jam", "Progres", "Status"])[l]
    s.head(head)
    pre = tr("PO", "OF", "SPK")[l]
    R = [((f"{pre}-{i + 101}", P[d[0]][0], d[1], W[d[2]][0], d[3], d[4]), (hours(d), min(1, d[4] / d[1]), status(d))) for i, d in enumerate(O)]
    look = lambda c, r: f"INDEX({rng(n_p, c, NP)},MATCH(B{r},{rng(n_p, 'A', NP)},0))"
    no = lambda r, f: f'IF(OR(A{r}="",C{r}=""),"",{f})'
    grid(s, NO, R, ("text", "text", "num", "text", "date", "num"), (
        ("cnum", lambda r: no(r, f'IF(F{r}>=C{r},0,IFERROR(ROUND((C{r}-F{r})/{look("B", r)}+IF(F{r}=0,{look("C", r)}/60,0),2),""))')),
        ("cpct", lambda r: no(r, f"IF(C{r}=0,0,MIN(1,F{r}/C{r}))")),
        ("ctext", lambda r: no(r, f'IF(F{r}>=C{r},"{done}",IF(E{r}="","{noday}",IF(E{r}<TODAY(),"{late}",IF(E{r}=TODAY(),"{today}","{plan}"))))'))))
    s.options(f"B{FIRST}:B{FIRST + NO - 1}", rng(n_p, "A", NP)); s.options(f"D{FIRST}:D{FIRST + NO - 1}", rng(n_l, "A", NW))
    states(s, "I", NO, ((done, GREEN), (late, RED), (today, AMBER)))
    p = Sheet(n_p, tr("How long each product takes", "Combien de temps demande chaque produit", "Berapa lama setiap produk dibuat")[l], WHITE[l], [30, 18, 20])
    p.head(tr(["Product", "Units per hour", "Setup, in minutes"], ["Produit", "Unités par heure", "Réglage, en minutes"], ["Produk", "Unit per jam", "Persiapan (menit)"])[l])
    grid(p, NP, [(x, ()) for x in P], ("text", "num", "num"), ())
    g = Sheet(n_l, tr("Hours planned per station, over 14 days", "Heures prévues par poste, sur 14 jours", "Jam terjadwal per stasiun, selama 14 hari")[l], tr("Type the first day in B3. Red: more hours than the station has. Orange: above 80%.", "Tapez le premier jour en B3. Rouge : plus d'heures que le poste n'en a. Orange : plus de 80 %.", "Ketik hari pertama di B3. Merah: melebihi jam stasiun. Oranye: di atas 80%.")[l], [20, 14] + [8] * NDAY)
    g.put("A3", tr("From", "Du", "Dari")[l], "ctext"); g.put("B3", D(2026, 12, 28), "date")
    g.head(tr(["Station", "Hours per day"], ["Poste", "Heures par jour"], ["Stasiun", "Jam per hari"])[l])
    for k in range(NDAY):
        g.put(f"{L(2 + k)}4", D(2026, 12, 28) + dt.timedelta(k), "cday", f"$B$3+{k}")
    total = lambda w, day: sum(hours(d) for d in O if d[2] == w and d[3] == day) or ""
    so = f"SUMIFS({rng(n_o, 'G', NO)},{rng(n_o, 'D', NO)},$A%d,{rng(n_o, 'E', NO)},%s$4)"
    grid(g, NW, [(x, tuple(total(i, D(2026, 12, 28) + dt.timedelta(k)) for k in range(NDAY))) for i, x in enumerate(W)], ("text", "num"),
         [("cnum", lambda r, c=L(2 + k): f'IF($A{r}="","",IF({so % (r, c)}=0,"",{so % (r, c)}))') for k in range(NDAY)])
    a = f"C{FIRST}:{L(1 + NDAY)}{FIRST + NW - 1}"
    g.colour(a, f"AND(ISNUMBER(C{FIRST}),C{FIRST}>$B{FIRST})", RED); g.colour(a, f"AND(ISNUMBER(C{FIRST}),C{FIRST}>0.8*$B{FIRST})", AMBER); g.colour(a, f"ISNUMBER(C{FIRST})", GREEN)
    lines = tr(["On Products, type how many units you make in an hour and the setup time. Time one real batch: guesses make the plan wrong.", "On Load, type your stations (a machine, an oven, a bench) and the hours each one really works in a day.", "On Orders, add one line per order and per station, with the day you plan to make it.", "Type what was made at the end of each day. The hours left and the load follow.", "On Load, move orders out of the red days before you promise a date to a customer."],
               ["Dans Produits, tapez le nombre d'unités par heure et le temps de réglage. Chronométrez une vraie série : une estimation fausse tout.", "Dans Charge, tapez vos postes (une machine, un four, un établi) et leurs heures réelles par jour.", "Dans Ordres, ajoutez une ligne par ordre et par poste, avec le jour prévu.", "Tapez ce qui est fabriqué en fin de journée. Les heures restantes et la charge suivent.", "Dans Charge, déplacez les ordres des jours rouges avant de promettre une date à un client."],
               ["Di Produk, isi jumlah unit per jam dan waktu persiapan. Ukur satu batch nyata: tebakan membuat jadwal salah.", "Di Beban, isi stasiun kerja (mesin, oven, meja) dan jam kerja nyatanya per hari.", "Di Pesanan, tambah satu baris per pesanan dan per stasiun, dengan hari produksinya.", "Isi jumlah yang sudah jadi setiap sore. Sisa jam dan beban ikut berubah.", "Di Beban, pindahkan pesanan dari hari merah sebelum menjanjikan tanggal ke pelanggan."])[l]
    save(file, [s, g, p, help_sheet(l, lines, slug, "custom-scheduling-system")])
    preview(slug, l, file, [n_o, n_l, n_p, HELP[l]], n_o, [head[i] for i in (0, 1, 2, 3, 4, 5, 6, 8)], [[a[0], a[1], str(a[2]), a[3], show(a[4], l), str(a[5]), (f"{b[0]:g}" if l == "en" else f"{b[0]:g}".replace(".", ",")), b[2]] for a, b in R], 7)


def vendors(l):
    slug = "vendor-comparison-template"
    file = tr("vendor-comparison-template.xlsx", "comparatif-fournisseurs-excel.xlsx", "template-perbandingan-vendor.xlsx")[l]
    n_r, n_s, n_c = tr("Result", "Résultat", "Hasil")[l], tr("Scores", "Notes", "Nilai")[l], tr("Costs", "Coûts", "Biaya")[l]
    yes, no_ = tr(["Yes", "No"], ["Oui", "Non"], ["Ya", "Tidak"])[l]
    every = tr(["Once", "Per month", "Per year"], ["Une fois", "Par mois", "Par an"], ["Sekali", "Per bulan", "Per tahun"])[l]
    vd = tr(["Misses a must-have", "Best score", "Possible"], ["Indispensable manquant", "Meilleure note", "Possible"], ["Syarat wajib tidak ada", "Nilai terbaik", "Masih mungkin"])[l]
    names = tr(["Vendor A", "Vendor B", "Vendor C"], ["Fournisseur A", "Fournisseur B", "Fournisseur C"], ["Vendor A", "Vendor B", "Vendor C"])[l]
    k = tr(1, 1, 10000)[l]
    S = list(zip(tr(["Handles our orders without a workaround", "Works on a phone", "Connects to our accounting", "Each person sees only their own data", "We can export all our data", "Support answers in our language", "Training for the team", "A customer our size says it works", "Clear price for changes later", "Easy to leave"],
                    ["Gère nos commandes sans bricolage", "Fonctionne sur téléphone", "Se connecte à notre comptabilité", "Chacun ne voit que ses données", "Export de toutes nos données", "Support dans notre langue", "Formation de l'équipe", "Un client de notre taille confirme", "Prix clair des évolutions", "Facile à quitter"],
                    ["Menangani pesanan kami tanpa akal-akalan", "Bisa dipakai di HP", "Terhubung ke akuntansi kami", "Setiap orang hanya melihat datanya", "Semua data bisa diekspor", "Dukungan dalam bahasa kami", "Pelatihan untuk tim", "Pelanggan seukuran kami merekomendasikan", "Harga perubahan jelas", "Mudah berhenti berlangganan"])[l],
                 (1, 1, 0, 0, 1, 0, 0, 0, 0, 0), (5, 4, 4, 3, 5, 3, 2, 4, 3, 3), ((4, 3, 5), (4, 5, 4), (5, 2, 3), (4, 3, 4), (4, 1, 4), (3, 5, 4), (3, 4, 3), (4, 3, 4), (2, 3, 4), (3, 1, 4))))
    C = list(zip(tr(["Setup", "Moving our data", "Subscription", "Support"], ["Mise en place", "Reprise des données", "Abonnement", "Support"], ["Pemasangan", "Pemindahan data", "Langganan", "Dukungan"])[l], (0, 0, 1, 2), ((2000, 500, 3000), (800, 0, 1200), (290, 190, 240), (0, 600, 400))))
    NS, NC, NV = 40, 30, 4
    tot = sum(x[2] for x in S)
    sc = [round(sum(x[2] * x[3][v] for x in S) / (5 * tot), 4) for v in range(3)]
    miss = [sum(1 for x in S if x[1] and x[3][v] < 2) for v in range(3)]
    cost = [sum(x[2][v] * (1, 36, 3)[x[1]] for x in C) * k for v in range(3)]
    rank = ["" if miss[v] else 1 + sum(1 for u in range(3) if not miss[u] and sc[u] > sc[v]) for v in range(3)]
    s = Sheet(n_r, tr("Which vendor fits best?", "Quel fournisseur convient le mieux ?", "Vendor mana yang paling cocok?")[l], tr("Type up to four names in the white column. Everything else comes from the two other sheets.", "Tapez jusqu'à quatre noms dans la colonne blanche. Le reste vient des deux autres feuilles.", "Ketik sampai empat nama di kolom putih. Sisanya dari dua sheet lain.")[l], [26, 12, 18, 20, 18, 10, 26])
    head = tr(["Vendor", "Score", "Must-haves missed", "Cost over 3 years", "Criteria not scored", "Rank", "Verdict"], ["Fournisseur", "Note", "Indispensables manquants", "Coût sur 3 ans", "Critères sans note", "Rang", "Verdict"], ["Vendor", "Nilai", "Syarat wajib tidak ada", "Biaya 3 tahun", "Kriteria belum dinilai", "Urutan", "Kesimpulan"])[l]
    s.head(head)
    col = lambda r: L(3 + r - FIRST)
    cc = lambda r: L(2 + r - FIRST)
    w = lambda r, f: f'IF($A{r}="","",{f})'
    B, Wt, Cr, Ev = rng(n_s, "B", NS), rng(n_s, "C", NS), rng(n_s, "A", NS), rng(n_c, "B", NC)
    R = [((names[v],), (sc[v], miss[v], cost[v], 0, rank[v], vd[0] if miss[v] else vd[1] if rank[v] == 1 else vd[2])) for v in range(3)]
    grid(s, NV, R, ("text",), (
        ("cpct", lambda r: w(r, f"IF(SUM({Wt})=0,0,ROUND(SUMPRODUCT({Wt},{rng(n_s, col(r), NS)})/(5*SUM({Wt})),4))")),
        ("cnum", lambda r: w(r, f'COUNTIFS({B},"{yes}",{rng(n_s, col(r), NS)},"<2")')),
        ("cmoney", lambda r: w(r, f'SUMIFS({rng(n_c, cc(r), NC)},{Ev},"{every[0]}")+36*SUMIFS({rng(n_c, cc(r), NC)},{Ev},"{every[1]}")+3*SUMIFS({rng(n_c, cc(r), NC)},{Ev},"{every[2]}")')),
        ("cnum", lambda r: w(r, f"COUNTA({Cr})-COUNT({rng(n_s, col(r), NS)})")),
        ("cnum", lambda r: w(r, f'IF(C{r}>0,"",1+COUNTIFS($C${FIRST}:$C${FIRST + NV - 1},0,$B${FIRST}:$B${FIRST + NV - 1},">"&B{r}))')),
        ("ctext", lambda r: w(r, f'IF(C{r}>0,"{vd[0]}",IF(F{r}=1,"{vd[1]}","{vd[2]}"))'))))
    states(s, "G", NV, ((vd[0], RED), (vd[1], GREEN)))
    e = Sheet(n_s, tr("Score each vendor from 0 to 5", "Notez chaque fournisseur de 0 à 5", "Beri nilai setiap vendor dari 0 sampai 5")[l], tr("Weight: 1 = nice to have, 5 = vital. A must-have scored 0 or 1 rules the vendor out.", "Poids : 1 = un plus, 5 = vital. Un indispensable noté 0 ou 1 élimine le fournisseur.", "Bobot: 1 = pelengkap, 5 = sangat penting. Syarat wajib bernilai 0 atau 1 menggugurkan vendor.")[l], [46, 14, 10, 16, 16, 16, 16])
    e.head(tr(["What we need", "Must-have", "Weight"], ["Ce qu'il nous faut", "Indispensable", "Poids"], ["Yang kami butuhkan", "Wajib", "Bobot"])[l])
    grid(e, NS, [((x[0], yes if x[1] else no_, x[2], *x[3], None), ()) for x in S], ("text", "text", "num") + ("num",) * 4, ())
    e.options(f"B{FIRST}:B{FIRST + NS - 1}", [yes, no_]); e.options(f"C{FIRST}:C{FIRST + NS - 1}", list("12345")); e.options(f"D{FIRST}:G{FIRST + NS - 1}", list("012345"))
    e.colour(f"D{FIRST}:G{FIRST + NS - 1}", f'AND($B{FIRST}="{yes}",ISNUMBER(D{FIRST}),D{FIRST}<2)', RED)
    c = Sheet(n_c, tr("What each vendor costs, before tax", "Ce que coûte chaque fournisseur, hors taxes", "Biaya setiap vendor, sebelum pajak")[l], WHITE[l], [34, 16, 16, 16, 16, 16])
    c.head(tr(["Cost", "How often"], ["Coût", "Fréquence"], ["Biaya", "Seberapa sering"])[l])
    grid(c, NC, [((x[0], every[x[1]], *(y * k for y in x[2]), None), ()) for x in C], ("text", "text") + ("money",) * 4, ())
    c.options(f"B{FIRST}:B{FIRST + NC - 1}", every)
    for v in range(NV):
        for sh, o in ((e, 3), (c, 2)):
            sh.put(f"{L(o + v)}4", names[v] if v < 3 else "", "head", f"IF('{n_r}'!$A${FIRST + v}=\"\",\"\",'{n_r}'!$A${FIRST + v})")
    lines = tr(["On Result, type the names of the vendors, four at most. More than four means you have not sorted them yet.", "On Scores, change the criteria to yours before you see any demo. Mark as must-have only what would really stop you.", "Score each vendor from 0 to 5 during the demo, on your own example, not theirs.", "On Costs, ask each vendor for the same lines. An empty line is a question to ask, not a zero.", "A close result means your criteria do not separate the vendors. Call one customer of each."],
               ["Dans Résultat, tapez les noms des fournisseurs, quatre au plus. Au-delà, le tri n'est pas encore fait.", "Dans Notes, adaptez les critères avant toute démonstration. Ne marquez indispensable que ce qui vous arrêterait vraiment.", "Notez chaque fournisseur de 0 à 5 pendant la démonstration, sur votre exemple, pas sur le leur.", "Dans Coûts, demandez les mêmes lignes à chacun. Une ligne vide est une question à poser, pas un zéro.", "Un résultat serré veut dire que vos critères ne les séparent pas. Appelez un client de chacun."],
               ["Di Hasil, ketik nama vendor, paling banyak empat. Lebih dari itu berarti belum disaring.", "Di Nilai, sesuaikan kriterianya sebelum melihat demo. Tandai wajib hanya yang benar-benar membuat Anda batal.", "Beri nilai 0 sampai 5 saat demo, dengan contoh Anda sendiri, bukan contoh mereka.", "Di Biaya, minta baris yang sama dari setiap vendor. Baris kosong adalah pertanyaan, bukan nol.", "Hasil yang tipis berarti kriterianya belum membedakan. Telepon satu pelanggan dari masing-masing."])[l]
    save(file, [s, e, c, help_sheet(l, lines, slug, "custom-crm")])
    preview(slug, l, file, [n_r, n_s, n_c, HELP[l]], n_r, [head[i] for i in (0, 1, 2, 3, 5, 6)], [[a[0], percent(b[0], l), str(b[1]), show(b[2], l, "money"), str(b[4]), b[5]] for a, b in R], 5)


def kpis(l):
    slug = "kpi-dashboard-template"
    file = tr("kpi-dashboard-template.xlsx", "tableau-de-bord-kpi-excel.xlsx", "template-dashboard-kpi.xlsx")[l]
    n_d, n_v = tr("Dashboard", "Tableau de bord", "Dashboard")[l], tr("Figures", "Chiffres", "Angka")[l]
    up, down = tr(["Higher", "Lower"], ["Plus haut", "Plus bas"], ["Lebih tinggi", "Lebih rendah"])[l]
    on, close, off, none = tr(["On target", "Close", "Off target", "No figure"], ["Objectif atteint", "Proche", "Hors objectif", "Pas de chiffre"], ["Tercapai", "Hampir", "Belum tercapai", "Belum ada angka"])[l]
    k = tr(100, 100, 1)[l]  # rupiah examples are in millions
    V = list(zip(tr(["Sales", "New customers", "Orders delivered on time (%)", "Customer complaints", "Unpaid invoices", "Days of absence"], ["Chiffre d'affaires", "Nouveaux clients", "Commandes livrées à l'heure (%)", "Réclamations clients", "Factures impayées", "Jours d'absence"], ["Omzet (juta rupiah)", "Pelanggan baru", "Pesanan tepat waktu (%)", "Keluhan pelanggan", "Tagihan belum dibayar (juta rupiah)", "Hari absen"])[l],
                 (0, 0, 0, 1, 1, 1), (420 * k, 12, 95, 4, 60 * k, 5), ((385 * k, 402 * k, 431 * k), (9, 14, 11), (91, 93, 84), (6, 3, 4), (74 * k, 69 * k, 82 * k), (4, 7, 5))))
    months = tr(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."], ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"])[l]
    N, M = 30, 3
    v = Sheet(n_v, tr("One line per indicator, one column per month", "Une ligne par indicateur, une colonne par mois", "Satu baris per indikator, satu kolom per bulan")[l], tr("Type your targets once, then one figure per month. The first lines are examples to delete.", "Tapez vos objectifs une fois, puis un chiffre par mois. Les premières lignes sont des exemples à effacer.", "Isi target sekali, lalu satu angka per bulan. Baris pertama adalah contoh untuk dihapus.")[l], [34, 16, 14] + [12] * 12)
    v.head(tr(["Indicator", "Better when", "Target"], ["Indicateur", "Mieux quand", "Objectif"], ["Indikator", "Lebih baik bila", "Target"])[l] + months)
    grid(v, N, [((x[0], (up, down)[x[1]], x[2], *x[3]) + (None,) * 9, ()) for x in V], ("text", "text") + ("num",) * 13, ())
    v.options(f"B{FIRST}:B{FIRST + N - 1}", [up, down])
    s = Sheet(n_d, tr("Is the business on track this month?", "L'entreprise tient-elle le cap ce mois-ci ?", "Apakah bisnis sesuai target bulan ini?")[l], tr("Type the month in B3, from 1 to 12. The rest comes from the other sheet.", "Tapez le mois en B3, de 1 à 12. Le reste vient de l'autre feuille.", "Ketik bulan di B3, dari 1 sampai 12. Sisanya dari sheet lain.")[l], [34, 15, 15, 17, 12, 18, 18])
    s.put("A3", tr("Month", "Mois", "Bulan")[l], "ctext"); s.put("B3", M, "num"); s.options("B3", [str(i) for i in range(1, 13)])
    head = tr(["Indicator", "Target", "This month", "Month before", "Change", "Average so far", "Status"], ["Indicateur", "Objectif", "Ce mois-ci", "Mois précédent", "Évolution", "Moyenne de l'année", "Statut"], ["Indikator", "Target", "Bulan ini", "Bulan lalu", "Perubahan", "Rata-rata tahun ini", "Status"])[l]
    s.head(head)
    R = []
    for x in V:
        now, prev, good = x[3][2], x[3][1], x[2]
        stt = (on if now >= good else close if now >= .9 * good else off) if not x[1] else (on if now <= good else close if now <= 1.1 * good else off)
        R.append(((), (x[0], good, now, prev, now / prev - 1, round(sum(x[3]) / 3, 2), stt)))
    row = lambda r: f"'{n_v}'!$D{r}:$O{r}"
    pick = lambda r, m: f'IF(INDEX({row(r)},1,{m})="","",INDEX({row(r)},1,{m}))'
    w = lambda r, f: f'IF($A{r}="","",{f})'
    grid(s, N, R, (), (
        ("ctext", lambda r: f"IF('{n_v}'!A{r}=\"\",\"\",'{n_v}'!A{r})"), ("cnum", lambda r: w(r, f"IF('{n_v}'!C{r}=\"\",\"\",'{n_v}'!C{r})")),
        ("cnum", lambda r: w(r, pick(r, "$B$3"))), ("cnum", lambda r: w(r, f'IF($B$3<2,"",{pick(r, "MAX(1,$B$3-1)")})')),
        ("cpct", lambda r: w(r, f'IF(OR(C{r}="",D{r}="",D{r}=0),"",C{r}/D{r}-1)')), ("cnum", lambda r: w(r, f'IF(COUNT({row(r)})=0,"",ROUND(AVERAGE({row(r)}),2))')),
        ("ctext", lambda r: w(r, f'IF(OR(B{r}="",C{r}=""),"{none}",IF(\'{n_v}\'!B{r}="{down}",IF(C{r}<=B{r},"{on}",IF(C{r}<=1.1*B{r},"{close}","{off}")),IF(C{r}>=B{r},"{on}",IF(C{r}>=0.9*B{r},"{close}","{off}"))))'))))
    states(s, "G", N, ((on, GREEN), (close, AMBER), (off, RED)))
    lines = tr(["On Figures, keep five to eight indicators. If a bad figure would not change what you do on Monday, remove the line.", "For each one, say whether higher or lower is better, and type the target.", "At the end of each month, type one figure per line.", "On Dashboard, type the month in B3. Green: target reached. Orange: within 10%. Red: further away.", "Write beside each red line who does what before next month, in the action plan or on paper."],
               ["Dans Chiffres, gardez cinq à huit indicateurs. Si un mauvais chiffre ne change rien à votre lundi, supprimez la ligne.", "Pour chacun, dites si plus haut ou plus bas est mieux, et tapez l'objectif.", "À la fin de chaque mois, tapez un chiffre par ligne.", "Dans Tableau de bord, tapez le mois en B3. Vert : objectif atteint. Orange : à moins de 10 %. Rouge : plus loin.", "Pour chaque ligne rouge, notez qui fait quoi avant le mois suivant, dans un plan d'action ou sur papier."],
               ["Di Angka, simpan lima sampai delapan indikator. Kalau angka buruk tidak mengubah apa yang Anda lakukan hari Senin, hapus barisnya.", "Untuk setiap indikator, pilih apakah lebih tinggi atau lebih rendah yang baik, lalu isi target.", "Setiap akhir bulan, isi satu angka per baris.", "Di Dashboard, ketik bulan di B3. Hijau: tercapai. Oranye: selisih sampai 10%. Merah: lebih jauh.", "Untuk setiap baris merah, catat siapa melakukan apa sebelum bulan depan, di rencana kerja atau kertas."])[l]
    save(file, [s, v, help_sheet(l, lines, slug, "custom-client-portal")])
    num = lambda x: (f"{x:,.0f}" if l == "en" else f"{x:,.0f}".replace(",", " " if l == "fr" else "."))
    preview(slug, l, file, [n_d, n_v, HELP[l]], n_d, [head[i] for i in (0, 1, 2, 3, 4, 6)], [[b[0], num(b[1]), num(b[2]), num(b[3]), percent(b[4], l), b[6]] for _, b in R], 5)


def workorders(l):
    slug = "work-order-template"
    file = tr("work-order-template.xlsx", "ordre-de-travail-excel.xlsx", "template-surat-perintah-kerja.xlsx")[l]
    n_f, n_r, n_t = tr("Work order", "Bon de travail", "Surat kerja")[l], tr("Register", "Registre", "Daftar")[l], tr("Technicians", "Techniciens", "Teknisi")[l]
    done, late, today, open_ = tr(["Done", "Late", "Today", "Open"], ["Terminé", "En retard", "Aujourd'hui", "À faire"], ["Selesai", "Terlambat", "Hari ini", "Terbuka"])[l]
    k = tr(1, 1, 10000)[l]
    pre = tr("WO", "BT", "SPK")[l]
    O = [(D(2026, 12, 15), *tr(("Hill Street Bakery", "12 Hill Street", "Oven door does not close"), ("Boulangerie du Pont", "12 rue du Pont", "La porte du four ferme mal"), ("Toko Roti Melati", "Jl. Melati 12", "Pintu oven tidak menutup"))[l], "Alex", D(2026, 12, 18), D(2026, 12, 17), 2.5, 85),
         (D(2026, 12, 21), *tr(("Marlow Hotel", "3 Quay Road", "Yearly check of the boiler"), ("Hôtel Marlot", "3 quai du Port", "Contrôle annuel de la chaudière"), ("Hotel Makmur", "Jl. Pelabuhan 3", "Cek tahunan water heater"))[l], "Nina", D(2026, 12, 28), None, None, None),
         (D(2026, 12, 28), *tr(("Green Clinic", "40 Park Lane", "Replace two ceiling lights"), ("Clinique du Parc", "40 allée du Parc", "Remplacer deux plafonniers"), ("Klinik Hijau", "Jl. Taman 40", "Ganti dua lampu plafon"))[l], "Alex", D(2026, 12, 30), None, None, None),
         (D(2026, 12, 29), *tr(("Hill Street Bakery", "12 Hill Street", "Install the second mixer"), ("Boulangerie du Pont", "12 rue du Pont", "Installer le second pétrin"), ("Toko Roti Melati", "Jl. Melati 12", "Pasang mixer kedua"))[l], "Nina", D(2027, 1, 8), None, None, None)]
    N, NT = 500, 30
    status = lambda d: done if d[6] else late if d[5] < BUILD_DAY else today if d[5] == BUILD_DAY else open_
    s = Sheet(n_r, tr("All work orders", "Tous les bons de travail", "Semua surat kerja")[l], WHITE[l], [11, 13, 26, 24, 34, 15, 13, 13, 9, 13, 14])
    head = tr(["Number", "Date", "Customer", "Address", "Work to do", "Technician", "Due", "Done on", "Hours", "Parts cost", "Status"], ["Numéro", "Date", "Client", "Adresse", "Travail à faire", "Technicien", "À faire avant", "Fait le", "Heures", "Coût des pièces", "Statut"], ["Nomor", "Tanggal", "Pelanggan", "Alamat", "Pekerjaan", "Teknisi", "Batas waktu", "Selesai tgl", "Jam", "Biaya suku cadang", "Status"])[l]
    s.head(head)
    R = [((f"{pre}-{i + 1:03}", *d[:8], d[8] * k if d[8] else None), (status(d),)) for i, d in enumerate(O)]
    grid(s, N, R, ("text", "date", "text", "text", "text", "text", "date", "date", "num", "money"), (("ctext", lambda r: f'IF(A{r}="","",IF(H{r}<>"","{done}",IF(G{r}="","{open_}",IF(G{r}<TODAY(),"{late}",IF(G{r}=TODAY(),"{today}","{open_}")))))'),))
    s.options(f"F{FIRST}:F{FIRST + N - 1}", rng(n_t, "A", NT))
    states(s, "K", N, ((done, GREEN), (late, RED), (today, AMBER)))
    f = Sheet(n_f, tr("Work order", "Bon de travail", "Surat perintah kerja")[l], tr("Choose a number in B4, then print or save as PDF.", "Choisissez un numéro en B4, puis imprimez ou enregistrez en PDF.", "Pilih nomor di B4, lalu cetak atau simpan sebagai PDF.")[l], [26, 40, 30], freeze=False)
    lab = tr(["Number", "Date", "Customer", "Address", "Work to do", "Technician", "Due"], ["Numéro", "Date", "Client", "Adresse", "Travail à faire", "Technicien", "À faire avant"], ["Nomor", "Tanggal", "Pelanggan", "Alamat", "Pekerjaan", "Teknisi", "Batas waktu"])[l]
    for i, x in enumerate(lab):
        f.put(f"A{4 + i}", x, "ctext")
    f.put("B4", f"{pre}-002", "text"); f.options("B4", rng(n_r, "A", N))
    for i, (c, v) in enumerate(zip("BCDEFG", R[1][0][1:7])):
        x = f"INDEX({rng(n_r, c, N)},MATCH($B$4,{rng(n_r, 'A', N)},0))"
        f.put(f"B{5 + i}", v, "cdate" if c in "BG" else "ctext", f'IFERROR(IF({x}="","",{x}),"")')
    for c, x in zip("ABC", tr(["Part or material", "Quantity", "Note"], ["Pièce ou matériel", "Quantité", "Remarque"], ["Suku cadang atau bahan", "Jumlah", "Catatan"])[l]):
        f.put(f"{c}12", x, "head")
    for r in range(13, 20):
        for c in "ABC":
            f.put(f"{c}{r}", None, "text")
    for r, x in zip(range(21, 26), tr(["Arrived at", "Left at", "Work finished? Yes / No", "Technician's signature", "Customer's signature"], ["Heure d'arrivée", "Heure de départ", "Travail terminé ? Oui / Non", "Signature du technicien", "Signature du client"], ["Jam datang", "Jam selesai", "Pekerjaan selesai? Ya / Tidak", "Tanda tangan teknisi", "Tanda tangan pelanggan"])[l]):
        f.put(f"A{r}", x, "ctext"); f.put(f"B{r}", None, "text")
    f.heights[24] = f.heights[25] = 48
    g = Sheet(n_t, tr("Work per technician", "Travail par technicien", "Pekerjaan per teknisi")[l], WHITE[l], [22, 12, 12, 12, 12, 16])
    g.head(tr(["Technician", "To do", "Late", "Done", "Hours", "Parts cost"], ["Technicien", "À faire", "En retard", "Terminés", "Heures", "Coût des pièces"], ["Teknisi", "Belum selesai", "Terlambat", "Selesai", "Jam", "Biaya suku cadang"])[l])
    w = lambda r, x: f'IF($A{r}="","",{x})'
    F, K = rng(n_r, "F", N), rng(n_r, "K", N)
    m = lambda n: [d for d in O if d[4] == n]
    grid(g, NT, [((n,), (sum(status(d) != done for d in m(n)), sum(status(d) == late for d in m(n)), sum(status(d) == done for d in m(n)), sum(d[7] or 0 for d in m(n)), sum(d[8] or 0 for d in m(n)) * k)) for n in ("Alex", "Nina")], ("text",), (
        ("cnum", lambda r: w(r, f'COUNTIFS({F},$A{r})-COUNTIFS({F},$A{r},{K},"{done}")')), ("cnum", lambda r: w(r, f'COUNTIFS({F},$A{r},{K},"{late}")')), ("cnum", lambda r: w(r, f'COUNTIFS({F},$A{r},{K},"{done}")')),
        ("cnum", lambda r: w(r, f"SUMIFS({rng(n_r, 'I', N)},{F},$A{r})")), ("cmoney", lambda r: w(r, f"SUMIFS({rng(n_r, 'J', N)},{F},$A{r})"))))
    lines = tr(["On Technicians, type the names of the people who do the work.", "On Register, add one line per job: customer, address, what to do, who and by when.", "On Work order, choose the number, then print the page or save it as a PDF for the technician.", "When the signed page comes back, type the date, the hours and the cost of parts on Register.", "Look at Technicians every Monday: late jobs and overloaded people show up first."],
               ["Dans Techniciens, tapez les noms des personnes qui interviennent.", "Dans Registre, ajoutez une ligne par intervention : client, adresse, travail, personne et date limite.", "Dans Bon de travail, choisissez le numéro, puis imprimez la page ou enregistrez-la en PDF.", "Quand la page signée revient, tapez la date, les heures et le coût des pièces dans Registre.", "Regardez Techniciens chaque lundi : les retards et les personnes surchargées se voient tout de suite."],
               ["Di Teknisi, isi nama orang yang mengerjakan.", "Di Daftar, tambah satu baris per pekerjaan: pelanggan, alamat, pekerjaan, teknisi, dan batas waktu.", "Di Surat kerja, pilih nomornya, lalu cetak atau simpan sebagai PDF untuk teknisi.", "Saat lembar bertanda tangan kembali, isi tanggal, jam, dan biaya suku cadang di Daftar.", "Lihat Teknisi setiap Senin: pekerjaan terlambat dan orang yang kelebihan beban langsung terlihat."])[l]
    save(file, [f, s, g, help_sheet(l, lines, slug, "custom-scheduling-system")])
    preview(slug, l, file, [n_f, n_r, n_t, HELP[l]], n_r, [head[i] for i in (0, 2, 4, 5, 6, 10)], [[a[0], a[2], a[4], a[5], show(a[6], l), b[0]] for a, b in R], 5)


def actions(l):
    slug = "action-plan-template"
    file = tr("action-plan-template.xlsx", "plan-d-action-excel.xlsx", "template-action-plan.xlsx")[l]
    n_g, n_a = tr("Goals", "Objectifs", "Target")[l], tr("Actions", "Actions", "Tindakan")[l]
    done, late, doing, todo = tr(["Done", "Late", "In progress", "To start"], ["Terminé", "En retard", "En cours", "À lancer"], ["Selesai", "Terlambat", "Berjalan", "Belum mulai"])[l]
    gs = tr(["Reached", "Deadline passed", "Late actions", "No action yet", "On track"], ["Atteint", "Échéance dépassée", "Actions en retard", "Aucune action", "Dans les temps"], ["Tercapai", "Lewat tenggat", "Ada yang terlambat", "Belum ada tindakan", "Sesuai rencana"])[l]
    G = list(zip(tr(["Answer quotes faster", "Fewer late deliveries", "Know the margin of each job"], ["Répondre plus vite aux devis", "Moins de livraisons en retard", "Connaître la marge de chaque chantier"], ["Membalas penawaran lebih cepat", "Mengurangi pengiriman terlambat", "Tahu margin setiap proyek"])[l],
                 tr(["Days to answer", "Late per month", "Jobs costed, in %"], ["Jours pour répondre", "Retards par mois", "Chantiers chiffrés, en %"], ["Hari untuk membalas", "Terlambat per bulan", "Proyek dihitung, dalam %"])[l], (5, 12, 0), (2, 3, 100), (4, 12, 25), (D(2027, 3, 31), D(2027, 3, 31), D(2027, 6, 30))))
    an = tr(["List the questions we ask every time", "Write a standard price list", "Call the carrier about missed slots", "Show the day's deliveries on one screen", "Record hours per job"], ["Lister les questions posées à chaque fois", "Écrire une grille de prix", "Appeler le transporteur sur les créneaux ratés", "Afficher les livraisons du jour", "Noter les heures par chantier"], ["Catat pertanyaan yang selalu diajukan", "Buat daftar harga standar", "Hubungi kurir soal jadwal yang terlewat", "Tampilkan pengiriman hari ini di satu layar", "Catat jam kerja per proyek"])[l]
    A = [(0, an[0], "Nina", D(2026, 12, 7), D(2026, 12, 18), D(2026, 12, 17)), (0, an[1], "Alex", D(2026, 12, 21), D(2027, 1, 15), None), (1, an[2], "Sam", D(2026, 12, 14), D(2026, 12, 23), None), (1, an[3], "Alex", D(2027, 1, 18), D(2027, 2, 12), None), (2, an[4], "Sam", D(2026, 12, 14), D(2027, 1, 29), None)]
    NG, NA = 20, 300
    status = lambda d: done if d[5] else late if d[4] < BUILD_DAY else todo if d[3] > BUILD_DAY else doing
    a = Sheet(n_a, tr("Who does what, by when", "Qui fait quoi, pour quand", "Siapa melakukan apa, sampai kapan")[l], WHITE[l], [34, 42, 16, 13, 13, 13, 13, 16])
    a.head(tr(["Goal", "Action", "Who", "Start", "Due", "Done on", "Days left", "Status"], ["Objectif", "Action", "Qui", "Début", "Échéance", "Fait le", "Jours restants", "Statut"], ["Target", "Tindakan", "Siapa", "Mulai", "Tenggat", "Selesai tgl", "Sisa hari", "Status"])[l])
    grid(a, NA, [((G[d[0]][0], *d[1:]), ("" if d[5] else (d[4] - BUILD_DAY).days, status(d))) for d in A], ("text", "text", "text", "date", "date", "date"), (
        ("cnum", lambda r: f'IF(OR(B{r}="",E{r}="",F{r}<>""),"",E{r}-TODAY())'),
        ("ctext", lambda r: f'IF(B{r}="","",IF(F{r}<>"","{done}",IF(AND(E{r}<>"",E{r}<TODAY()),"{late}",IF(OR(D{r}="",D{r}>TODAY()),"{todo}","{doing}"))))')))
    a.options(f"A{FIRST}:A{FIRST + NA - 1}", rng(n_g, "A", NG))
    states(a, "H", NA, ((done, GREEN), (late, RED), (doing, AMBER)))
    s = Sheet(n_g, tr("What we want to change, and how far we are", "Ce que nous voulons changer, et où nous en sommes", "Yang ingin diubah, dan sejauh mana")[l], WHITE[l], [34, 26, 10, 10, 10, 14, 11, 10, 10, 10, 20])
    head = tr(["Goal", "How we measure it", "At start", "Target", "Now", "Deadline", "Reached", "Actions", "Done", "Late", "Status"], ["Objectif", "Comment on le mesure", "Départ", "Cible", "Maintenant", "Échéance", "Atteint", "Actions", "Terminées", "En retard", "Statut"], ["Target", "Cara mengukurnya", "Awal", "Tujuan", "Sekarang", "Tenggat", "Tercapai", "Tindakan", "Selesai", "Terlambat", "Status"])[l]
    s.head(head)
    R = []
    for i, g in enumerate(G):
        m = [status(d) for d in A if d[0] == i]
        pc = max(0, min(1, (g[4] - g[2]) / (g[3] - g[2])))
        R.append((g, (pc, len(m), m.count(done), m.count(late), gs[0] if pc >= 1 else gs[1] if g[5] < BUILD_DAY else gs[2] if late in m else gs[3] if not m else gs[4])))
    w = lambda r, x: f'IF($A{r}="","",{x})'
    X, H = rng(n_a, "A", NA), rng(n_a, "H", NA)
    grid(s, NG, R, ("text", "text", "num", "num", "num", "date"), (
        ("cpct", lambda r: w(r, f'IF(OR(COUNT(C{r}:E{r})<3,C{r}=D{r}),"",MAX(0,MIN(1,(E{r}-C{r})/(D{r}-C{r}))))')),
        ("cnum", lambda r: w(r, f"COUNTIFS({X},$A{r})")), ("cnum", lambda r: w(r, f'COUNTIFS({X},$A{r},{H},"{done}")')), ("cnum", lambda r: w(r, f'COUNTIFS({X},$A{r},{H},"{late}")')),
        ("ctext", lambda r: w(r, f'IF(AND(ISNUMBER(G{r}),G{r}>=1),"{gs[0]}",IF(AND(F{r}<>"",F{r}<TODAY()),"{gs[1]}",IF(J{r}>0,"{gs[2]}",IF(H{r}=0,"{gs[3]}","{gs[4]}"))))'))))
    states(s, "K", NG, ((gs[0], GREEN), (gs[1], RED), (gs[2], RED), (gs[3], AMBER)))
    lines = tr(["On Goals, write three to five goals, not twenty. Each needs a number you can measure today.", "Type the figure at the start, the target and the deadline. Update the Now column once a month.", "On Actions, write what will be done, by one person, with one date.", "An action two people own belongs to nobody: choose one name.", "Meet for fifteen minutes each week and read only the red and orange lines."],
               ["Dans Objectifs, écrivez trois à cinq objectifs, pas vingt. Chacun a besoin d'un chiffre mesurable aujourd'hui.", "Tapez le chiffre de départ, la cible et l'échéance. Mettez à jour la colonne Maintenant une fois par mois.", "Dans Actions, écrivez ce qui sera fait, par une personne, à une date.", "Une action confiée à deux personnes n'est à personne : choisissez un nom.", "Réunissez-vous quinze minutes par semaine et ne lisez que les lignes rouges et orange."],
               ["Di Target, tulis tiga sampai lima target, bukan dua puluh. Setiap target butuh angka yang bisa diukur hari ini.", "Isi angka awal, tujuan, dan tenggat. Perbarui kolom Sekarang sebulan sekali.", "Di Tindakan, tulis apa yang dikerjakan, oleh satu orang, dengan satu tanggal.", "Tindakan milik dua orang berarti milik tidak seorang pun: pilih satu nama.", "Rapat lima belas menit setiap minggu dan baca hanya baris merah dan oranye."])[l]
    save(file, [s, a, help_sheet(l, lines, slug, "custom-client-portal")])
    preview(slug, l, file, [n_g, n_a, HELP[l]], n_g, [head[i] for i in (0, 1, 2, 3, 4, 6, 10)], [[g[0], g[1], str(g[2]), str(g[3]), str(g[4]), percent(b[0], l), b[4]] for g, b in R], 6)


def prices(l):
    slug = "price-calculator-template"
    file = tr("price-calculator-template.xlsx", "calcul-prix-de-vente-excel.xlsx", "template-hitung-harga-jual.xlsx")[l]
    n_p, n_s, n_l = tr("Prices", "Prix", "Harga")[l], tr("Settings", "Réglages", "Pengaturan")[l], tr("Price list", "Liste de prix", "Daftar harga")[l]
    st = tr(["No price yet", "Sold at a loss", "Below your margin", "OK"], ["Pas encore de prix", "Vendu à perte", "Sous votre marge", "OK"], ["Belum ada harga", "Jual rugi", "Di bawah margin", "OK"])[l]
    k = tr(1, 1, 5000)[l]
    rate, over, hrs, tax, fee = 22 * k, 3200 * k, 320, tr(.2, .2, .11)[l], .015
    X = list(zip(tr(["Oak shelf, 80 cm", "Oak shelf, 120 cm", "Picture frame", "Delivery and fitting"], ["Étagère chêne 80 cm", "Étagère chêne 120 cm", "Cadre photo", "Livraison et pose"], ["Rak jati 80 cm", "Rak jati 120 cm", "Bingkai foto", "Kirim dan pasang"])[l], (18, 27, 6, 9), (45, 60, 25, 60), (.35, .35, .4, .25), (72, 85, 18, None)))
    s = Sheet(n_s, tr("Your costs, typed once", "Vos coûts, saisis une fois", "Biaya Anda, diisi sekali")[l], tr("Fill in the white cells. Every price follows.", "Remplissez les cases blanches. Tous les prix suivent.", "Isi sel putih. Semua harga mengikuti.")[l], [62, 18], freeze=False)
    lab = tr(["Cost of one hour of work, payroll taxes included", "Overheads per month (rent, energy, software, insurance…)", "Hours you can bill or produce per month, whole team", "Sales tax (VAT or GST)", "Card or marketplace fee, in % of the price", "Overheads per hour of work"], ["Coût d'une heure de travail, cotisations comprises", "Frais généraux par mois (loyer, énergie, logiciels, assurances…)", "Heures vendues ou produites par mois, toute l'équipe", "TVA", "Commission de carte ou de place de marché, en % du prix", "Frais généraux par heure de travail"], ["Biaya satu jam kerja, termasuk BPJS", "Biaya umum per bulan (sewa, listrik, aplikasi, asuransi…)", "Jam kerja produktif per bulan, seluruh tim", "PPN", "Biaya kartu atau marketplace, dalam % harga", "Biaya umum per jam kerja"])[l]
    for i, (x, v, sty) in enumerate(zip(lab, (rate, over, hrs, tax, fee), ("money", "money", "num", "pct", "pct2"))):
        s.put(f"A{4 + i}", x, "ctext"); s.put(f"B{4 + i}", v, sty)
    oh = over / hrs
    s.put("A9", lab[5], "ctext"); s.put("B9", oh, "cmoney", "IF(SUM(B6)=0,0,B5/B6)")
    S = lambda n: f"'{n_s}'!$B${n}"
    N = 100
    p = Sheet(n_p, tr("What to charge, and what you really earn today", "Quel prix demander, et ce que vous gagnez vraiment", "Harga yang tepat, dan untung Anda sekarang")[l], WHITE[l], [30, 14, 12, 12, 15, 12, 13, 13, 14, 15, 13, 20])
    head = tr(["Product or service", "Materials", "Minutes of work", "Margin you want", "Your price today, ex tax", "Work", "Overheads", "Full cost", "Price to charge, ex tax", "Price to charge, tax included", "Real margin today", "Status"], ["Produit ou service", "Matières", "Minutes de travail", "Marge voulue", "Votre prix actuel HT", "Main-d'œuvre", "Frais généraux", "Coût complet", "Prix conseillé HT", "Prix conseillé TTC", "Marge réelle actuelle", "Statut"], ["Produk atau jasa", "Bahan", "Menit kerja", "Margin yang diinginkan", "Harga sekarang, tanpa PPN", "Tenaga kerja", "Biaya umum", "HPP lengkap", "Harga jual, tanpa PPN", "Harga jual, dengan PPN", "Margin nyata sekarang", "Status"])[l]
    p.head(head); p.heights[FIRST - 1] = 48
    R = []
    for x in X:
        m, mi, mg, pr = x[1] * k, x[2], x[3], x[4] * k if x[4] else None
        wk, ov = mi / 60 * rate, mi / 60 * oh
        full = m + wk + ov
        net = full / (1 - mg - fee)
        real = 1 - fee - full / pr if pr else ""
        R.append(((x[0], m, mi, mg, pr), (wk, ov, full, net, net * (1 + tax), real, st[0] if not pr else st[1] if real < 0 else st[2] if real < mg - .005 else st[3])))
    w = lambda r, f: f'IF(OR($A{r}="",COUNT(B{r}:C{r})=0),"",{f})'
    grid(p, N, R, ("text", "money", "num", "pct", "money"), (
        ("cmoney", lambda r: w(r, f"C{r}/60*{S(4)}")), ("cmoney", lambda r: w(r, f"C{r}/60*{S(9)}")), ("cmoney", lambda r: w(r, f"B{r}+F{r}+G{r}")),
        ("cmoney", lambda r: w(r, f'IF(D{r}+{S(8)}>=1,"",H{r}/(1-D{r}-{S(8)}))')), ("cmoney", lambda r: w(r, f'IF(I{r}="","",I{r}*(1+{S(7)}))')),
        ("cpct", lambda r: w(r, f'IF(SUM(E{r})=0,"",1-{S(8)}-H{r}/E{r})')),
        ("ctext", lambda r: w(r, f'IF(K{r}="","{st[0]}",IF(K{r}<0,"{st[1]}",IF(K{r}<D{r}-0.005,"{st[2]}","{st[3]}")))'))))
    states(p, "L", N, ((st[1], RED), (st[2], AMBER), (st[3], GREEN)))
    g = Sheet(n_l, tr("Price list", "Liste de prix", "Daftar harga")[l], tr("Prices include tax. Your price today is used; if it is empty, the price to charge.", "Prix TTC. Votre prix actuel est repris ; s'il est vide, le prix conseillé.", "Harga termasuk PPN. Memakai harga sekarang; bila kosong, harga jual yang dihitung.")[l], [44, 20])
    g.head(tr(["Product or service", "Price, tax included"], ["Produit ou service", "Prix TTC"], ["Produk atau jasa", "Harga, termasuk PPN"])[l])
    grid(g, N, [((), (a[0], (a[4] if a[4] else b[3]) * (1 + tax))) for a, b in R], (), (
        ("ctext", lambda r: f"IF('{n_p}'!A{r}=\"\",\"\",'{n_p}'!A{r})"),
        ("cmoney", lambda r: f"IF('{n_p}'!A{r}=\"\",\"\",IF(SUM('{n_p}'!E{r})>0,'{n_p}'!E{r}*(1+{S(7)}),'{n_p}'!J{r}))")))
    lines = tr(["On Settings, type what an hour of work costs you, your monthly overheads and the hours your team can really bill or produce.", "On Prices, type the materials and the minutes for each product. Time the job once: most people guess too low.", "Type the margin you want and your price today. The file shows the price to charge and what you really earn.", "Start with the red lines: you lose money on each sale.", "Price list is ready to print. Check it against what competitors charge before you send it."],
               ["Dans Réglages, tapez le coût d'une heure de travail, vos frais généraux et les heures réellement vendues ou produites.", "Dans Prix, tapez les matières et les minutes de chaque produit. Chronométrez une fois : on estime presque toujours trop bas.", "Tapez la marge voulue et votre prix actuel. Le fichier montre le prix conseillé et ce que vous gagnez vraiment.", "Commencez par les lignes rouges : vous perdez de l'argent à chaque vente.", "Liste de prix est prête à imprimer. Comparez-la aux prix du marché avant de l'envoyer."],
               ["Di Pengaturan, isi biaya satu jam kerja, biaya umum per bulan, dan jam kerja yang benar-benar produktif.", "Di Harga, isi bahan dan menit kerja setiap produk. Ukur sekali: tebakan hampir selalu terlalu rendah.", "Isi margin yang diinginkan dan harga sekarang. File ini menunjukkan harga jual dan untung nyata Anda.", "Mulai dari baris merah: Anda rugi di setiap penjualan.", "Daftar harga siap dicetak. Bandingkan dengan harga pesaing sebelum dikirim."])[l]
    save(file, [p, g, s, help_sheet(l, lines, slug, "custom-inventory-system")])
    preview(slug, l, file, [n_p, n_l, n_s, HELP[l]], n_p, [head[i] for i in (0, 7, 4, 8, 10, 11)], [[a[0], show(round(b[2], 2), l, "money"), show(a[4], l, "money"), show(round(b[3], 2), l, "money"), percent(b[5], l) if b[5] != "" else "", b[6]] for a, b in R], 5)


# ── 28-34. Budget, attendance, packing list, bill of materials, bank, skills, bookings ──
MONTHS = tr(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."], ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"])


def budget(l):
    slug = "business-budget-template"
    file = tr("business-budget-template.xlsx", "budget-entreprise-excel.xlsx", "template-anggaran-perusahaan.xlsx")[l]
    n_c, n_b, n_a, n_y = tr("Comparison", "Comparaison", "Perbandingan")[l], tr("Budget", "Budget", "Anggaran")[l], tr("Actual", "Réel", "Realisasi")[l], tr("Year", "Année", "Setahun")[l]
    inc, cost = tr(["Income", "Cost"], ["Recette", "Dépense"], ["Pemasukan", "Biaya"])[l]
    ok, close, off, none = tr(["On budget", "Close", "Off budget", "Nothing typed"], ["Dans le budget", "Proche", "Hors budget", "Rien de saisi"], ["Sesuai anggaran", "Hampir", "Di luar anggaran", "Belum diisi"])[l]
    k = tr(1, 1, 10000)[l]
    X = list(zip(tr(["Sales in the shop", "Online sales", "Purchases", "Wages and payroll taxes", "Rent", "Energy", "Marketing", "Insurance and bank"], ["Ventes en magasin", "Ventes en ligne", "Achats", "Salaires et cotisations", "Loyer", "Énergie", "Publicité", "Assurances et banque"], ["Penjualan toko", "Penjualan online", "Pembelian", "Gaji dan BPJS", "Sewa", "Listrik", "Iklan", "Asuransi dan bank"])[l],
                 (0, 0, 1, 1, 1, 1, 1, 1), (24000, 6000, 11000, 9500, 2200, 600, 500, 300), ((23100, 24800), (6900, 7300), (11600, 12400), (9500, 9500), (2200, 2200), (710, 690), (480, 510), (300, 300))))
    N, M = 50, 2
    def table(name, title, helpt, actual):
        s = Sheet(name, title, helpt, [34, 13] + [tr(11, 11, 15)[l]] * 12 + [tr(14, 14, 17)[l]])
        s.put("A3", tr("Month number", "Numéro du mois", "Nomor bulan")[l], "help")
        for i in range(12): s.put(f"{L(2 + i)}3", i + 1, "help")
        s.head(tr(["Line", "Type"], ["Poste", "Type"], ["Pos", "Jenis"])[l] + MONTHS[l] + [tr("Year", "Année", "Setahun")[l]])
        for i in range(N):
            r, x = FIRST + i, X[i] if i < len(X) else None
            if actual:
                s.put(f"A{r}", x[0] if x else "", "ctext", f"IF('{n_b}'!A{r}=\"\",\"\",'{n_b}'!A{r})"); s.put(f"B{r}", (inc, cost)[x[1]] if x else "", "ctext", f"IF('{n_b}'!B{r}=\"\",\"\",'{n_b}'!B{r})")
            else:
                s.put(f"A{r}", x[0] if x else None, "text"); s.put(f"B{r}", (inc, cost)[x[1]] if x else None, "text")
            v = ([y * k for y in x[3]] + [None] * 10 if actual else [x[2] * k] * 12) if x else [None] * 12
            for m in range(12): s.put(f"{L(2 + m)}{r}", v[m], "money")
            s.put(f"O{r}", sum(y or 0 for y in v) if x else "", "cmoney", f'IF(A{r}="","",SUM(C{r}:N{r}))')
        return s
    b = table(n_b, tr("What you expect, month by month", "Ce que vous prévoyez, mois par mois", "Yang direncanakan, bulan demi bulan")[l], WHITE[l], False)
    b.options(f"B{FIRST}:B{FIRST + N - 1}", [inc, cost])
    a = table(n_a, tr("What really happened", "Ce qui s'est vraiment passé", "Yang benar-benar terjadi")[l], tr("Lines and types come from the budget. Type one figure per month.", "Les postes viennent du budget. Tapez un chiffre par mois.", "Pos berasal dari anggaran. Isi satu angka per bulan.")[l], True)
    s = Sheet(n_c, tr("Are we keeping to the budget?", "Tenons-nous le budget ?", "Apakah sesuai anggaran?")[l], tr("Type the month in B3, from 1 to 12. The rest is calculated.", "Tapez le mois en B3, de 1 à 12. Le reste se calcule.", "Ketik bulan di B3, dari 1 sampai 12. Sisanya dihitung.")[l], [34, 15, 15, 15, 16, 16, 15, 17])
    s.put("A3", tr("Month", "Mois", "Bulan")[l], "ctext"); s.put("B3", M, "num"); s.options("B3", [str(i) for i in range(1, 13)])
    head = tr(["Line", "Budget, month", "Actual, month", "Gap, month", "Budget so far", "Actual so far", "Gap so far", "Status"], ["Poste", "Budget du mois", "Réel du mois", "Écart du mois", "Budget cumulé", "Réel cumulé", "Écart cumulé", "Statut"], ["Pos", "Anggaran bulan ini", "Realisasi bulan ini", "Selisih bulan ini", "Anggaran s.d. bulan ini", "Realisasi s.d. bulan ini", "Selisih s.d. bulan ini", "Status"])[l]
    s.head(head)
    R = []
    for x in X:
        bm, am, by, ay = x[2] * k, x[3][1] * k, 2 * x[2] * k, sum(x[3]) * k
        stt = (ok if ay <= by else close if ay <= 1.05 * by else off) if x[1] else (ok if ay >= by else close if ay >= .95 * by else off)
        R.append(((), (x[0], bm, am, am - bm, by, ay, ay - by, stt)))
    w = lambda r, f: f'IF($A{r}="","",{f})'
    pick = lambda sh, r, op: f"SUMIFS('{sh}'!$C{r}:$N{r},'{sh}'!$C$3:$N$3,{op})"
    grid(s, N, R, (), (
        ("ctext", lambda r: f"IF('{n_b}'!A{r}=\"\",\"\",'{n_b}'!A{r})"), ("cmoney", lambda r: w(r, pick(n_b, r, "$B$3"))), ("cmoney", lambda r: w(r, pick(n_a, r, "$B$3"))), ("cmoney", lambda r: w(r, f"C{r}-B{r}")),
        ("cmoney", lambda r: w(r, pick(n_b, r, '"<="&$B$3'))), ("cmoney", lambda r: w(r, pick(n_a, r, '"<="&$B$3'))), ("cmoney", lambda r: w(r, f"F{r}-E{r}")),
        ("ctext", lambda r: w(r, f'IF(COUNT(\'{n_a}\'!$C{r}:$N{r})=0,"{none}",IF(\'{n_b}\'!$B{r}="{cost}",IF(F{r}<=E{r},"{ok}",IF(F{r}<=1.05*E{r},"{close}","{off}")),IF(F{r}>=E{r},"{ok}",IF(F{r}>=0.95*E{r},"{close}","{off}"))))'))))
    states(s, "H", N, ((ok, GREEN), (close, AMBER), (off, RED)))
    y = Sheet(n_y, tr("Result per month", "Résultat par mois", "Hasil per bulan")[l], tr("Nothing to type here.", "Rien à saisir ici.", "Tidak ada yang perlu diisi di sini.")[l], [16] + [18] * 6)
    y.head(tr(["Month", "Income, budget", "Costs, budget", "Result, budget", "Income, actual", "Costs, actual", "Result, actual"], ["Mois", "Recettes prévues", "Dépenses prévues", "Résultat prévu", "Recettes réelles", "Dépenses réelles", "Résultat réel"], ["Bulan", "Pemasukan, rencana", "Biaya, rencana", "Hasil, rencana", "Pemasukan, nyata", "Biaya, nyata", "Hasil, nyata"])[l])
    for m in range(12):
        r, c = FIRST + m, L(2 + m)
        y.put(f"A{r}", MONTHS[l][m], "ctext")
        tot = lambda t, f: sum(f(x) for x in X if x[1] == t) * k
        v = (tot(0, lambda x: x[2]), tot(1, lambda x: x[2]), tot(0, lambda x: x[3][m]) if m < 2 else 0, tot(1, lambda x: x[3][m]) if m < 2 else 0)
        for (c1, c2, c3), sh, (i_, o_) in ((("B", "C", "D"), n_b, v[:2]), (("E", "F", "G"), n_a, v[2:])):
            for cc, t, z in ((c1, inc, i_), (c2, cost, o_)):
                y.put(f"{cc}{r}", z, "cmoney", f"SUMIFS('{sh}'!${c}${FIRST}:${c}${FIRST + N - 1},'{sh}'!$B${FIRST}:$B${FIRST + N - 1},\"{t}\")")
            y.put(f"{c3}{r}", i_ - o_, "cmoney", f"{c1}{r}-{c2}{r}")
    y.colour(f"D{FIRST}:D{FIRST + 11}", f"D{FIRST}<0", RED); y.colour(f"G{FIRST}:G{FIRST + 11}", f"G{FIRST}<0", RED)
    lines = tr(["On Budget, type each line of income and cost, and what you expect each month. Start from last year, then correct what will change.", "Put yearly bills in the month you really pay them.", "On Actual, type one figure per line when the month closes.", "On Comparison, type the month in B3. Red means more than 5% away from the budget since January.", "Once a quarter, decide on the red lines: change the spending, or change the budget."],
               ["Dans Budget, tapez chaque poste et ce que vous prévoyez par mois. Partez de l'an dernier, puis corrigez ce qui change.", "Placez les factures annuelles dans le mois où vous les payez.", "Dans Réel, tapez un chiffre par poste à la clôture du mois.", "Dans Comparaison, tapez le mois en B3. Rouge : plus de 5 % d'écart avec le budget depuis janvier.", "Chaque trimestre, décidez sur les lignes rouges : changer la dépense, ou changer le budget."],
               ["Di Anggaran, isi setiap pos dan perkiraan per bulan. Mulai dari tahun lalu, lalu perbaiki yang berubah.", "Letakkan tagihan tahunan di bulan saat Anda benar-benar membayar.", "Di Realisasi, isi satu angka per pos saat bulan ditutup.", "Di Perbandingan, ketik bulan di B3. Merah berarti selisih lebih dari 5% dari anggaran sejak Januari.", "Setiap tiga bulan, putuskan baris merah: ubah pengeluaran, atau ubah anggaran."])[l]
    save(file, [s, b, a, y, help_sheet(l, lines, slug, "custom-client-portal")])
    preview(slug, l, file, [n_c, n_b, n_a, n_y, HELP[l]], n_c, [head[i] for i in (0, 4, 5, 6, 7)], [[v[0], show(v[4], l, "money"), show(v[5], l, "money"), show(v[6], l, "money"), v[7]] for _, v in R], 4)


def attendance(l):
    slug = "attendance-sheet-template"
    file = tr("attendance-sheet-template.xlsx", "feuille-de-presence-excel.xlsx", "template-absensi-karyawan.xlsx")[l]
    n_g, n_m, n_p = tr("Log", "Pointages", "Catatan")[l], tr("Month", "Mois", "Rekap bulan")[l], tr("Sign-in sheet", "Feuille à signer", "Lembar tanda tangan")[l]
    pr, ab, si, le = st = tr(["Present", "Absent", "Sick", "Leave"], ["Présent", "Absent", "Malade", "Congé"], ["Hadir", "Alpa", "Sakit", "Cuti"])[l]
    T = dt.time
    W = [("Alex", T(8, 0)), ("Nina", T(8, 0)), ("Sam", T(10, 0))]
    X = [(D(2026, 12, 28), 0, 0, T(7, 58), T(16, 30), 30), (D(2026, 12, 28), 1, 0, T(8, 12), T(16, 30), 30), (D(2026, 12, 28), 2, 0, T(10, 0), T(18, 0), 45), (D(2026, 12, 29), 0, 0, T(8, 0), T(16, 45), 30), (D(2026, 12, 29), 1, 2, None, None, None), (D(2026, 12, 29), 2, 1, None, None, None), (D(2026, 12, 30), 0, 3, None, None, None)]
    N, NW = 1500, 50
    mi = lambda t: t.hour * 60 + t.minute
    hrs = lambda x: round((mi(x[4]) - mi(x[3]) - x[5]) / 60, 2) if x[3] else ""
    late = lambda x: max(0, mi(x[3]) - mi(W[x[1]][1])) if x[3] else ""
    s = Sheet(n_g, tr("One line per person and per day", "Une ligne par personne et par jour", "Satu baris per orang per hari")[l], WHITE[l], [13, 22, 13, 11, 11, 14, 12, 14])
    head = tr(["Date", "Name", "Status", "Time in", "Time out", "Break, minutes", "Hours", "Minutes late"], ["Date", "Nom", "Statut", "Arrivée", "Départ", "Pause, minutes", "Heures", "Retard, minutes"], ["Tanggal", "Nama", "Status", "Jam masuk", "Jam pulang", "Istirahat (menit)", "Jam kerja", "Telat (menit)"])[l]
    s.head(head)
    grid(s, N, [((x[0], W[x[1]][0], st[x[2]], *x[3:]), (hrs(x), late(x))) for x in X], ("date", "text", "text", "time", "time", "num"), (
        ("cnum", lambda r: f'IF(OR(D{r}="",E{r}=""),"",ROUND(MOD(E{r}-D{r},1)*24-F{r}/60,2))'),
        ("cnum", lambda r: f'IF(OR(B{r}="",D{r}=""),"",IFERROR(MAX(0,ROUND((D{r}-INDEX({rng(n_m, "B", NW)},MATCH(B{r},{rng(n_m, "A", NW)},0)))*1440,0)),""))')))
    s.options(f"B{FIRST}:B{FIRST + N - 1}", rng(n_m, "A", NW)); s.options(f"C{FIRST}:C{FIRST + N - 1}", st)
    states(s, "C", N, ((ab, RED), (si, AMBER), (le, AMBER)))
    s.colour(f"H{FIRST}:H{FIRST + N - 1}", f"AND(ISNUMBER(H{FIRST}),H{FIRST}>0)", RED)
    m = Sheet(n_m, tr("Attendance of the month", "Présence du mois", "Rekap absensi bulanan")[l], tr("Type the first day of the month in B3, then your team in the two white columns.", "Tapez le premier jour du mois en B3, puis votre équipe dans les deux colonnes blanches.", "Ketik tanggal 1 bulan itu di B3, lalu isi tim di dua kolom putih.")[l], [22, 14, 12, 12, 14, 12, 12, 12, 12])
    m.put("A3", tr("Month starting", "Mois du", "Bulan mulai")[l], "ctext"); m.put("B3", D(2026, 12, 1), "date")
    m.head(tr(["Name", "Usual start", "Days present", "Times late", "Minutes late", "Absent", "Sick", "Leave", "Hours"], ["Nom", "Arrivée prévue", "Jours présents", "Retards", "Minutes de retard", "Absent", "Malade", "Congé", "Heures"], ["Nama", "Jam masuk normal", "Hari hadir", "Kali telat", "Menit telat", "Alpa", "Sakit", "Cuti", "Jam kerja"])[l])
    G = lambda c: rng(n_g, c, N)
    base = lambda r: f'{G("B")},$A{r},{G("A")},">="&$B$3,{G("A")},"<"&EDATE($B$3,1)'
    w = lambda r, f: f'IF($A{r}="","",{f})'
    Rm = []
    for i, p in enumerate(W):
        x = [d for d in X if d[1] == i]
        Rm.append((p, (sum(d[2] == 0 for d in x), sum((late(d) or 0) > 0 for d in x), sum(late(d) or 0 for d in x), sum(d[2] == 1 for d in x), sum(d[2] == 2 for d in x), sum(d[2] == 3 for d in x), round(sum(hrs(d) or 0 for d in x), 2))))
    cs = lambda t: ("cnum", lambda r: w(r, f'COUNTIFS({base(r)},{G("C")},"{t}")'))
    grid(m, NW, Rm, ("text", "time"), (cs(pr), ("cnum", lambda r: w(r, f'COUNTIFS({base(r)},{G("H")},">0")')), ("cnum", lambda r: w(r, f'SUMIFS({G("H")},{base(r)})')), cs(ab), cs(si), cs(le), ("cnum", lambda r: w(r, f'ROUND(SUMIFS({G("G")},{base(r)}),2)'))))
    p = Sheet(n_p, tr("Sign-in sheet", "Feuille de présence", "Daftar hadir")[l], tr("Type the date in B3, then print. Names come from the month sheet.", "Tapez la date en B3, puis imprimez. Les noms viennent de la feuille du mois.", "Ketik tanggal di B3, lalu cetak. Nama berasal dari rekap bulan.")[l], [26, 14, 28, 14, 28])
    p.put("A3", "Date" if l != "id" else "Tanggal", "ctext"); p.put("B3", D(2026, 12, 30), "date")
    p.head(tr(["Name", "Time in", "Signature", "Time out", "Signature"], ["Nom", "Arrivée", "Signature", "Départ", "Signature"], ["Nama", "Jam masuk", "Tanda tangan", "Jam pulang", "Tanda tangan"])[l])
    for i in range(30):
        r = FIRST + i
        p.put(f"A{r}", W[i][0] if i < 3 else "", "ctext", f"IF('{n_m}'!A{r}=\"\",\"\",'{n_m}'!A{r})"); p.heights[r] = 26
        for c in "BCDE": p.put(f"{c}{r}", None, "text")
    lines = tr(["On Month, type the first day of the month, the names of your team and each person's usual start time.", "Print the Sign-in sheet if people sign on paper.", "On Log, add one line per person and per day. Type times as 8:30.", "For an absence, choose the status and leave the times empty.", "Night shifts work: 22:00 to 6:00 counts as eight hours, less the break.", "Check the rules on working-time records in your country: some ask you to keep them for years."],
               ["Dans Mois, tapez le premier jour du mois, les noms de l'équipe et l'heure d'arrivée prévue.", "Imprimez la Feuille à signer si l'équipe signe sur papier.", "Dans Pointages, ajoutez une ligne par personne et par jour. Tapez les heures sous la forme 8:30.", "Pour une absence, choisissez le statut et laissez les heures vides.", "Le travail de nuit fonctionne : de 22:00 à 6:00, le fichier compte huit heures, moins la pause.", "Vérifiez les règles de votre pays sur le décompte du temps de travail : il faut parfois le conserver plusieurs années."],
               ["Di Rekap bulan, isi tanggal 1, nama tim, dan jam masuk normal setiap orang.", "Cetak Lembar tanda tangan bila tim tanda tangan di kertas.", "Di Catatan, tambah satu baris per orang per hari. Ketik jam seperti 8:30.", "Untuk yang tidak masuk, pilih status dan kosongkan jamnya.", "Shift malam juga bisa: 22:00 sampai 6:00 dihitung delapan jam, dikurangi istirahat.", "Periksa aturan pencatatan jam kerja di negara Anda: kadang harus disimpan bertahun-tahun."])[l]
    save(file, [s, m, p, help_sheet(l, lines, slug, "custom-scheduling-system")])
    num = lambda v: f"{v:g}" if l == "en" else f"{v:g}".replace(".", ",")
    preview(slug, l, file, [n_g, n_m, n_p, HELP[l]], n_g, [head[i] for i in (0, 1, 2, 3, 4, 6, 7)], [[show(x[0], l), W[x[1]][0], st[x[2]], show(x[3], l), show(x[4], l), num(hrs(x)) if x[3] else "", str(late(x))] for x in X[:5]], 2)


def packing(l):
    slug = "packing-list-template"
    file = tr("packing-list-template.xlsx", "liste-de-colisage-excel.xlsx", "packing-list-excel.xlsx")[l]
    n_l, n_s = tr("Packing list", "Liste de colisage", "Packing list")[l], tr("Shipment", "Expédition", "Pengiriman")[l]
    X = list(zip(tr(["Oak chairs", "Table legs", "Screws and fittings"], ["Chaises en chêne", "Pieds de table", "Visserie"], ["Kursi jati", "Kaki meja", "Sekrup dan aksesori"])[l], ("CH-01", "TL-04", "SC-10"), (4, 6, 1), (2, 8, 200), (11, 14.5, 9), (13.2, 15.8, 9.6), (80, 90, 40), (60, 30, 30), (95, 20, 25)))
    N = 100
    s = Sheet(n_l, tr("What is in each box", "Ce que contient chaque colis", "Isi setiap koli")[l], WHITE[l], [28, 13, 10, 12, 14, 14, 10, 10, 10, 12, 14, 14, 13])
    head = tr(["Item", "Reference", "Boxes", "Pieces per box", "Net kg per box", "Gross kg per box", "Length cm", "Width cm", "Height cm", "Total pieces", "Total net kg", "Total gross kg", "Volume m³"], ["Article", "Référence", "Colis", "Pièces par colis", "Poids net par colis (kg)", "Poids brut par colis (kg)", "Longueur cm", "Largeur cm", "Hauteur cm", "Total pièces", "Poids net total (kg)", "Poids brut total (kg)", "Volume m³"], ["Barang", "Kode", "Koli", "Isi per koli", "Berat bersih per koli (kg)", "Berat kotor per koli (kg)", "Panjang cm", "Lebar cm", "Tinggi cm", "Total isi", "Total bersih (kg)", "Total kotor (kg)", "Volume m³"])[l]
    s.head(head); s.heights[FIRST - 1] = 48
    calc = lambda x: (x[2] * x[3], round(x[2] * x[4], 2), round(x[2] * x[5], 2), round(x[2] * x[6] * x[7] * x[8] / 1e6, 3))
    w = lambda r, f: f'IF(OR($A{r}="",$C{r}=""),"",{f})'
    grid(s, N, [(x, calc(x)) for x in X], ("text", "text") + ("num",) * 7, (("cnum", lambda r: w(r, f"C{r}*D{r}")), ("cnum", lambda r: w(r, f"ROUND(C{r}*E{r},2)")), ("cnum", lambda r: w(r, f"ROUND(C{r}*F{r},2)")), ("cnum", lambda r: w(r, f"ROUND(C{r}*G{r}*H{r}*I{r}/1000000,3)"))))
    s.colour(f"F{FIRST}:F{FIRST + N - 1}", f'AND(ISNUMBER(E{FIRST}),ISNUMBER(F{FIRST}),F{FIRST}<E{FIRST})', RED)
    e = Sheet(n_s, tr("Packing list", "Liste de colisage", "Packing list")[l], tr("Fill in the white cells, then print this page with the list.", "Remplissez les cases blanches, puis imprimez cette page avec la liste.", "Isi sel putih, lalu cetak halaman ini bersama daftarnya.")[l], [40, 46], freeze=False)
    lab = tr(["Packing list number", "Date", "Sender: name and address", "Recipient: name and address", "Order or invoice number", "Carrier and tracking number", "Marks on the boxes"], ["Numéro de la liste", "Date", "Expéditeur : nom et adresse", "Destinataire : nom et adresse", "Numéro de commande ou de facture", "Transporteur et numéro de suivi", "Marques sur les colis"], ["Nomor packing list", "Tanggal", "Pengirim: nama dan alamat", "Penerima: nama dan alamat", "Nomor pesanan atau invoice", "Ekspedisi dan nomor resi", "Tanda pada koli"])[l]
    for i, x in enumerate(lab):
        e.put(f"A{4 + i}", x, "ctext"); e.put(f"B{4 + i}", ("PL-001", D(2026, 12, 30))[i] if i < 2 else None, "date" if i == 1 else "text")
    for r in (6, 7): e.heights[r] = 48
    C = [calc(x) for x in X]; vol = round(sum(c[3] for c in C), 3)
    tots = (sum(x[2] for x in X), sum(c[0] for c in C), round(sum(c[1] for c in C), 2), round(sum(c[2] for c in C), 2), vol, 5000, round(vol * 1e6 / 5000, 1))
    tl = tr(["Number of boxes", "Number of pieces", "Net weight, kg", "Gross weight, kg", "Volume, m³", "Carrier's divisor (ask your carrier)", "Volumetric weight, kg", "Weight the carrier will probably charge, kg"], ["Nombre de colis", "Nombre de pièces", "Poids net, kg", "Poids brut, kg", "Volume, m³", "Diviseur du transporteur (à demander)", "Poids volumétrique, kg", "Poids probablement facturé, kg"], ["Jumlah koli", "Jumlah isi", "Berat bersih, kg", "Berat kotor, kg", "Volume, m³", "Pembagi ekspedisi (tanya ekspedisi)", "Berat volumetrik, kg", "Berat yang kemungkinan ditagih, kg"])[l]
    fm = [f"SUM({rng(n_l, c, N)})" for c in "CJKLM"]
    for i, x in enumerate(tl):
        r = 12 + i; e.put(f"A{r}", x, "ctext")
        if i < 5: e.put(f"B{r}", tots[i], "cnum", f"ROUND({fm[i]},3)")
        elif i == 5: e.put(f"B{r}", 5000, "num")
        elif i == 6: e.put(f"B{r}", tots[6], "cnum", "IF(SUM(B17)=0,0,ROUND(B16*1000000/B17,1))")
        else: e.put(f"B{r}", max(tots[3], tots[6]), "cnum", "MAX(B15,B18)")
    for i, x in enumerate(tr(["Packed by, signature", "Received by, date and signature"], ["Emballé par, signature", "Reçu par, date et signature"], ["Dikemas oleh, tanda tangan", "Diterima oleh, tanggal dan tanda tangan"])[l]):
        e.put(f"A{21 + i}", x, "ctext"); e.put(f"B{21 + i}", None, "text"); e.heights[21 + i] = 40
    lines = tr(["On Packing list, add one line per kind of box: what is inside, how many boxes, weight and size.", "Net weight is the goods alone. Gross weight includes the box, the filling and the pallet. A gross weight below the net one turns red.", "On Shipment, type the addresses and the order number.", "Ask your carrier for their divisor: 5000 and 6000 are common. Light, bulky boxes are charged by volume.", "Put one copy inside a box marked 'packing list' and give one to the driver. For exports, the figures must match the commercial invoice."],
               ["Dans Liste de colisage, ajoutez une ligne par type de colis : contenu, nombre, poids et dimensions.", "Le poids net est celui des marchandises seules. Le poids brut comprend le carton, le calage et la palette. Un brut inférieur au net passe en rouge.", "Dans Expédition, tapez les adresses et le numéro de commande.", "Demandez son diviseur au transporteur : 5000 et 6000 sont courants. Les colis légers et volumineux sont facturés au volume.", "Mettez un exemplaire dans un colis marqué « liste de colisage » et donnez-en un au chauffeur. À l'export, les chiffres doivent correspondre à la facture commerciale."],
               ["Di Packing list, tambah satu baris per jenis koli: isi, jumlah koli, berat, dan ukuran.", "Berat bersih hanya barangnya. Berat kotor termasuk kardus, bantalan, dan palet. Berat kotor di bawah berat bersih menjadi merah.", "Di Pengiriman, isi alamat dan nomor pesanan.", "Tanya pembagi ke ekspedisi: 5000 dan 6000 umum dipakai. Koli ringan tapi besar ditagih menurut volume.", "Taruh satu salinan di dalam koli bertanda 'packing list' dan berikan satu ke sopir. Untuk ekspor, angkanya harus sama dengan commercial invoice."])[l]
    save(file, [s, e, help_sheet(l, lines, slug, "custom-inventory-system")])
    num = lambda v: f"{v:g}" if l == "en" else f"{v:g}".replace(".", ",")
    preview(slug, l, file, [n_l, n_s, HELP[l]], n_l, [head[i] for i in (0, 2, 3, 9, 10, 11, 12)], [[x[0], str(x[2]), str(x[3]), *map(num, calc(x))] for x in X], -1)


def materials(l):
    slug = "bill-of-materials-template"
    file = tr("bill-of-materials-template.xlsx", "nomenclature-produit-excel.xlsx", "template-bill-of-materials.xlsx")[l]
    n_p, n_b, n_c = tr("Products", "Produits", "Produk")[l], tr("Materials per product", "Composition", "Bahan per produk")[l], tr("Parts", "Composants", "Komponen")[l]
    k = tr(1, 1, 10000)[l]
    C = list(zip(("P-01", "P-02", "P-03", "P-04"), tr(["Oak board, m²", "Table leg", "Screw pack", "Varnish, litre"], ["Panneau chêne, m²", "Pied de table", "Sachet de vis", "Vernis, litre"], ["Papan jati, m²", "Kaki meja", "Paket sekrup", "Pernis, liter"])[l], tr(["Timber yard", "Metal shop", "Hardware store", "Paint shop"], ["Scierie", "Métallerie", "Quincaillerie", "Droguerie"], ["Toko kayu", "Bengkel besi", "Toko besi", "Toko cat"])[l], (42, 9, 2.5, 18), (20, 30, 40, 5)))
    P = list(zip(tr(["Oak table", "Wall shelf"], ["Table en chêne", "Étagère murale"], ["Meja jati", "Rak dinding"])[l], (10, 15)))
    X = [(0, 0, 1.2, .1), (0, 1, 4, 0), (0, 2, 1, 0), (0, 3, .25, .05), (1, 0, .3, .1), (1, 2, 1, 0)]
    NP, NX, NC = 100, 1000, 300
    need = lambda x: round(x[2] * (1 + x[3]), 4)
    can = lambda x: int(round(C[x[1]][4] / need(x), 6))
    b = Sheet(n_b, tr("What goes into each product", "Ce qui entre dans chaque produit", "Apa saja yang dibutuhkan setiap produk")[l], WHITE[l], [26, 12, 13, 11, 26, 14, 14, 16, 15])
    head = tr(["Product", "Part", "Quantity for one", "Waste", "Part name", "With waste", "Cost for one", "For the plan", "Stock allows"], ["Produit", "Composant", "Quantité pour un", "Perte", "Désignation", "Avec la perte", "Coût pour un", "Pour le programme", "Stock suffisant pour"], ["Produk", "Komponen", "Jumlah per unit", "Susut", "Nama komponen", "Termasuk susut", "Biaya per unit", "Untuk rencana", "Stok cukup untuk"])[l]
    b.head(head)
    look = lambda c, r: f"INDEX({rng(n_c, c, NC)},MATCH($B{r},{rng(n_c, 'A', NC)},0))"
    w = lambda r, f: f'IF(OR($A{r}="",$B{r}="",$C{r}=""),"",IFERROR({f},"?"))'
    R = [((P[x[0]][0], C[x[1]][0], x[2], x[3] or None), (C[x[1]][1], need(x), round(need(x) * C[x[1]][3] * k, 4), round(need(x) * P[x[0]][1], 4), can(x))) for x in X]
    grid(b, NX, R, ("text", "text", "num", "pct"), (
        ("ctext", lambda r: w(r, look("B", r))), ("cnum", lambda r: w(r, f"ROUND(C{r}*(1+D{r}),4)")), ("cmoney", lambda r: w(r, f"ROUND(F{r}*{look('D', r)},4)")),
        ("cnum", lambda r: w(r, f"ROUND(F{r}*SUMIFS({rng(n_p, 'B', NP)},{rng(n_p, 'A', NP)},$A{r}),4)")), ("cnum", lambda r: w(r, f"ROUNDDOWN(ROUND({look('E', r)}/F{r},6),0)"))))
    b.options(f"A{FIRST}:A{FIRST + NX - 1}", rng(n_p, "A", NP)); b.options(f"B{FIRST}:B{FIRST + NX - 1}", rng(n_c, "A", NC))
    b.colour(f"E{FIRST}:E{FIRST + NX - 1}", f'E{FIRST}="?"', RED)
    st = tr(["Enough parts", "Parts missing", "No materials listed"], ["Composants suffisants", "Composants manquants", "Composition vide"], ["Komponen cukup", "Komponen kurang", "Bahan belum diisi"])[l]
    p = Sheet(n_p, tr("What you make, and what it costs in parts", "Ce que vous fabriquez, et son coût en composants", "Yang dibuat, dan biaya komponennya")[l], WHITE[l], [28, 14, 16, 18, 18, 22])
    ph = tr(["Product", "To make", "Parts for one", "Parts cost for one", "Stock allows", "Status"], ["Produit", "À fabriquer", "Composants pour un", "Coût composants", "Stock suffisant pour", "Statut"], ["Produk", "Akan dibuat", "Jenis komponen", "Biaya komponen", "Stok cukup untuk", "Status"])[l]
    p.head(ph)
    A, Gc, I = rng(n_b, "A", NX), rng(n_b, "G", NX), rng(n_b, "I", NX)
    wp = lambda r, f: f'IF($A{r}="","",{f})'
    Rp = []
    for i, y in enumerate(P):
        m = [x for x in X if x[0] == i]; lo = min(can(x) for x in m)
        Rp.append((y, (len(m), round(sum(need(x) * C[x[1]][3] * k for x in m), 4), lo, st[0] if lo >= y[1] else st[1])))
    grid(p, NP, Rp, ("text", "num"), (("cnum", lambda r: wp(r, f"COUNTIFS({A},$A{r})")), ("cmoney", lambda r: wp(r, f"SUMIFS({Gc},{A},$A{r})")), ("cnum", lambda r: wp(r, f'IF(C{r}=0,"",_xlfn.MINIFS({I},{A},$A{r}))')),
        ("ctext", lambda r: wp(r, f'IF(C{r}=0,"{st[2]}",IF(E{r}>=B{r},"{st[0]}","{st[1]}"))'))))
    states(p, "F", NP, ((st[0], GREEN), (st[1], RED), (st[2], AMBER)))
    c = Sheet(n_c, tr("Parts: price, stock and what to buy", "Composants : prix, stock et achats à faire", "Komponen: harga, stok, dan yang harus dibeli")[l], WHITE[l], [12, 28, 20, 13, 12, 16, 14, 18])
    c.head(tr(["Code", "Part", "Supplier", "Price ex tax", "In stock", "Needed for the plan", "To buy", "Cost to buy"], ["Code", "Composant", "Fournisseur", "Prix HT", "En stock", "Besoin du programme", "À acheter", "Coût des achats"], ["Kode", "Komponen", "Pemasok", "Harga", "Stok", "Kebutuhan rencana", "Harus dibeli", "Biaya beli"])[l])
    Rc = []
    for i, y in enumerate(C):
        q_ = round(sum(round(need(x) * P[x[0]][1], 4) for x in X if x[1] == i), 4); buy = max(0, round(q_ - y[4], 4))
        Rc.append(((y[0], y[1], y[2], y[3] * k, y[4]), (q_, buy, buy * y[3] * k)))
    grid(c, NC, Rc, ("text", "text", "text", "money", "num"), (("cnum", lambda r: wp(r, f"ROUND(SUMIFS({rng(n_b, 'H', NX)},{rng(n_b, 'B', NX)},$A{r}),4)")), ("cnum", lambda r: wp(r, f"MAX(0,ROUND(F{r}-E{r},4))")), ("cmoney", lambda r: wp(r, f"G{r}*D{r}"))))
    c.colour(f"G{FIRST}:G{FIRST + NC - 1}", f"AND(ISNUMBER(G{FIRST}),G{FIRST}>0)", AMBER)
    lines = tr(["On Parts, give each part a code, its price before tax and what you have in stock.", "On Products, list what you make and how many you plan to make.", "On Materials per product, add one line per part: the quantity for ONE product, and the waste (offcuts, breakage).", "Products then shows the cost of parts and how many you can make with the stock you have.", "Parts shows what to buy for the plan. Each product is checked against the whole stock: if two products share a part, trust the To buy column."],
               ["Dans Composants, donnez un code à chaque composant, son prix HT et le stock.", "Dans Produits, listez ce que vous fabriquez et la quantité prévue.", "Dans Composition, ajoutez une ligne par composant : la quantité pour UN produit, et la perte (chutes, casse).", "Produits montre alors le coût en composants et combien vous pouvez en fabriquer avec le stock.", "Composants montre ce qu'il faut acheter. Chaque produit est comparé au stock entier : si deux produits partagent un composant, fiez-vous à la colonne À acheter."],
               ["Di Komponen, beri kode setiap komponen, harganya, dan stoknya.", "Di Produk, tulis yang Anda buat dan jumlah rencananya.", "Di Bahan per produk, tambah satu baris per komponen: jumlah untuk SATU produk, dan susutnya (potongan, rusak).", "Produk lalu menunjukkan biaya komponen dan berapa unit yang bisa dibuat dengan stok sekarang.", "Komponen menunjukkan yang harus dibeli. Setiap produk dibandingkan dengan seluruh stok: bila dua produk memakai komponen yang sama, percayai kolom Harus dibeli."])[l]
    save(file, [p, b, c, help_sheet(l, lines, slug, "custom-inventory-system")])
    num = lambda v: f"{v:g}" if l == "en" else f"{v:g}".replace(".", ",")
    preview(slug, l, file, [n_p, n_b, n_c, HELP[l]], n_b, [head[i] for i in (0, 1, 2, 4, 5, 6, 8)], [[a[0], a[1], num(a[2]), v[0], num(v[1]), show(round(v[2], 2), l, "money"), str(v[4])] for a, v in R], -1)


def bank(l):
    slug = "bank-reconciliation-template"
    file = tr("bank-reconciliation-template.xlsx", "rapprochement-bancaire-excel.xlsx", "format-rekonsiliasi-bank-excel.xlsx")[l]
    n_r, n_b, n_k = tr("Result", "Résultat", "Hasil")[l], tr("Bank", "Banque", "Bank")[l], tr("Books", "Comptabilité", "Pembukuan")[l]
    ok, mb, mk, ref = tr(["Matched", "Missing in the books", "Not at the bank yet", "Type a reference"], ["Rapproché", "Absent de la comptabilité", "Pas encore en banque", "Référence à saisir"], ["Cocok", "Belum dibukukan", "Belum masuk bank", "Isi nomor referensi"])[l]
    k = tr(1, 1, 10000)[l]
    d = tr(["Hill Street Bakery, invoice 101", "Rent", "Card sales", "Bank fee", "Timber yard", "Marlow Hotel, invoice 104"], ["Boulangerie du Pont, facture 101", "Loyer", "Ventes par carte", "Frais bancaires", "Scierie", "Hôtel Marlot, facture 104"], ["Toko Roti Melati, invoice 101", "Sewa", "Penjualan kartu", "Biaya bank", "Toko kayu", "Hotel Makmur, invoice 104"])[l]
    B = [(D(2026, 12, 3), "101", d[0], 1250), (D(2026, 12, 5), "R12", d[1], -900), (D(2026, 12, 14), "CB-50", d[2], 2310.4), (D(2026, 12, 31), "FEE12", d[3], -18.5)]
    K = [(D(2026, 12, 1), "101", d[0], 1250), (D(2026, 12, 5), "R12", d[1], -900), (D(2026, 12, 13), "CB-50", d[2], 2310.4), (D(2026, 12, 29), "P77", d[4], -460), (D(2026, 12, 30), "104", d[5], 780)]
    N = 500
    key = lambda X: [(x[1], x[3]) for x in X]
    bs = [ok if x in key(K) else mb for x in key(B)]; ks = [ok if x in key(B) else mk for x in key(K)]
    start = 3000
    balb, balk = (start + sum(x[3] for x in B)) * k, (start + sum(x[3] for x in K)) * k
    head = tr(["Date", "Reference", "Description", "Amount (+ in, - out)", "Status"], ["Date", "Référence", "Libellé", "Montant (+ entrée, - sortie)", "Statut"], ["Tanggal", "Referensi", "Keterangan", "Jumlah (+ masuk, - keluar)", "Status"])[l]
    def side(name, title, X, other, miss, stt):
        s = Sheet(name, title, WHITE[l], [13, 16, 40, 20, 26]); s.head(head)
        grid(s, N, [((x[0], x[1], x[2], x[3] * k), (stt[i],)) for i, x in enumerate(X)], ("date", "phone", "text", "money"), (
            ("ctext", lambda r: f'IF(D{r}="","",IF(B{r}="","{ref}",IF(COUNTIFS(B${FIRST}:B{r},B{r},D${FIRST}:D{r},D{r})<=COUNTIFS({rng(other, "B", N)},B{r},{rng(other, "D", N)},D{r}),"{ok}","{miss}")))'),))
        states(s, "E", N, ((ok, GREEN), (miss, AMBER), (ref, RED)))
        return s
    b = side(n_b, tr("Lines of the bank statement", "Lignes du relevé bancaire", "Baris rekening koran")[l], B, n_k, mb, bs)
    c = side(n_k, tr("Lines of your books", "Lignes de votre comptabilité", "Baris pembukuan Anda")[l], K, n_b, mk, ks)
    s = Sheet(n_r, tr("Do the bank and the books agree?", "La banque et la comptabilité sont-elles d'accord ?", "Apakah bank dan pembukuan cocok?")[l], tr("Type the two closing balances in the white cells.", "Tapez les deux soldes de fin dans les cases blanches.", "Ketik dua saldo akhir di sel putih.")[l], [64, 20], freeze=False)
    lab = tr(["Closing balance on the bank statement", "Books lines the bank has not processed yet", "Corrected bank balance", "Closing balance in your books", "Bank lines missing in the books", "Corrected books balance", "Difference", "Lines matched", "Lines to check"],
             ["Solde de fin du relevé bancaire", "Écritures pas encore passées en banque", "Solde bancaire corrigé", "Solde de fin en comptabilité", "Lignes de banque absentes de la comptabilité", "Solde comptable corrigé", "Écart", "Lignes rapprochées", "Lignes à vérifier"],
             ["Saldo akhir rekening koran", "Catatan pembukuan yang belum diproses bank", "Saldo bank setelah koreksi", "Saldo akhir pembukuan", "Baris bank yang belum dibukukan", "Saldo buku setelah koreksi", "Selisih", "Baris yang cocok", "Baris yang perlu dicek"])[l]
    miss_k = sum(x[3] for x, y in zip(K, ks) if y == mk) * k; miss_b = sum(x[3] for x, y in zip(B, bs) if y == mb) * k
    nb = bs.count(ok) + ks.count(ok); nt = len(bs) + len(ks) - nb
    V = [(balb, "money", None), (miss_k, "cmoney", f'SUMIFS({rng(n_k, "D", N)},{rng(n_k, "E", N)},"{mk}")'), (balb + miss_k, "cmoney", "B4+B5"), (balk, "money", None), (miss_b, "cmoney", f'SUMIFS({rng(n_b, "D", N)},{rng(n_b, "E", N)},"{mb}")'), (balk + miss_b, "cmoney", "B7+B8"),
         (0, "cmoney", "ROUND(B6-B9,2)"), (nb, "cnum", f'COUNTIF({rng(n_b, "E", N)},"{ok}")+COUNTIF({rng(n_k, "E", N)},"{ok}")'), (nt, "cnum", f'COUNT({rng(n_b, "D", N)})+COUNT({rng(n_k, "D", N)})-B11')]
    assert abs((balb + miss_k) - (balk + miss_b)) < 1e-6
    for i, (x, (v, sty, f)) in enumerate(zip(lab, V)):
        s.put(f"A{4 + i}", x, "ctext"); s.put(f"B{4 + i}", v, sty, f)
    vd = tr(["The two sides agree.", "There is still a difference: look for a wrong amount, a missing line or a wrong balance."], ["Les deux côtés sont d'accord.", "Il reste un écart : cherchez un montant faux, une ligne oubliée ou un solde mal recopié."], ["Kedua sisi cocok.", "Masih ada selisih: cari jumlah yang salah, baris yang hilang, atau saldo yang keliru."])[l]
    s.put("A14", vd[0], "big", f'IF(B10=0,"{vd[0]}","{vd[1]}")')
    s.colour("B10", "B10<>0", RED); s.colour("B10", "B10=0", GREEN)
    lines = tr(["On Bank, paste the lines of the month's statement: date, reference, description, amount. Money out is negative.", "On Books, do the same with your own records.", "A line matches when the reference and the amount are the same on both sides. Use the invoice or cheque number as the reference.", "On Result, type the two closing balances. A difference of zero means the month is explained.", "Record the bank lines missing in your books, such as fees, then start the next month in a copy of this file."],
               ["Dans Banque, collez les lignes du relevé du mois : date, référence, libellé, montant. Les sorties sont négatives.", "Dans Comptabilité, faites de même avec vos écritures.", "Une ligne est rapprochée quand la référence et le montant sont identiques des deux côtés. Prenez le numéro de facture ou de chèque comme référence.", "Dans Résultat, tapez les deux soldes de fin. Un écart de zéro veut dire que le mois est expliqué.", "Enregistrez les lignes de banque absentes de la comptabilité, comme les frais, puis commencez le mois suivant dans une copie."],
               ["Di Bank, tempel baris rekening koran bulan itu: tanggal, referensi, keterangan, jumlah. Uang keluar bernilai minus.", "Di Pembukuan, lakukan hal yang sama dengan catatan Anda.", "Baris cocok bila referensi dan jumlahnya sama di kedua sisi. Pakai nomor invoice atau cek sebagai referensi.", "Di Hasil, ketik dua saldo akhir. Selisih nol berarti bulan itu sudah jelas.", "Catat baris bank yang belum dibukukan, misalnya biaya admin, lalu mulai bulan berikutnya di salinan file ini."])[l]
    save(file, [s, b, c, help_sheet(l, lines, slug, "custom-client-portal")])
    preview(slug, l, file, [n_r, n_b, n_k, HELP[l]], n_k, head, [[show(x[0], l), x[1], x[2], show(x[3] * k, l, "money"), y] for x, y in zip(K, ks)], 4)


def skills(l):
    slug = "skills-matrix-template"
    file = tr("skills-matrix-template.xlsx", "matrice-de-competences-excel.xlsx", "template-matriks-kompetensi.xlsx")[l]
    n_m, n_s, n_t = tr("Matrix", "Matrice", "Matriks")[l], tr("Skills", "Compétences", "Keahlian")[l], tr("Training", "Formations", "Pelatihan")[l]
    S = list(zip(tr(["Open the shop alone", "Run the till", "Prepare orders", "Drive the van", "First aid"], ["Ouvrir seul le magasin", "Tenir la caisse", "Préparer les commandes", "Conduire le fourgon", "Premiers secours"], ["Buka toko sendiri", "Kasir", "Menyiapkan pesanan", "Menyetir mobil box", "P3K"])[l], (2, 3, 2, 2, 1)))
    P = [("Alex", tr("Manager", "Responsable", "Manajer")[l], (4, 4, 3, 3, 0)), ("Nina", tr("Sales", "Vente", "Penjualan")[l], (3, 4, 2, 0, 3)), ("Sam", tr("Stock", "Stock", "Gudang")[l], (1, 3, 4, 2, 0))]
    N, NS, NT = 40, 12, 300
    st = tr(["Covered", "One person short", "At risk"], ["Couvert", "Il manque une personne", "À risque"], ["Aman", "Kurang satu orang", "Berisiko"])[l]
    m = Sheet(n_m, tr("Who can do what", "Qui sait faire quoi", "Siapa bisa apa")[l], tr("0 = no, 1 = learning, 2 = with help, 3 = alone, 4 = can teach others. Skill names come from the other sheet.", "0 = non, 1 = en apprentissage, 2 = avec aide, 3 = seul, 4 = peut former. Les compétences viennent de l'autre feuille.", "0 = belum, 1 = belajar, 2 = dengan bantuan, 3 = mandiri, 4 = bisa mengajar. Nama keahlian dari sheet lain.")[l], [20, 18] + [13] * NS + [14])
    m.head(tr(["Name", "Job"], ["Nom", "Poste"], ["Nama", "Jabatan"])[l]); m.heights[FIRST - 1] = 48
    for i in range(NS): m.put(f"{L(2 + i)}4", S[i][0] if i < len(S) else "", "head", f"IF('{n_s}'!$A${FIRST + i}=\"\",\"\",'{n_s}'!$A${FIRST + i})")
    m.put("O4", tr("Skills done alone", "Compétences en autonomie", "Keahlian mandiri")[l], "head")
    grid(m, N, [((p[0], p[1], *p[2]) + (None,) * (NS - 5), (sum(v >= 3 for v in p[2]),)) for p in P], ("text", "text") + ("num",) * NS, (("cnum", lambda r: f'IF(A{r}="","",COUNTIF(C{r}:N{r},">=3"))'),))
    a = f"C{FIRST}:N{FIRST + N - 1}"
    m.options(a, list("01234")); m.colour(a, f"AND(ISNUMBER(C{FIRST}),C{FIRST}>=3)", GREEN); m.colour(a, f"AND(ISNUMBER(C{FIRST}),C{FIRST}>=1)", AMBER); m.colour(a, f"AND(ISNUMBER(C{FIRST}),C{FIRST}=0)", RED)
    s = Sheet(n_s, tr("Is each skill covered if someone is away?", "Chaque compétence est-elle couverte en cas d'absence ?", "Apakah setiap keahlian aman bila ada yang absen?")[l], WHITE[l], [34, 18, 18, 18, 12, 24])
    head = tr(["Skill", "People needed", "Can do it alone", "Learning", "Short by", "Status"], ["Compétence", "Personnes nécessaires", "Autonomes", "En apprentissage", "Manque", "Statut"], ["Keahlian", "Orang dibutuhkan", "Bisa mandiri", "Sedang belajar", "Kurang", "Status"])[l]
    s.head(head)
    R = []
    for i, x in enumerate(S):
        n = sum(p[2][i] >= 3 for p in P); q_ = sum(1 <= p[2][i] < 3 for p in P); g = max(0, x[1] - n)
        R.append((x, (n, q_, g, st[0] if g == 0 else st[2] if n == 0 or g > 1 else st[1])))
    col = lambda r: rng(n_m, L(2 + r - FIRST), N)
    w = lambda r, f: f'IF($A{r}="","",{f})'
    grid(s, NS, R, ("text", "num"), (("cnum", lambda r: w(r, f'COUNTIF({col(r)},">=3")')), ("cnum", lambda r: w(r, f'COUNTIFS({col(r)},">=1",{col(r)},"<3")')), ("cnum", lambda r: w(r, f"MAX(0,B{r}-C{r})")),
        ("ctext", lambda r: w(r, f'IF(E{r}=0,"{st[0]}",IF(OR(C{r}=0,E{r}>1),"{st[2]}","{st[1]}"))'))))
    states(s, "F", NS, ((st[0], GREEN), (st[1], AMBER), (st[2], RED)))
    ts = tr(["Expired", "Renew within 60 days", "Valid", "Planned", "Late"], ["Expirée", "À renouveler sous 60 jours", "Valable", "Prévue", "En retard"], ["Kedaluwarsa", "Perbarui dalam 60 hari", "Berlaku", "Terjadwal", "Terlambat"])[l]
    X = [("Nina", S[4][0], D(2025, 2, 10), D(2025, 2, 10), D(2027, 2, 10)), ("Sam", S[3][0], D(2027, 1, 20), None, None), ("Alex", S[4][0], D(2026, 11, 30), None, None)]
    stat = lambda x: (ts[2] if not x[4] else ts[0] if x[4] < BUILD_DAY else ts[1] if x[4] <= BUILD_DAY + dt.timedelta(60) else ts[2]) if x[3] else ts[4] if x[2] and x[2] < BUILD_DAY else ts[3]
    t = Sheet(n_t, tr("Training, and certificates to renew", "Formations, et habilitations à renouveler", "Pelatihan, dan sertifikat yang harus diperbarui")[l], WHITE[l], [20, 30, 14, 14, 16, 28])
    t.head(tr(["Name", "Skill or certificate", "Planned on", "Done on", "Valid until", "Status"], ["Nom", "Compétence ou habilitation", "Prévue le", "Faite le", "Valable jusqu'au", "Statut"], ["Nama", "Keahlian atau sertifikat", "Rencana tgl", "Selesai tgl", "Berlaku sampai", "Status"])[l])
    grid(t, NT, [(x, (stat(x),)) for x in X], ("text", "text", "date", "date", "date"), (("ctext", lambda r: f'IF(A{r}="","",IF(D{r}<>"",IF(E{r}="","{ts[2]}",IF(E{r}<TODAY(),"{ts[0]}",IF(E{r}<=TODAY()+60,"{ts[1]}","{ts[2]}"))),IF(AND(C{r}<>"",C{r}<TODAY()),"{ts[4]}","{ts[3]}")))'),))
    t.options(f"A{FIRST}:A{FIRST + NT - 1}", rng(n_m, "A", N))
    states(t, "F", NT, ((ts[0], RED), (ts[4], RED), (ts[1], AMBER), (ts[2], GREEN)))
    lines = tr(["On Skills, list up to twelve things the business cannot stop doing, and how many people must be able to do each one.", "On Matrix, type your team and a level from 0 to 4. Agree the level with the person: it is not a grade.", "Skills then shows where one absence would stop you.", "On Training, plan the courses and type the end date of certificates: first aid, driving, food hygiene, electrical work.", "Look at the red lines before you accept holiday dates."],
               ["Dans Compétences, listez jusqu'à douze tâches que l'entreprise ne peut pas arrêter, et le nombre de personnes nécessaires.", "Dans Matrice, tapez votre équipe et un niveau de 0 à 4. Fixez-le avec la personne : ce n'est pas une note.", "Compétences montre alors où une seule absence vous bloquerait.", "Dans Formations, planifiez les cours et tapez la fin de validité : secourisme, conduite, hygiène, électricité.", "Regardez les lignes rouges avant d'accepter des dates de congé."],
               ["Di Keahlian, tulis sampai dua belas hal yang tidak boleh berhenti, dan berapa orang yang harus bisa.", "Di Matriks, isi tim Anda dan tingkat 0 sampai 4. Sepakati dengan orangnya: ini bukan nilai rapor.", "Keahlian lalu menunjukkan di mana satu orang absen bisa menghentikan usaha.", "Di Pelatihan, jadwalkan kursus dan isi masa berlaku sertifikat: P3K, SIM, higiene makanan, listrik.", "Lihat baris merah sebelum menyetujui tanggal cuti."])[l]
    save(file, [s, m, t, help_sheet(l, lines, slug, "custom-scheduling-system")])
    preview(slug, l, file, [n_s, n_m, n_t, HELP[l]], n_s, head, [[x[0], str(x[1]), *map(str, v[:3]), v[3]] for x, v in R], 5)


def bookings(l):
    slug = "booking-schedule-template"
    file = tr("booking-schedule-template.xlsx", "planning-reservation-excel.xlsx", "template-jadwal-booking.xlsx")[l]
    n_b, n_d, n_r = tr("Bookings", "Réservations", "Booking")[l], tr("Day", "Journée", "Harian")[l], tr("Resources", "Ressources", "Ruang dan alat")[l]
    T = dt.time
    Q = list(zip(tr(["Meeting room", "Van", "Workshop bench"], ["Salle de réunion", "Fourgon", "Établi"], ["Ruang rapat", "Mobil box", "Meja kerja"])[l], (25, 15, 10)))
    k = tr(1, 1, 10000)[l]
    nm = tr(["Hill Street Bakery", "Green Clinic", "Marlow Hotel", "Team"], ["Boulangerie du Pont", "Clinique du Parc", "Hôtel Marlot", "Équipe"], ["Toko Roti Melati", "Klinik Hijau", "Hotel Makmur", "Tim sendiri"])[l]
    X = [(D(2027, 1, 4), T(9, 0), T(11, 0), 0, nm[0]), (D(2027, 1, 4), T(11, 0), T(12, 30), 0, nm[1]), (D(2027, 1, 4), T(8, 0), T(12, 0), 1, nm[2]), (D(2027, 1, 4), T(10, 0), T(14, 0), 1, nm[3]), (D(2027, 1, 5), T(14, 0), T(17, 0), 2, nm[0])]
    N, NR = 1000, 15
    free, clash, wrong = tr(["OK", "Double booking", "Check the times"], ["OK", "Double réservation", "Heures à vérifier"], ["OK", "Bentrok", "Periksa jamnya"])[l]
    mi = lambda t: t.hour * 60 + t.minute
    hit = lambda x: sum(y[0] == x[0] and y[3] == x[3] and y[1] < x[2] and y[2] > x[1] for y in X) > 1
    h = lambda x: round((mi(x[2]) - mi(x[1])) / 60, 2)
    s = Sheet(n_b, tr("Every booking, one line each", "Toutes les réservations, une par ligne", "Semua booking, satu baris per booking")[l], WHITE[l], [13, 10, 10, 24, 28, 20, 24, 10, 14, 20])
    head = tr(["Date", "From", "To", "What is booked", "For whom", "Phone", "Note", "Hours", "Amount", "Check"], ["Date", "De", "À", "Ressource", "Pour qui", "Téléphone", "Remarque", "Heures", "Montant", "Contrôle"], ["Tanggal", "Dari", "Sampai", "Yang dipesan", "Untuk siapa", "Telepon", "Catatan", "Jam", "Jumlah", "Cek"])[l]
    s.head(head)
    G = lambda c: f"${c}${FIRST}:${c}${FIRST + N - 1}"
    no = lambda r, f: f'IF(OR(A{r}="",B{r}="",C{r}="",D{r}=""),"",{f})'
    R = [((x[0], x[1], x[2], Q[x[3]][0], x[4], None, None), (h(x), h(x) * Q[x[3]][1] * k, clash if hit(x) else free)) for x in X]
    grid(s, N, R, ("date", "time", "time", "text", "text", "phone", "text"), (
        ("cnum", lambda r: no(r, f"ROUND((C{r}-B{r})*24,2)")), ("cmoney", lambda r: no(r, f"H{r}*SUMIFS({rng(n_r, 'B', NR)},{rng(n_r, 'A', NR)},D{r})")),
        ("ctext", lambda r: no(r, f'IF(C{r}<=B{r},"{wrong}",IF(COUNTIFS({G("A")},A{r},{G("D")},D{r},{G("B")},"<"&(C{r}-0.0003),{G("C")},">"&(B{r}+0.0003))>1,"{clash}","{free}"))'))))
    s.options(f"D{FIRST}:D{FIRST + N - 1}", rng(n_r, "A", NR))
    states(s, "J", N, ((clash, RED), (wrong, RED), (free, GREEN)))
    d = Sheet(n_d, tr("What is free on a given day?", "Qu'est-ce qui est libre ce jour-là ?", "Apa yang kosong di hari itu?")[l], tr("Type the day in B3. ■ = booked during that hour.", "Tapez le jour en B3. ■ = occupé pendant cette heure.", "Ketik harinya di B3. ■ = terpakai di jam itu.")[l], [24, 13] + [8] * 13)
    day = D(2027, 1, 4)
    d.put("A3", tr("Day", "Jour", "Hari")[l], "ctext"); d.put("B3", day, "date")
    d.head(tr(["Resource", "Hours booked"], ["Ressource", "Heures prises"], ["Ruang atau alat", "Jam terpakai"])[l])
    H = list(range(8, 21))
    for i, x in enumerate(H): d.put(f"{L(2 + i)}4", T(x, 0), "time")
    B = lambda c: rng(n_b, c, N)
    Rd = [((), (q_[0], sum(h(x) for x in X if x[3] == i and x[0] == day)) + tuple("■" if any(x[3] == i and x[0] == day and mi(x[1]) < (t + 1) * 60 and mi(x[2]) > t * 60 for x in X) else "" for t in H)) for i, q_ in enumerate(Q)]
    grid(d, NR, Rd, (), [("ctext", lambda r: f"IF('{n_r}'!A{r}=\"\",\"\",'{n_r}'!A{r})"), ("cnum", lambda r: f'IF($A{r}="","",SUMIFS({B("H")},{B("A")},$B$3,{B("D")},$A{r}))')] +
         [("ctext", lambda r, c=L(2 + i): f'IF($A{r}="","",IF(COUNTIFS({B("A")},$B$3,{B("D")},$A{r},{B("B")},"<"&({c}$4+1/24-0.0003),{B("C")},">"&({c}$4+0.0003))>0,"■",""))') for i in range(len(H))])
    d.colour(f"C{FIRST}:O{FIRST + NR - 1}", f'C{FIRST}="■"', AMBER)
    g = Sheet(n_r, tr("What people can book", "Ce qui se réserve", "Yang bisa dipesan")[l], tr("Type the month's first day in F3 for the totals. Price per hour can stay empty.", "Tapez le premier jour du mois en F3 pour les totaux. Le prix à l'heure peut rester vide.", "Ketik tanggal 1 di F3 untuk totalnya. Harga per jam boleh kosong.")[l], [28, 16, 18, 18, 16, 14])
    g.put("E3", tr("Month starting", "Mois du", "Bulan mulai")[l], "ctext"); g.put("F3", D(2027, 1, 1), "date")
    g.head(tr(["Resource", "Price per hour", "Hours this month", "Amount this month"], ["Ressource", "Prix à l'heure", "Heures du mois", "Montant du mois"], ["Ruang atau alat", "Harga per jam", "Jam bulan ini", "Jumlah bulan ini"])[l])
    f = lambda c: lambda r: f'IF($A{r}="","",SUMIFS({B(c)},{B("D")},$A{r},{B("A")},">="&$F$3,{B("A")},"<"&EDATE($F$3,1)))'
    grid(g, NR, [((q_[0], q_[1] * k), (sum(h(x) for x in X if x[3] == i), sum(h(x) for x in X if x[3] == i) * q_[1] * k)) for i, q_ in enumerate(Q)], ("text", "money"), (("cnum", f("H")), ("cmoney", f("I"))))
    lines = tr(["On Resources, list what people book: rooms, vehicles, machines, tables. A price per hour is optional.", "On Bookings, add one line per booking. Type times as 9:00.", "If the line turns red, the same thing is already booked at that time. Two bookings that follow each other are fine.", "A booking that runs past midnight needs two lines.", "On Day, type a date to see what is free, hour by hour."],
               ["Dans Ressources, listez ce qui se réserve : salles, véhicules, machines, tables. Le prix à l'heure est facultatif.", "Dans Réservations, ajoutez une ligne par réservation. Tapez les heures sous la forme 9:00.", "Si la ligne passe en rouge, la ressource est déjà prise à cette heure. Deux réservations qui se suivent ne posent pas de problème.", "Une réservation qui dépasse minuit demande deux lignes.", "Dans Journée, tapez une date pour voir ce qui est libre, heure par heure."],
               ["Di Ruang dan alat, tulis yang bisa dipesan: ruangan, kendaraan, mesin, meja. Harga per jam tidak wajib.", "Di Booking, tambah satu baris per pesanan. Ketik jam seperti 9:00.", "Bila baris menjadi merah, barang itu sudah dipesan di jam yang sama. Dua booking yang berurutan tidak masalah.", "Booking yang melewati tengah malam butuh dua baris.", "Di Harian, ketik tanggal untuk melihat yang kosong, jam demi jam."])[l]
    save(file, [s, d, g, help_sheet(l, lines, slug, "custom-scheduling-system")])
    num = lambda v: f"{v:g}" if l == "en" else f"{v:g}".replace(".", ",")
    preview(slug, l, file, [n_b, n_d, n_r, HELP[l]], n_b, [head[i] for i in (0, 1, 2, 3, 4, 7, 9)], [[show(a[0], l), show(a[1], l), show(a[2], l), a[3], a[4], num(v[0]), v[2]] for a, v in R], 6)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for lang in LANGS:
        for build in (customers, invoices, orders, roster, cashbook, lambda x: documents(x, True), lambda x: documents(x, False), timesheet, jobs, maintenance, cashflow,
                      lambda x: paper(x, True), lambda x: paper(x, False), expenses, leave, gantt, assets, sales, loan, breakeven,
                      projects, production, vendors, kpis, workorders, actions, prices,
                      budget, attendance, packing, materials, bank, skills, bookings):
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
