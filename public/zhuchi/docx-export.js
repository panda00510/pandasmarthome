(() => {
  'use strict';

  /**
   * 3.5班新年汇演主持词 · 纯前端零依赖 A4 省纸紧凑版 Word (.docx) 导出器
   * - 按当前选择导出：合体版 / 冯墨箖版 / 王悦诚版
   * - 紧凑 A4 竖版排版，全文约 3–4 页，直接用 Word / WPS / Pages 打开打印
   * - 不含任何网址、时间戳或网页按钮信息
   */

  const FONT = 'Microsoft YaHei';

  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  const encoder = new TextEncoder();

  function buildZip(files) {
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    files.forEach(({ name, data }) => {
      const nameBytes = encoder.encode(name);
      const bytes = typeof data === 'string' ? encoder.encode(data) : data;
      const crc = crc32(bytes);
      const size = bytes.length;

      const lfh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lfh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5c96, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lfh.set(nameBytes, 30);
      localParts.push(lfh, bytes);

      const cdh = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cdh.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5c96, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      cdh.set(nameBytes, 46);
      centralParts.push(cdh);
      offset += lfh.length + bytes.length;
    });

    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    });
  }

  function xmlEsc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function stripEmoji(s) {
    return String(s).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '').trim();
  }

  function wRun(text, opts = {}) {
    const sz = Math.round((opts.pt ?? 10.5) * 2); // OOXML half-points
    const color = opts.color ?? '2B1811';
    const b = opts.bold ? '<w:b/><w:bCs/>' : '';
    const it = opts.italic ? '<w:i/><w:iCs/>' : '';
    const shd = opts.bg ? `<w:shd w:val="clear" w:color="auto" w:fill="${opts.bg}"/>` : '';
    return `<w:r><w:rPr><w:rFonts w:ascii="${FONT}" w:hAnsi="${FONT}" w:eastAsia="${FONT}" w:cs="${FONT}"/>${b}${it}<w:color w:val="${color}"/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/>${shd}</w:rPr><w:t xml:space="preserve">${xmlEsc(text)}</w:t></w:r>`;
  }

  function wPara(runsXml, opts = {}) {
    const jc = opts.align ? `<w:jc w:val="${opts.align}"/>` : '';
    const spaceBefore = opts.before ?? 0;
    const spaceAfter = opts.after ?? 60;
    const line = opts.line ?? 276; // ~1.15-1.2x compact
    const indent = opts.left ? `<w:ind w:left="${opts.left}"/>` : '';
    const keepNext = opts.keepNext ? '<w:keepNext/>' : '';
    const shd = opts.bg ? `<w:shd w:val="clear" w:color="auto" w:fill="${opts.bg}"/>` : '';
    const bdrParts = [];
    if (opts.leftBorder) bdrParts.push(`<w:left w:val="single" w:sz="24" w:space="6" w:color="${opts.leftBorder}"/>`);
    if (opts.bottomBorder) bdrParts.push(`<w:bottom w:val="single" w:sz="8" w:space="4" w:color="${opts.bottomBorder}"/>`);
    const pBdr = bdrParts.length ? `<w:pBdr>${bdrParts.join('')}</w:pBdr>` : '';
    return `<w:p><w:pPr>${keepNext}${pBdr}${shd}${indent}<w:spacing w:before="${spaceBefore}" w:after="${spaceAfter}" w:line="${line}" w:lineRule="auto"/>${jc}</w:pPr>${runsXml}</w:p>`;
  }

  const SPEAKER_META = {
    feng: { name: '冯墨箖', color: 'C62828' },
    wang: { name: '王悦诚', color: '1565C0' },
    both: { name: '合', color: '6A1B9A' }
  };

  async function exportScriptDocx({ mode, scriptData }) {
    const modeLabel = mode === 'feng' ? '冯墨箖版' : mode === 'wang' ? '王悦诚版' : '合体版';
    const body = [];

    // 顶部简洁标题（省纸不占整页）
    body.push(
      wPara(wRun('3.5 班“辞旧迎新 展望未来”新年汇演主持词', { pt: 17, bold: true, color: 'A6261E' }), {
        align: 'center',
        before: 0,
        after: 50,
        line: 300
      })
    );

    body.push(
      wPara(
        [
          wRun('时间：2026年12月28日   |   ', { pt: 9.5, color: '5C4A40' }),
          wRun(`版本：${modeLabel}`, { pt: 9.5, bold: true, color: 'A6261E' }),
          wRun('   |   共 24 个节目（省纸打印版）', { pt: 9.5, color: '5C4A40' })
        ].join(''),
        { align: 'center', before: 0, after: 100, bottomBorder: 'E5B98A', line: 240 }
      )
    );

    // 书法机动提示一行带过
    body.push(
      wPara(
        [
          wRun('提示：', { pt: 9, bold: true, color: '92400E' }),
          wRun('节目 3 报幕后秦玥卿、秦玥乔在旁现场书写；写得快就在第一篇章结束时展示，写得慢就在第四篇章《新年好》前展示。', { pt: 9, color: '78350F' })
        ].join(''),
        { before: 20, after: 90, bg: 'FFF8E6', leftBorder: 'F59E0B', line: 240 }
      )
    );

    scriptData.forEach((sec) => {
      const cleanTitle = sec.title;
      const headRuns = [
        wRun(cleanTitle, { pt: 11.5, bold: true, color: '9A221A' }),
        wRun(`   ${sec.subtitle}`, { pt: 9, color: '7C5A46' })
      ].join('');
      body.push(
        wPara(headRuns, {
          before: 130,
          after: 60,
          bg: 'FFF2E4',
          leftBorder: 'D9483B',
          keepNext: true,
          line: 260
        })
      );

      sec.lines.forEach((line, idx) => {
        if (mode !== 'both' && line.speaker !== mode && line.speaker !== 'both') return;
        const meta = SPEAKER_META[line.speaker] || SPEAKER_META.both;

        // 个人版：紧贴上一句灰字提示，不额外空行省纸
        if (mode !== 'both') {
          const prev = idx > 0 ? sec.lines[idx - 1] : null;
          if (prev && prev.speaker !== mode && prev.speaker !== 'both') {
            const pMeta = SPEAKER_META[prev.speaker] || SPEAKER_META.both;
            body.push(
              wPara(
                [
                  wRun(`听${pMeta.name}：`, { pt: 8.5, bold: true, color: '7C6F66' }),
                  wRun(`“${prev.text}”`, { pt: 8.5, color: '857970' })
                ].join(''),
                { before: 35, after: 10, left: 260, line: 220, keepNext: true }
              )
            );
          }
        }

        const isFlex = line.tag && (line.tag.includes('机动') || line.tag.includes('备用'));
        const tagClean = line.tag ? stripEmoji(line.tag) : '';
        const runs = [];
        runs.push(wRun(`${meta.name}：`, { pt: 10.5, bold: true, color: meta.color }));
        if (tagClean) runs.push(wRun(`[${tagClean}] `, { pt: 9, bold: true, color: isFlex ? '92400E' : meta.color, bg: isFlex ? 'FEF3C7' : undefined }));
        if (line.tone) runs.push(wRun(`（${line.tone}）`, { pt: 9, italic: true, color: '6B5D54' }));
        runs.push(wRun(line.text, { pt: 10.5, bold: line.speaker === 'both', color: line.speaker === 'both' ? '6A1B9A' : '221814' }));
        if (line.toneAfter) runs.push(wRun(`（${line.toneAfter}）`, { pt: 9, italic: true, color: '6B5D54' }));

        body.push(
          wPara(runs.join(''), {
            before: 18,
            after: mode === 'both' ? 48 : 55,
            bg: isFlex ? 'FFFBEB' : undefined,
            leftBorder: isFlex ? 'F59E0B' : undefined,
            line: 270
          })
        );
      });
    });

    const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${body.join('\n')}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="680" w:right="760" w:bottom="680" w:left="760" w:header="360" w:footer="360" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>`;

    const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`;

    const wordRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

    const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="${FONT}" w:hAnsi="${FONT}" w:eastAsia="${FONT}" w:cs="${FONT}"/>
        <w:sz w:val="21"/><w:szCs w:val="21"/>
        <w:lang w:val="en-US" w:eastAsia="zh-CN"/>
      </w:rPr>
    </w:rPrDefault>
  </w:docDefaults>
</w:styles>`;

    const coreXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <dc:title>3.5班“辞旧迎新 展望未来”新年汇演主持词（${modeLabel}）</dc:title>
</cp:coreProperties>`;

    const appXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">
  <Application>Microsoft Office Word</Application>
</Properties>`;

    const blob = buildZip([
      { name: '[Content_Types].xml', data: contentTypes },
      { name: '_rels/.rels', data: rootRels },
      { name: 'docProps/core.xml', data: coreXml },
      { name: 'docProps/app.xml', data: appXml },
      { name: 'word/document.xml', data: documentXml },
      { name: 'word/styles.xml', data: stylesXml },
      { name: 'word/_rels/document.xml.rels', data: wordRels }
    ]);

    const filename = `3.5班新年汇演主持词-${modeLabel}.docx`;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    return { filename, size: blob.size };
  }

  window.exportScriptDocx = exportScriptDocx;
})();
