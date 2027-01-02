#!/usr/bin/env python3
"""Builds the free stock workbooks served from public/templates (one per language).

    python3 scripts/make-stock-template.py

Standard library only: an .xlsx is a ZIP of XML files. Formulas are written with
their computed values, so a viewer that does not recalculate still shows the
right numbers. The rows shipped in the file are examples to overwrite.
"""
import datetime
import os
import re
import zipfile
from xml.sax.saxutils import escape

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "templates")
ITEM_ROWS = 300
MOVE_ROWS = 2000
FIRST = 5  # first data row on every sheet

LANG = {"stock-template.xlsx": "en", "modele-gestion-stock.xlsx": "fr", "template-stok-barang.xlsx": "id"}
CALL = {
    "en": "Show us this file: book a free 30-minute call",
    "fr": "Montrez-nous ce fichier : réservez un appel gratuit de 30 minutes",
    "id": "Tunjukkan file ini kepada kami: pesan panggilan gratis 30 menit",
}

T = {
    "stock-template.xlsx": {
        "sheets": ["Items", "Movements", "Ten questions"],
        "items_title": "Stock: items",
        "items_help": "Fill in the white columns. The grey ones are calculated from Movements: never type over them. The first rows are examples.",
        "items": ["Code", "Item", "Unit", "Opening stock", "Reorder level", "In", "Out", "Corrections", "In stock", "To do"],
        "status": ["OK", "Reorder", "Check the count"],
        "moves_title": "Stock: movements",
        "moves_help": "One line for each delivery, sale, loss or correction. A correction can be negative (-2). Quantities are positive for the rest.",
        "moves": ["Date", "Item code", "Movement", "Quantity", "Note"],
        "types": ["Delivery", "Sale", "Loss", "Correction"],
        "q_title": "Is this file still enough?",
        "q_help": "Answer yes or no in column C.",
        "q_head": ["No.", "Question", "Answer"],
        "yesno": ["Yes", "No"],
        "count": "Number of yes answers",
        "verdict": ["Answer the ten questions.", "Keep this file: it does the job.", "Try a ready-made stock app: this file is becoming too small.", "The file is too small. Compare a stock app with a system of your own: prionation.io/en/systems/custom-inventory-system"],
        "questions": [
            "Do two or more people need to update the stock on the same day?",
            "Has someone overwritten or deleted a line by mistake this month?",
            "Do you keep stock in more than one place?",
            "Does one sale use up several items (recipe, kit, bundle)?",
            "Do you type the same sale here and in another tool?",
            "Have you sold something you did not have this month?",
            "Do you promise stock for a later date (job, rental, order)?",
            "Do you need to follow batches or expiry dates?",
            "Does it take more than an hour a week to keep this file right?",
            "Would the business be stuck if the person who keeps this file were away?",
        ],
        "items_rows": [("A001", "Coffee beans 1 kg", "bag", 12, 6), ("A002", "Oat milk 1 L", "carton", 24, 12), ("A003", "Paper cups 25 cl", "sleeve", 10, 5)],
        "notes": ["Supplier delivery", "", "Damaged on arrival", "Monthly count"],
    },
    "modele-gestion-stock.xlsx": {
        "sheets": ["Articles", "Mouvements", "Dix questions"],
        "items_title": "Stock : articles",
        "items_help": "Remplissez les colonnes blanches. Les grises se calculent à partir de Mouvements : n'écrivez jamais dedans. Les premières lignes sont des exemples.",
        "items": ["Code", "Article", "Unité", "Stock de départ", "Seuil de commande", "Entrées", "Sorties", "Corrections", "En stock", "À faire"],
        "status": ["OK", "À commander", "Compte à vérifier"],
        "moves_title": "Stock : mouvements",
        "moves_help": "Une ligne par livraison, vente, perte ou correction. Une correction peut être négative (-2). Les autres quantités sont positives.",
        "moves": ["Date", "Code article", "Mouvement", "Quantité", "Note"],
        "types": ["Livraison", "Vente", "Perte", "Correction"],
        "q_title": "Ce fichier suffit-il encore ?",
        "q_help": "Répondez par oui ou non dans la colonne C.",
        "q_head": ["N°", "Question", "Réponse"],
        "yesno": ["Oui", "Non"],
        "count": "Nombre de oui",
        "verdict": ["Répondez aux dix questions.", "Gardez ce fichier : il fait le travail.", "Essayez un logiciel de stock standard : ce fichier devient trop petit.", "Le fichier est trop petit. Comparez un logiciel standard et votre propre système : prionation.io/fr/systems/custom-inventory-system"],
        "questions": [
            "Deux personnes ou plus doivent-elles mettre le stock à jour le même jour ?",
            "Quelqu'un a-t-il écrasé ou effacé une ligne par erreur ce mois-ci ?",
            "Avez-vous du stock à plusieurs endroits ?",
            "Une vente consomme-t-elle plusieurs articles (recette, kit, lot) ?",
            "Saisissez-vous la même vente ici et dans un autre outil ?",
            "Avez-vous vendu ce mois-ci un article que vous n'aviez pas ?",
            "Promettez-vous du stock pour une date future (chantier, location, commande) ?",
            "Devez-vous suivre des lots ou des dates de péremption ?",
            "Faut-il plus d'une heure par semaine pour garder ce fichier juste ?",
            "L'entreprise serait-elle bloquée si la personne qui tient ce fichier était absente ?",
        ],
        "items_rows": [("A001", "Café en grains 1 kg", "sac", 12, 6), ("A002", "Lait d'avoine 1 L", "brique", 24, 12), ("A003", "Gobelets 25 cl", "manchon", 10, 5)],
        "notes": ["Livraison fournisseur", "", "Abîmé à la livraison", "Inventaire du mois"],
    },
    "template-stok-barang.xlsx": {
        "sheets": ["Barang", "Mutasi", "Sepuluh pertanyaan"],
        "items_title": "Stok: daftar barang",
        "items_help": "Isi kolom putih. Kolom abu-abu dihitung dari Mutasi: jangan pernah mengetik di sana. Baris pertama adalah contoh.",
        "items": ["Kode", "Barang", "Satuan", "Stok awal", "Batas pesan ulang", "Masuk", "Keluar", "Koreksi", "Stok sekarang", "Tindakan"],
        "status": ["OK", "Pesan ulang", "Periksa hitungan"],
        "moves_title": "Stok: mutasi",
        "moves_help": "Satu baris untuk setiap barang masuk, barang keluar, kehilangan, atau koreksi. Koreksi boleh minus (-2). Jumlah lainnya selalu positif.",
        "moves": ["Tanggal", "Kode barang", "Mutasi", "Jumlah", "Catatan"],
        "types": ["Barang masuk", "Barang keluar", "Kehilangan", "Koreksi"],
        "q_title": "Apakah file ini masih cukup?",
        "q_help": "Jawab ya atau tidak di kolom C.",
        "q_head": ["No.", "Pertanyaan", "Jawaban"],
        "yesno": ["Ya", "Tidak"],
        "count": "Jumlah jawaban ya",
        "verdict": ["Jawab kesepuluh pertanyaan.", "Tetap pakai file ini: masih cukup.", "Coba aplikasi stok siap pakai: file ini mulai terlalu kecil.", "File ini terlalu kecil. Bandingkan aplikasi stok dengan sistem Anda sendiri: prionation.io/id/systems/custom-inventory-system"],
        "questions": [
            "Apakah dua orang atau lebih perlu memperbarui stok pada hari yang sama?",
            "Apakah ada yang menimpa atau menghapus baris secara tidak sengaja bulan ini?",
            "Apakah stok Anda ada di lebih dari satu tempat?",
            "Apakah satu penjualan memakai beberapa barang (resep, paket, bundel)?",
            "Apakah Anda mengetik penjualan yang sama di sini dan di tool lain?",
            "Apakah bulan ini Anda menjual barang yang ternyata tidak ada?",
            "Apakah Anda menjanjikan stok untuk tanggal nanti (proyek, sewa, pesanan)?",
            "Apakah Anda perlu melacak batch atau tanggal kedaluwarsa?",
            "Apakah butuh lebih dari satu jam per minggu agar file ini tetap benar?",
            "Apakah bisnis akan terhambat jika orang yang mengurus file ini tidak masuk?",
        ],
        "items_rows": [("A001", "Biji kopi 1 kg", "bungkus", 12, 6), ("A002", "Susu oat 1 L", "kotak", 24, 12), ("A003", "Gelas kertas 25 cl", "pak", 10, 5)],
        "notes": ["Kiriman pemasok", "", "Rusak saat diterima", "Hitung stok bulanan"],
    },
}

