// A minimal Word (.docx) writer for the brief builder: headings, paragraphs and
// one muted style, built in the visitor's browser so the text never leaves it.
// A .docx is a ZIP of XML files; the entries are stored without compression,
// which every reader accepts and which needs no library.

export type DocxBlock = { style: "Title" | "Heading1" | "Normal" | "Note"; text: string };

const enc = new TextEncoder();

function crc32(data: Uint8Array): number {
  let crc = ~0;
  for (let i = 0; i < data.length; i++) {
    crc ^= data[i];
    for (let k = 0; k < 8; k++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return ~crc >>> 0;
}

export function zipStore(files: { name: string; text: string }[]): Uint8Array<ArrayBuffer> {
  const parts: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  const DOS_DATE = ((2026 - 1980) << 9) | (12 << 5) | 30;
  for (const f of files) {
    const name = enc.encode(f.name);
    const data = enc.encode(f.text);
    const crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true); // UTF-8 names
    local.setUint16(12, DOS_DATE, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, name.length, true);
    parts.push(new Uint8Array(local.buffer), name, data);

    const dir = new DataView(new ArrayBuffer(46));
    dir.setUint32(0, 0x02014b50, true);
    dir.setUint16(4, 20, true);
    dir.setUint16(6, 20, true);
    dir.setUint16(8, 0x0800, true);
    dir.setUint16(14, DOS_DATE, true);
    dir.setUint32(16, crc, true);
    dir.setUint32(20, data.length, true);
    dir.setUint32(24, data.length, true);
    dir.setUint16(28, name.length, true);
    dir.setUint32(42, offset, true);
    central.push(new Uint8Array(dir.buffer), name);
    offset += 30 + name.length + data.length;
  }
  const centralSize = central.reduce((n, p) => n + p.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  const all = [...parts, ...central, new Uint8Array(end.buffer)];
  const out = new Uint8Array(all.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of all) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

// Characters XML 1.0 forbids would make Word refuse the file.
const clean = (s: string) => s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, "").replace(/[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g, "");
const esc = (s: string) => clean(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
const HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';

function style(id: string, name: string, size: number, opts: { bold?: boolean; color?: string; before?: number; after?: number; base?: boolean; outline?: number }) {
  return (
    `<w:style w:type="paragraph"${opts.base ? ' w:default="1"' : ""} w:styleId="${id}"><w:name w:val="${name}"/>` +
    (opts.base ? "" : '<w:basedOn w:val="Normal"/><w:next w:val="Normal"/>') +
    "<w:qFormat/>" +
    `<w:pPr><w:spacing w:before="${opts.before ?? 0}" w:after="${opts.after ?? 120}" w:line="276" w:lineRule="auto"/>${opts.outline !== undefined ? `<w:outlineLvl w:val="${opts.outline}"/>` : ""}</w:pPr>` +
    `<w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>${opts.bold ? "<w:b/>" : ""}${opts.color ? `<w:color w:val="${opts.color}"/>` : ""}<w:sz w:val="${size}"/></w:rPr></w:style>`
  );
}

export function buildDocx(blocks: DocxBlock[]): Uint8Array<ArrayBuffer> {
  const body = blocks
    .map((b) => {
      const runs = b.text
        .split(/\r\n|\r|\n/)
        .map((line, i) => `<w:r>${i ? "<w:br/>" : ""}<w:t xml:space="preserve">${esc(line)}</w:t></w:r>`)
        .join("");
      return `<w:p><w:pPr><w:pStyle w:val="${b.style}"/></w:pPr>${runs}</w:p>`;
    })
    .join("");
  return zipStore([
    {
      name: "[Content_Types].xml",
      text:
        HEAD +
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>',
    },
    {
      name: "_rels/.rels",
      text:
        HEAD +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
    },
    {
      name: "word/_rels/document.xml.rels",
      text:
        HEAD +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
    },
    {
      name: "word/styles.xml",
      text:
        HEAD +
        `<w:styles ${W}>` +
        style("Normal", "Normal", 22, { base: true }) +
        style("Title", "Title", 40, { bold: true, after: 80 }) +
        style("Heading1", "heading 1", 28, { bold: true, before: 280, after: 80, outline: 0 }) +
        style("Note", "Note", 18, { color: "666666" }) +
        "</w:styles>",
    },
    {
      name: "word/document.xml",
      text:
        HEAD +
        `<w:document ${W}><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`,
    },
  ]);
}
