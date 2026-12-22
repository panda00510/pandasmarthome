(() => {
  'use strict';

  /**
   * 3.5班新年汇演主持词 · 纯前端零依赖 16:9 原生可编辑 PPTX 导出器
   * - 按当前选择视角导出：合体版 / 冯墨箖版 / 王悦诚版
   * - 背景与装饰用 Canvas 绘制为高清 JPEG，文字全部为 PowerPoint 可编辑文本框
   * - 不含任何网址、时间戳或网页按钮信息
   */

  const W = 1200;
  const H = 675;
  const EMU = 10160;
  const BG_SCALE = 1.25;
  const FONT = 'Microsoft YaHei';

  const THEMES = {
    'theme-opening': {
      grad: ['#FFE2AD', '#FFF9EC', '#FFD2D2'],
      glow1: [0.18, 0.2, '#FFF2B2'],
      glow2: [0.86, 0.78, '#FFD1DC'],
      dot: 'rgba(255, 138, 101, 0.16)',
      frame: 'F8B353',
      bar: ['#EF4444', '#FF7A59', '#F59E0B'],
      accent: 'C62828'
    },
    'theme-ch1': {
      grad: ['#FFD4D1', '#FFF7F4', '#FFE1AD'],
      glow1: [0.14, 0.24, '#FFCDC9'],
      glow2: [0.88, 0.72, '#FFE6A7'],
      dot: 'rgba(229, 57, 53, 0.14)',
      frame: 'F6938E',
      bar: ['#E53935', '#FF5C8A', '#FF9248'],
      accent: 'CF2A2F'
    },
    'theme-ch2': {
      grad: ['#FFECB3', '#FFFDF2', '#FFD1E8'],
      glow1: [0.18, 0.18, '#FFF1A8'],
      glow2: [0.84, 0.78, '#FBCFE8'],
      dot: 'rgba(245, 158, 11, 0.15)',
      frame: 'F8B44E',
      bar: ['#F59E0B', '#FB7185', '#EC4899'],
      accent: 'C92A76'
    },
    'theme-ch3': {
      grad: ['#C1F5E0', '#F3FFFA', '#C8E7FF'],
      glow1: [0.15, 0.22, '#BBF7D0'],
      glow2: [0.86, 0.78, '#BAE6FD'],
      dot: 'rgba(16, 185, 129, 0.15)',
      frame: '4EC59E',
      bar: ['#10B981', '#06B6D4', '#2563EB'],
      accent: '097C62'
    },
    'theme-ch4': {
      grad: ['#DFD0FF', '#F7F3FF', '#C7E0FF'],
      glow1: [0.18, 0.2, '#DDD6FE'],
      glow2: [0.84, 0.78, '#BFDBFE'],
      dot: 'rgba(124, 58, 237, 0.14)',
      frame: '9E7BF2',
      bar: ['#7C3AED', '#6366F1', '#2563EB'],
      accent: '6422D3'
    },
    'theme-ending': {
      grad: ['#FFD1D1', '#FFF3C4', '#E1CFFF'],
      glow1: [0.2, 0.2, '#FFD6D6'],
      glow2: [0.8, 0.24, '#FFF1A8'],
      dot: 'rgba(245, 158, 11, 0.16)',
      frame: 'F6B34D',
      bar: ['#EF4444', '#F59E0B', '#7C3AED'],
      accent: 'C62828'
    }
  };

  /* ---------- CRC32 & STORE ZIP ---------- */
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
      type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
    });
  }

  /* ---------- Canvas 背景 ---------- */
  function dataUrlToBytes(url) {
    const bin = atob(url.split(',')[1]);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawStar(ctx, cx, cy, outerR, innerR, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    ctx.lineTo(cx + innerR, cy - innerR);
    ctx.lineTo(cx + outerR, cy);
    ctx.lineTo(cx + innerR, cy + innerR);
    ctx.lineTo(cx, cy + outerR);
    ctx.lineTo(cx - innerR, cy + innerR);
    ctx.lineTo(cx - outerR, cy);
    ctx.lineTo(cx - innerR, cy - innerR);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawLantern(ctx, cx, topY) {
    ctx.save();
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(cx, topY);
    ctx.lineTo(cx, topY + 18);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 183, 77, 0.24)';
    ctx.beginPath();
    ctx.ellipse(cx, topY + 46, 36, 31, 0, 0, Math.PI * 2);
    ctx.fill();

    const lg = ctx.createRadialGradient(cx - 5, topY + 40, 4, cx, topY + 46, 32);
    lg.addColorStop(0, '#FF8A65');
    lg.addColorStop(0.55, '#E53935');
    lg.addColorStop(1, '#B71C1C');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.ellipse(cx, topY + 46, 26, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F59E0B';
    roundRectPath(ctx, cx - 14, topY + 16, 28, 6, 3);
    ctx.fill();
    roundRectPath(ctx, cx - 14, topY + 69, 28, 6, 3);
    ctx.fill();

    ctx.strokeStyle = '#E53935';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, topY + 75);
    ctx.lineTo(cx, topY + 104);
    ctx.stroke();
    ctx.restore();
  }

  function drawBunting(ctx) {
    ctx.save();
    ctx.strokeStyle = '#E0A96D';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.quadraticCurveTo(600, 32, 1200, 8);
    ctx.stroke();
    const flags = [
      [[48, 10], [94, 14], [68, 46], '#FF5E62'],
      [[154, 15], [202, 18], [174, 50], '#FFD166'],
      [[274, 20], [322, 23], [294, 53], '#2EC4B6'],
      [[396, 24], [444, 25], [416, 54], '#FF9F1C'],
      [[520, 26], [568, 26], [542, 54], '#8B5CF6'],
      [[642, 25], [690, 24], [668, 54], '#EC4899'],
      [[766, 23], [814, 20], [792, 53], '#2EC4B6'],
      [[888, 19], [936, 16], [914, 50], '#FFD166'],
      [[1008, 15], [1054, 11], [1034, 47], '#FF5E62'],
      [[1116, 10], [1160, 7], [1140, 42], '#FF9F1C']
    ];
    flags.forEach(([a, b, c, color]) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.lineTo(c[0], c[1]);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();
  }

  function renderBgJpeg(themeKey, isCover) {
    const t = THEMES[themeKey] || THEMES['theme-opening'];
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(W * BG_SCALE);
    canvas.height = Math.round(H * BG_SCALE);
    const ctx = canvas.getContext('2d');
    ctx.scale(BG_SCALE, BG_SCALE);

    const base = ctx.createLinearGradient(0, 0, W, H);
    base.addColorStop(0, t.grad[0]);
    base.addColorStop(0.5, t.grad[1]);
    base.addColorStop(1, t.grad[2]);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);

    [t.glow1, t.glow2].forEach(([gx, gy, color]) => {
      const g = ctx.createRadialGradient(gx * W, gy * H, 10, gx * W, gy * H, 520);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    });

    ctx.fillStyle = t.dot;
    for (let y = 19; y < H; y += 38) {
      for (let x = 19; x < W; x += 38) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (isCover) {
      drawBunting(ctx);
      drawLantern(ctx, 64, 14);
      drawLantern(ctx, 1136, 14);
      drawStar(ctx, 128, 180, 22, 6, '#FBBF24');
      drawStar(ctx, 1072, 190, 20, 5.5, '#FBBF24');
      drawStar(ctx, 168, 502, 19, 5.2, '#FBBF24');
      drawStar(ctx, 1034, 492, 23, 6.2, '#FBBF24');
    } else {
      const bar = ctx.createLinearGradient(0, 0, W, 0);
      bar.addColorStop(0, t.bar[0]);
      bar.addColorStop(0.52, t.bar[1]);
      bar.addColorStop(1, t.bar[2]);
      ctx.fillStyle = bar;
      ctx.fillRect(0, 0, W, 74);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.fillRect(0, 74, W, 4);
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.fillRect(0, 622, W, 53);
    ctx.strokeStyle = 'rgba(217, 150, 50, 0.40)';
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.moveTo(0, 622);
    ctx.lineTo(W, 622);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, W - 10, H - 10);
    ctx.strokeStyle = '#' + t.frame;
    ctx.lineWidth = 3.5;
    ctx.strokeRect(1.75, 1.75, W - 3.5, H - 3.5);

    return dataUrlToBytes(canvas.toDataURL('image/jpeg', 0.88));
  }

  /* ---------- OOXML ---------- */
  function xmlEsc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  const emu = (v) => Math.round(v * EMU);

  function spRect(id, name, x, y, w, h, opts = {}) {
    const geom = opts.round
      ? `<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val ${opts.radius ?? 50000}"/></a:avLst></a:prstGeom>`
      : `<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>`;
    const fill = opts.grad
      ? `<a:gradFill><a:gsLst><a:gs pos="0"><a:srgbClr val="${opts.grad[0]}"/></a:gs><a:gs pos="100000"><a:srgbClr val="${opts.grad[1]}"/></a:gs></a:gsLst><a:lin ang="0" scaled="1"/></a:gradFill>`
      : opts.fill
        ? `<a:solidFill><a:srgbClr val="${opts.fill}"/></a:solidFill>`
        : '<a:noFill/>';
    const dash = opts.dash ? '<a:prstDash val="dash"/>' : '';
    const line = opts.line
      ? `<a:ln w="${Math.round((opts.lineW ?? 2) * 12700)}"><a:solidFill><a:srgbClr val="${opts.line}"/></a:solidFill>${dash}</a:ln>`
      : '<a:ln><a:noFill/></a:ln>';
    const shadow = opts.shadow
      ? `<a:effectLst><a:outerShdw blurRad="50800" dist="31750" dir="5400000" algn="ctr" rotWithShape="0"><a:srgbClr val="5C3419"><a:alpha val="12000"/></a:srgbClr></a:outerShdw></a:effectLst>`
      : '';
    return `<p:sp>
      <p:nvSpPr><p:cNvPr id="${id}" name="${xmlEsc(name)}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
      <p:spPr><a:xfrm><a:off x="${emu(x)}" y="${emu(y)}"/><a:ext cx="${emu(w)}" cy="${emu(h)}"/></a:xfrm>${geom}${fill}${line}${shadow}</p:spPr>
      <p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="zh-CN"/></a:p></p:txBody>
    </p:sp>`;
  }

  function spText(id, name, x, y, w, h, lines, opts = {}) {
    const align = opts.align || 'l';
    const anchor = opts.anchor || 'ctr';
    const padX = emu(opts.padX ?? 0);
    const padY = emu(opts.padY ?? 0);
    const paragraphs = lines
      .map((line) => {
        const runs = Array.isArray(line.runs)
          ? line.runs
          : [{ text: line.text, size: line.size, color: line.color, bold: line.bold }];
        const runXml = runs
          .map((r) => {
            const sz = Math.round((r.size ?? opts.size ?? 18) * 100);
            const col = r.color ?? opts.color ?? '2B1811';
            const b = r.bold === false ? '0' : '1';
            return `<a:r><a:rPr lang="zh-CN" sz="${sz}" b="${b}" dirty="0"><a:solidFill><a:srgbClr val="${col}"/></a:solidFill><a:latin typeface="${FONT}"/><a:ea typeface="${FONT}"/><a:cs typeface="${FONT}"/></a:rPr><a:t>${xmlEsc(r.text)}</a:t></a:r>`;
          })
          .join('');
        const lnSpc = line.linePct ? `<a:lnSpc><a:spcPct val="${line.linePct}"/></a:lnSpc>` : '';
        const spcAft = line.spcAft ? `<a:spcAft><a:spcPts val="${Math.round(line.spcAft * 100)}"/></a:spcAft>` : '';
        return `<a:p><a:pPr algn="${line.align || align}">${lnSpc}${spcAft}</a:pPr>${runXml}<a:endParaRPr lang="zh-CN"/></a:p>`;
      })
      .join('');
    return `<p:sp>
      <p:nvSpPr><p:cNvPr id="${id}" name="${xmlEsc(name)}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
      <p:spPr><a:xfrm><a:off x="${emu(x)}" y="${emu(y)}"/><a:ext cx="${emu(w)}" cy="${emu(h)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></p:spPr>
      <p:txBody><a:bodyPr wrap="square" lIns="${padX}" rIns="${padX}" tIns="${padY}" bIns="${padY}" anchor="${anchor}"/><a:lstStyle/>${paragraphs}</p:txBody>
    </p:sp>`;
  }

  function spPic(id, name, relId, x, y, w, h) {
    return `<p:pic>
      <p:nvPicPr><p:cNvPr id="${id}" name="${xmlEsc(name)}"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr>
      <p:blipFill><a:blip r:embed="${relId}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill>
      <p:spPr><a:xfrm><a:off x="${emu(x)}" y="${emu(y)}"/><a:ext cx="${emu(w)}" cy="${emu(h)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>
    </p:pic>`;
  }

  function wrapSlideXml(bodyShapes) {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      ${bodyShapes}
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
  <p:transition spd="med"><p:fade/></p:transition>
</p:sld>`;
  }

  function buildRelsXml(rels) {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rels
      .map((r) => `<Relationship Id="${r.id}" Type="${r.type}" Target="${r.target}"/>`)
      .join('')}</Relationships>`;
  }

  const SPEAKER_STYLE = {
    feng: { label: '冯墨箖', bg: 'FFF1F0', border: 'F4ABA3', text: 'D9483B', badge: 'FFE1DF' },
    wang: { label: '王悦诚', bg: 'EDF7FE', border: '96CAF0', text: '1F74B7', badge: 'DCF0FD' },
    both: { label: '合（一起说）', bg: 'F5EFFF', border: 'C6A8F9', text: '7236E8', badge: 'E9DDFD' }
  };

  function stripEmoji(s) {
    return String(s).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '').trim();
  }

  async function exportScriptPptx({ mode, scriptData, songName }) {
    const modeLabel = mode === 'feng' ? '冯墨箖版' : mode === 'wang' ? '王悦诚版' : '合体版';
    const resolveText = (raw) => String(raw).replace('{{SONG_PLACEHOLDER}}', songName);

    // 重新按最适合小学生阅读的密度分页：合体版每页 3 句，个人版每页 2 句
    const deck = [{ kind: 'cover', theme: 'theme-opening' }];
    scriptData.forEach((sec) => {
      const lines = [];
      sec.lines.forEach((line, idx) => {
        if (mode !== 'both' && line.speaker !== mode && line.speaker !== 'both') return;
        const prev = idx > 0 ? sec.lines[idx - 1] : null;
        const cue = mode !== 'both' && prev && prev.speaker !== mode && prev.speaker !== 'both' ? prev : null;
        lines.push({ ...line, cue });
      });
      const perPage = mode === 'both' ? 3 : 2;
      const pages = Math.max(1, Math.ceil(lines.length / perPage));
      for (let i = 0; i < lines.length; i += perPage) {
        deck.push({
          kind: 'content',
          theme: sec.theme || 'theme-opening',
          sectionTitle: sec.title.replace(/[【】]/g, ''),
          part: pages > 1 ? `${Math.floor(i / perPage) + 1} / ${pages}` : sec.subtitle,
          items: lines.slice(i, i + perPage)
        });
      }
    });

    const bgCache = new Map();
    const mediaFiles = [];
    function getBg(themeKey, isCover) {
      const key = `${themeKey}_${isCover ? 'c' : 's'}`;
      if (!bgCache.has(key)) {
        const fileName = `bg_${bgCache.size + 1}.jpg`;
        const bytes = renderBgJpeg(themeKey, isCover);
        bgCache.set(key, fileName);
        mediaFiles.push({ name: `ppt/media/${fileName}`, data: bytes });
      }
      return bgCache.get(key);
    }

    const total = deck.length;
    const REL_SLIDE_LAYOUT = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout';
    const REL_IMAGE = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/image';

    const slideEntries = deck.map((slide, idx) => {
      const t = THEMES[slide.theme] || THEMES['theme-opening'];
      const pageNum = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      const rels = [{ id: 'rId1', type: REL_SLIDE_LAYOUT, target: '../slideLayouts/slideLayout1.xml' }];
      const bgFile = getBg(slide.theme, slide.kind === 'cover');
      rels.push({ id: 'rId2', type: REL_IMAGE, target: `../media/${bgFile}` });
      let nextId = 2;
      const shapes = [spPic(nextId++, 'Bg', 'rId2', 0, 0, W, H)];

      const pushFooter = (txt) => {
        shapes.push(spText(nextId++, 'FooterLeft', 38, 628, 920, 38, [{ text: txt, size: 12.5, color: '70533F' }], { align: 'l', anchor: 'ctr' }));
        shapes.push(spRect(nextId++, 'PagePillBg', 1054, 634, 108, 28, { round: true, grad: [t.bar[0].slice(1), t.bar[2].slice(1)] }));
        shapes.push(spText(nextId++, 'PageNum', 1054, 634, 108, 28, [{ text: pageNum, size: 11.5, color: 'FFFFFF' }], { align: 'ctr', anchor: 'ctr' }));
      };

      if (slide.kind === 'cover') {
        shapes.push(
          spText(
            nextId++,
            'CoverTitle',
            100,
            150,
            1000,
            178,
            [
              { text: '“辞旧迎新 展望未来”', size: 46, color: '8A1B17', linePct: 124000, spcAft: 10 },
              { text: '新年汇演主持词', size: 50, color: '8A1B17', linePct: 118000 }
            ],
            { align: 'ctr', anchor: 'ctr' }
          )
        );
        shapes.push(spRect(nextId++, 'CoverDivider', 550, 348, 100, 6, { round: true, grad: ['F59E0B', 'EF4444'] }));
        shapes.push(
          spText(
            nextId++,
            'CoverSub',
            200,
            372,
            800,
            86,
            [
              { text: `三年级五班 · ${modeLabel}`, size: 25, color: '157347', linePct: 138000, spcAft: 4 },
              { text: '2026 年 12 月 28 日', size: 22, color: '157347', linePct: 135000 }
            ],
            { align: 'ctr', anchor: 'ctr' }
          )
        );
        if (mode === 'feng') {
          shapes.push(spRect(nextId++, 'HostBg', 440, 484, 320, 58, { round: true, fill: 'FFFFFF', line: 'F89C97', lineW: 3, shadow: true }));
          shapes.push(spText(nextId++, 'HostTxt', 440, 484, 320, 58, [{ text: '主持人：冯墨箖', size: 20, color: 'D9483B' }], { align: 'ctr', anchor: 'ctr' }));
        } else if (mode === 'wang') {
          shapes.push(spRect(nextId++, 'HostBg', 440, 484, 320, 58, { round: true, fill: 'FFFFFF', line: '85C1F5', lineW: 3, shadow: true }));
          shapes.push(spText(nextId++, 'HostTxt', 440, 484, 320, 58, [{ text: '主持人：王悦诚', size: 20, color: '1F74B7' }], { align: 'ctr', anchor: 'ctr' }));
        } else {
          shapes.push(spRect(nextId++, 'H1Bg', 318, 484, 266, 58, { round: true, fill: 'FFFFFF', line: 'F89C97', lineW: 3, shadow: true }));
          shapes.push(spText(nextId++, 'H1Txt', 318, 484, 266, 58, [{ text: '主持人：冯墨箖', size: 19, color: 'D9483B' }], { align: 'ctr', anchor: 'ctr' }));
          shapes.push(spRect(nextId++, 'H2Bg', 616, 484, 266, 58, { round: true, fill: 'FFFFFF', line: '85C1F5', lineW: 3, shadow: true }));
          shapes.push(spText(nextId++, 'H2Txt', 616, 484, 266, 58, [{ text: '主持人：王悦诚', size: 19, color: '1F74B7' }], { align: 'ctr', anchor: 'ctr' }));
        }
        pushFooter('小主持人排练与上台提词卡');
      } else {
        // 顶部彩带栏
        shapes.push(spText(nextId++, 'TopTitle', 42, 14, 820, 46, [{ text: slide.sectionTitle, size: 22, color: 'FFFFFF' }], { align: 'l', anchor: 'ctr' }));
        shapes.push(spRect(nextId++, 'TopTagBg', 986, 20, 174, 34, { round: true, fill: 'FFFFFF' }));
        shapes.push(spText(nextId++, 'TopTagTxt', 986, 20, 174, 34, [{ text: slide.part, size: 13, color: t.accent }], { align: 'ctr', anchor: 'ctr' }));

        const topY = 104;
        const availH = 496;
        const gap = mode === 'both' ? 18 : 22;
        const count = slide.items.length;
        const slotH = (availH - gap * (count - 1)) / count;

        slide.items.forEach((item, i) => {
          const st = SPEAKER_STYLE[item.speaker] || SPEAKER_STYLE.both;
          const y = topY + i * (slotH + gap);
          const text = resolveText(item.text);
          const tag = item.tag ? stripEmoji(item.tag) : '';
          const tonePrefix = item.tone ? `（${item.tone}） ` : '';
          const toneSuffix = item.toneAfter ? ` （${item.toneAfter}）` : '';

          if (mode === 'both') {
            const cardW = item.speaker === 'both' ? 880 : 1020;
            const cardX = item.speaker === 'both' ? (W - cardW) / 2 : item.speaker === 'feng' ? 46 : W - 46 - cardW;
            shapes.push(spRect(nextId++, `CardBg_${i}`, cardX, y, cardW, slotH, { round: true, radius: 14000, fill: st.bg, line: st.border, lineW: 2.5, shadow: true }));
            shapes.push(spRect(nextId++, `SpkPill_${i}`, cardX + 22, y + 16, tag ? 300 : 148, 32, { round: true, fill: st.badge }));
            shapes.push(
              spText(
                nextId++,
                `SpkTxt_${i}`,
                cardX + 22,
                y + 16,
                tag ? 300 : 148,
                32,
                [{ text: tag ? `${st.label} · ${tag}` : st.label, size: 13, color: st.text }],
                { align: 'ctr', anchor: 'ctr' }
              )
            );
            const runs = [];
            if (tonePrefix) runs.push({ text: tonePrefix, size: 17, color: '7A695E', bold: false });
            runs.push({ text, size: text.length > 36 ? 21 : 24, color: item.speaker === 'both' ? st.text : '2B1811' });
            if (toneSuffix) runs.push({ text: toneSuffix, size: 17, color: '7A695E', bold: false });
            shapes.push(
              spText(nextId++, `Line_${i}`, cardX + 26, y + 54, cardW - 52, slotH - 66, [{ runs, align: item.speaker === 'both' ? 'ctr' : 'l', linePct: 132000 }], {
                anchor: 'ctr'
              })
            );
          } else {
            // 个人专属版：上方虚线接词提示 + 下方超大醒目台词卡
            const cardX = 52;
            const cardW = W - 104;
            const cueH = item.cue ? 52 : 0;
            if (item.cue) {
              const cueSpk = SPEAKER_STYLE[item.cue.speaker]?.label || '对方';
              const cueText = resolveText(item.cue.text);
              shapes.push(spRect(nextId++, `CueBg_${i}`, cardX, y, cardW, cueH, { round: true, radius: 18000, fill: 'F8F5F0', line: 'CFC4B6', lineW: 1.5, dash: true }));
              shapes.push(
                spText(
                  nextId++,
                  `CueTxt_${i}`,
                  cardX + 20,
                  y,
                  cardW - 40,
                  cueH,
                  [
                    {
                      runs: [
                        { text: `听${cueSpk}说完：`, size: 14, color: '6B5B50', bold: true },
                        { text: `“${cueText}”`, size: 14, color: '7A6D63', bold: false }
                      ],
                      align: 'l'
                    }
                  ],
                  { anchor: 'ctr' }
                )
              );
            }
            const mainY = y + (cueH ? cueH + 8 : 0);
            const mainH = slotH - (cueH ? cueH + 8 : 0);
            shapes.push(spRect(nextId++, `MainBg_${i}`, cardX, mainY, cardW, mainH, { round: true, radius: 12000, fill: st.bg, line: st.border, lineW: 3, shadow: true }));
            shapes.push(spRect(nextId++, `TagBg_${i}`, cardX + 24, mainY + 14, tag ? 300 : 148, 32, { round: true, fill: st.badge }));
            shapes.push(
              spText(
                nextId++,
                `TagTxt_${i}`,
                cardX + 24,
                mainY + 14,
                tag ? 300 : 148,
                32,
                [{ text: tag ? `${st.label} · ${tag}` : st.label, size: 13.5, color: st.text }],
                { align: 'ctr', anchor: 'ctr' }
              )
            );
            const runs = [];
            if (tonePrefix) runs.push({ text: tonePrefix, size: 18, color: '7A695E', bold: false });
            runs.push({ text, size: text.length > 38 ? 22 : 27, color: item.speaker === 'both' ? st.text : '2B1811' });
            if (toneSuffix) runs.push({ text: toneSuffix, size: 18, color: '7A695E', bold: false });
            shapes.push(
              spText(nextId++, `MainTxt_${i}`, cardX + 28, mainY + 50, cardW - 56, mainH - 60, [{ runs, align: item.speaker === 'both' ? 'ctr' : 'l', linePct: 136000 }], {
                anchor: 'ctr'
              })
            );
          }
        });

        pushFooter(`3.5班“辞旧迎新 展望未来”新年汇演主持词 · ${modeLabel}`);
      }

      return {
        num: idx + 1,
        xml: wrapSlideXml(shapes.join('\n')),
        relsXml: buildRelsXml(rels)
      };
    });

    const slideOverrides = slideEntries
      .map((s) => `<Override PartName="/ppt/slides/slide${s.num}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`)
      .join('');

    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
  <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
  <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
  ${slideOverrides}
</Types>`;

    const rootRels = buildRelsXml([
      { id: 'rId1', type: 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument', target: 'ppt/presentation.xml' },
      { id: 'rId2', type: 'http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties', target: 'docProps/core.xml' },
      { id: 'rId3', type: 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties', target: 'docProps/app.xml' }
    ]);

    const coreXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <dc:title>3.5班“辞旧迎新 展望未来”新年汇演主持词（${modeLabel}）</dc:title>
</cp:coreProperties>`;

    const appXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">
  <Application>Microsoft Office PowerPoint</Application>
  <PresentationFormat>On-screen Show (16:9)</PresentationFormat>
  <Slides>${slideEntries.length}</Slides>
</Properties>`;

    const sldIdLst = slideEntries.map((s) => `<p:sldId id="${255 + s.num}" r:id="rIdS${s.num}"/>`).join('');
    const presentationXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" saveSubsetFonts="1">
  <p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rIdMaster"/></p:sldMasterIdLst>
  <p:sldIdLst>${sldIdLst}</p:sldIdLst>
  <p:sldSz cx="${emu(W)}" cy="${emu(H)}" type="screen16x9"/>
  <p:notesSz cx="6858000" cy="9144000"/>
  <p:defaultTextStyle/>
</p:presentation>`;

    const presRels = buildRelsXml([
      { id: 'rIdMaster', type: 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster', target: 'slideMasters/slideMaster1.xml' },
      { id: 'rIdTheme', type: 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme', target: 'theme/theme1.xml' },
      ...slideEntries.map((s) => ({
        id: `rIdS${s.num}`,
        type: 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide',
        target: `slides/slide${s.num}.xml`
      }))
    ]);

    const themeXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Storybook">
  <a:themeElements>
    <a:clrScheme name="Storybook">
      <a:dk1><a:srgbClr val="2B1811"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>
      <a:dk2><a:srgbClr val="6B4331"/></a:dk2><a:lt2><a:srgbClr val="FFF2DC"/></a:lt2>
      <a:accent1><a:srgbClr val="E53935"/></a:accent1><a:accent2><a:srgbClr val="F59E0B"/></a:accent2>
      <a:accent3><a:srgbClr val="10B981"/></a:accent3><a:accent4><a:srgbClr val="2563EB"/></a:accent4>
      <a:accent5><a:srgbClr val="7C3AED"/></a:accent5><a:accent6><a:srgbClr val="EC4899"/></a:accent6>
      <a:hlink><a:srgbClr val="1E88E5"/></a:hlink><a:folHlink><a:srgbClr val="7C3AED"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="Storybook">
      <a:majorFont><a:latin typeface="${FONT}"/><a:ea typeface="${FONT}"/><a:cs typeface="${FONT}"/></a:majorFont>
      <a:minorFont><a:latin typeface="${FONT}"/><a:ea typeface="${FONT}"/><a:cs typeface="${FONT}"/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="Storybook">
      <a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst>
      <a:lnStyleLst><a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="25400"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst>
      <a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst>
      <a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
</a:theme>`;

    const slideMasterXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst>
  <p:txStyles><p:titleStyle/><p:bodyStyle/><p:otherStyle/></p:txStyles>
</p:sldMaster>`;

    const slideMasterRels = buildRelsXml([
      { id: 'rId1', type: REL_SLIDE_LAYOUT, target: '../slideLayouts/slideLayout1.xml' },
      { id: 'rId2', type: 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme', target: '../theme/theme1.xml' }
    ]);

    const slideLayoutXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1">
  <p:cSld name="Blank"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sldLayout>`;

    const slideLayoutRels = buildRelsXml([
      { id: 'rId1', type: 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster', target: '../slideMasters/slideMaster1.xml' }
    ]);

    const zipFiles = [
      { name: '[Content_Types].xml', data: contentTypes },
      { name: '_rels/.rels', data: rootRels },
      { name: 'docProps/core.xml', data: coreXml },
      { name: 'docProps/app.xml', data: appXml },
      { name: 'ppt/presentation.xml', data: presentationXml },
      { name: 'ppt/_rels/presentation.xml.rels', data: presRels },
      { name: 'ppt/theme/theme1.xml', data: themeXml },
      { name: 'ppt/slideMasters/slideMaster1.xml', data: slideMasterXml },
      { name: 'ppt/slideMasters/_rels/slideMaster1.xml.rels', data: slideMasterRels },
      { name: 'ppt/slideLayouts/slideLayout1.xml', data: slideLayoutXml },
      { name: 'ppt/slideLayouts/_rels/slideLayout1.xml.rels', data: slideLayoutRels },
      ...mediaFiles,
      ...slideEntries.map((s) => ({ name: `ppt/slides/slide${s.num}.xml`, data: s.xml })),
      ...slideEntries.map((s) => ({ name: `ppt/slides/_rels/slide${s.num}.xml.rels`, data: s.relsXml }))
    ];

    const blob = buildZip(zipFiles);
    const filename = `3.5班新年汇演主持词-${modeLabel}.pptx`;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    return { filename, size: blob.size, slideCount: slideEntries.length };
  }

  window.exportScriptPptx = exportScriptPptx;
})();