# (day in January 2027, item index, movement type index, quantity, note index)
MOVES = [(4, 0, 0, 10, 0), (5, 0, 1, 7, 1), (5, 1, 1, 15, 1), (6, 2, 2, 1, 2), (7, 2, 1, 5, 1), (8, 0, 3, -1, 3)]

# cell styles, in the order of <cellXfs>
PLAIN, TITLE, HELP, HEAD, INPUT, NUM, CALC, DATE, BIG = range(9)

STYLES = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<numFmts count="1"><numFmt numFmtId="164" formatCode="yyyy\\-mm\\-dd"/></numFmts>
<fonts count="5"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="16"/><name val="Calibri"/></font><font><sz val="10"/><color rgb="FF666666"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="12"/><name val="Calibri"/></font></fonts>
<fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF3C45A5"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF0F0F3"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="2"><border/><border><left style="thin"><color rgb="FFD9D9DE"/></left><right style="thin"><color rgb="FFD9D9DE"/></right><top style="thin"><color rgb="FFD9D9DE"/></top><bottom style="thin"><color rgb="FFD9D9DE"/></bottom><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="9">
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="0" fontId="3" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/>
<xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1"/>
<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>
<xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1"/>
</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
<dxfs count="2"><dxf><font><b/><color rgb="FF8A4B00"/></font><fill><patternFill patternType="solid"><bgColor rgb="FFFFE8C2"/></patternFill></fill></dxf><dxf><font><b/><color rgb="FFA11212"/></font><fill><patternFill patternType="solid"><bgColor rgb="FFFBD5D5"/></patternFill></fill></dxf></dxfs>
</styleSheet>"""


def cell(ref, value=None, style=PLAIN, formula=None):
    if formula is not None:
        f = f"<f>{escape(formula)}</f>"
        if isinstance(value, str):
            return f'<c r="{ref}" s="{style}" t="str">{f}<v>{escape(value)}</v></c>'
        return f'<c r="{ref}" s="{style}">{f}<v>{value}</v></c>'
    if value is None or value == "":
        return f'<c r="{ref}" s="{style}"/>'
    if isinstance(value, str):
        return f'<c r="{ref}" s="{style}" t="inlineStr"><is><t xml:space="preserve">{escape(value)}</t></is></c>'
    return f'<c r="{ref}" s="{style}"><v>{value}</v></c>'


def row(n, cells, height=None):
    h = f' ht="{height}" customHeight="1"' if height else ""
    return f'<row r="{n}"{h}>{"".join(cells)}</row>'


def sheet(rows, widths, last_col, last_row, extra="", active=False):
    cols = "".join(f'<col min="{i}" max="{i}" width="{w}" customWidth="1"/>' for i, w in enumerate(widths, 1))
    sel = ' tabSelected="1"' if active else ""
    return (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>'
        f'<dimension ref="A1:{last_col}{last_row}"/>'
        f'<sheetViews><sheetView{sel} showGridLines="0" workbookViewId="0"><pane ySplit="{FIRST - 1}" topLeftCell="A{FIRST}" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A{FIRST}" sqref="A{FIRST}"/></sheetView></sheetViews>'
        f'<sheetFormatPr defaultRowHeight="15"/><cols>{cols}</cols><sheetData>{"".join(rows)}</sheetData>{extra}'
        '<pageMargins left="0.5" right="0.5" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToHeight="0"/>'
        "</worksheet>"
    )


def head(title, help_text, labels):
    return [
        row(1, [cell("A1", title, TITLE)], 24),
        row(2, [cell("A2", help_text, HELP)]),
        row(FIRST - 1, [cell(f"{chr(65 + i)}{FIRST - 1}", h, HEAD) for i, h in enumerate(labels)], 32),
    ]


def q(s):
    return s.replace('"', '""')


def build(name, t):
    s_items, s_moves, _ = t["sheets"]
    m_last = FIRST + MOVE_ROWS - 1
    i_last = FIRST + ITEM_ROWS - 1
    ref = f"'{s_moves}'"
    qty, code, kind = (f"{ref}!${c}${FIRST}:${c}${m_last}" for c in "DBC")
    delivery, sale, loss, corr = t["types"]
    ok, reorder, check = t["status"]

    moves = [(datetime.date(2027, 1, d), t["items_rows"][i][0], t["types"][k], n, t["notes"][x]) for d, i, k, n, x in MOVES]

    # Items
    rows = head(t["items_title"], t["items_help"], t["items"])
    for n in range(ITEM_ROWS):
        r = FIRST + n
        data = t["items_rows"][n] if n < len(t["items_rows"]) else None
        cells = [cell(f"{c}{r}", data[i] if data else None, NUM) for i, c in enumerate("ABCDE")]
        total = lambda *kinds: sum(m[3] for m in moves if data and m[1] == data[0] and m[2] in kinds)
        v_in, v_out, v_cor = total(delivery), total(sale, loss), total(corr)
        v_stock = data[3] + v_in - v_out + v_cor if data else ""
        v_status = "" if not data else check if v_stock < 0 else reorder if v_stock <= data[4] else ok

        def f(expr, value):
            return dict(formula=f'IF($A{r}="","",{expr})', value=value if data else "")

        sumif = lambda k: f'SUMIFS({qty},{code},$A{r},{kind},"{q(k)}")'
        cells += [
            cell(f"F{r}", style=CALC, **f(sumif(delivery), v_in)),
            cell(f"G{r}", style=CALC, **f(f"{sumif(sale)}+{sumif(loss)}", v_out)),
            cell(f"H{r}", style=CALC, **f(sumif(corr), v_cor)),
            cell(f"I{r}", style=CALC, **f(f"D{r}+F{r}-G{r}+H{r}", v_stock)),
            cell(f"J{r}", style=CALC, **f(f'IF(I{r}<0,"{q(check)}",IF(I{r}<=E{r},"{q(reorder)}","{q(ok)}"))', v_status)),
        ]
        rows.append(row(r, cells))
    cf = (
        f'<conditionalFormatting sqref="I{FIRST}:J{i_last}">'
        f'<cfRule type="expression" dxfId="1" priority="1" stopIfTrue="1"><formula>$J{FIRST}="{escape(q(check))}"</formula></cfRule>'
        f'<cfRule type="expression" dxfId="0" priority="2"><formula>$J{FIRST}="{escape(q(reorder))}"</formula></cfRule></conditionalFormatting>'
    )
    sheet1 = sheet(rows, [11, 30, 12, 14, 16, 11, 11, 13, 13, 20], "J", i_last, cf, active=True)

    # Movements
    rows = head(t["moves_title"], t["moves_help"], t["moves"])
    epoch = datetime.date(1899, 12, 30)
    for n in range(MOVE_ROWS):
        r = FIRST + n
        m = moves[n] if n < len(moves) else (None,) * 5
        vals = [(m[0] - epoch).days if m[0] else None, *m[1:]]
        rows.append(row(r, [cell(f"{c}{r}", vals[i], DATE if i == 0 else NUM) for i, c in enumerate("ABCDE")]))
    types = escape(q(",".join(t["types"])))
    dv = (
        '<dataValidations count="2">'
        f'<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="B{FIRST}:B{m_last}"><formula1>\'{s_items}\'!$A${FIRST}:$A${i_last}</formula1></dataValidation>'
        f'<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="C{FIRST}:C{m_last}"><formula1>"{types}"</formula1></dataValidation></dataValidations>'
    )
    sheet2 = sheet(rows, [13, 15, 18, 12, 40], "E", m_last, dv)

    # Ten questions
    rows = head(t["q_title"], t["q_help"], t["q_head"])
    last = FIRST + len(t["questions"]) - 1
    for n, text in enumerate(t["questions"]):
        r = FIRST + n
        rows.append(row(r, [cell(f"A{r}", n + 1, NUM), cell(f"B{r}", text, INPUT), cell(f"C{r}", None, NUM)], 20))
    yes, no = t["yesno"]
    rng = f"C{FIRST}:C{last}"
    r = last + 2
    v = [q(x) for x in t["verdict"]]
    rows.append(row(r, [cell(f"B{r}", t["count"], BIG), cell(f"C{r}", 0, BIG, formula=f'COUNTIF({rng},"{q(yes)}")')]))
    rows.append(row(r + 1, [cell(f"B{r + 1}", t["verdict"][0], BIG, formula=f'IF(COUNTA({rng})<10,"{v[0]}",IF(C{r}<=2,"{v[1]}",IF(C{r}<=4,"{v[2]}","{v[3]}")))')]))
    lang = LANG[name]
    call = CALL[lang]
    rows.append(row(r + 3, [cell(f"B{r + 3}", call, BIG, formula=f'HYPERLINK("https://www.prionation.io/{lang}/book#tab=call&from=templates/stock-inventory-template","{call}")')]))
    dv = f'<dataValidations count="1"><dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="{rng}"><formula1>"{yes},{no}"</formula1></dataValidation></dataValidations>'
    sheet3 = sheet(rows, [6, 84, 12], "C", r + 3, dv)

    ns = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
    rel = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
    ct = "application/vnd.openxmlformats-officedocument.spreadsheetml"
    xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
    files = {
        "[Content_Types].xml": xml
        + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
        + f'<Override PartName="/xl/workbook.xml" ContentType="{ct}.sheet.main+xml"/>'
        + "".join(f'<Override PartName="/xl/worksheets/sheet{i}.xml" ContentType="{ct}.worksheet+xml"/>' for i in (1, 2, 3))
        + f'<Override PartName="/xl/styles.xml" ContentType="{ct}.styles+xml"/></Types>',
        "_rels/.rels": xml + f'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="{rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>',
        "xl/workbook.xml": xml
        + f"<workbook {ns}><sheets>"
        + "".join(f'<sheet name="{escape(n)}" sheetId="{i}" r:id="rId{i}"/>' for i, n in enumerate(t["sheets"], 1))
        + '</sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>',
        "xl/_rels/workbook.xml.rels": xml
        + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        + "".join(f'<Relationship Id="rId{i}" Type="{rel}/worksheet" Target="worksheets/sheet{i}.xml"/>' for i in (1, 2, 3))
        + f'<Relationship Id="rId4" Type="{rel}/styles" Target="styles.xml"/></Relationships>',
        "xl/styles.xml": STYLES,
        "xl/worksheets/sheet1.xml": sheet1,
        "xl/worksheets/sheet2.xml": sheet2,
        "xl/worksheets/sheet3.xml": sheet3,
    }
    path = os.path.join(OUT, name)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for fname, content in files.items():
            info = zipfile.ZipInfo(fname, (2026, 12, 30, 0, 0, 0))  # same bytes on every run
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, content)
    print(name, os.path.getsize(path), "bytes")


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for file_name, text in T.items():
        assert not re.search(r"[\[\]:*?/\\']", "".join(text["sheets"])), "invalid sheet name"
        # Excel refuses a text constant above 255 characters inside a formula.
        assert all(len(v) <= 255 for v in text["verdict"])
        build(file_name, text)
