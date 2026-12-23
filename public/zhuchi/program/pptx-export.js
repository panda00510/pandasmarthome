(() => {
  'use strict';

  /**
   * 纯前端零依赖 16:9 .pptx 生成器（严格 OOXML + STORE ZIP）
   * - 背景与装饰（糖果渐变、波点、云层、彩旗、灯笼、气球、主题插画、闪星）用 Canvas 渲染成高清 JPEG，保证跨平台一致
   * - 奖章图标渲染为透明 PNG，避免 Windows/WPS 出现黑白或方框 Emoji
   * - 全部标题、节目名、表演者、页码均为原生可编辑 PowerPoint 文本框
   * - 无任何网址、时间戳或网页界面信息
   */

  const W = 1200;
  const H = 675;
  const EMU = 10160; // 1200 * 10160 = 12192000 (13.333in), 675 * 10160 = 6858000 (7.5in)
  const BG_SCALE = 1.35; // 1620x911 crisp widescreen backgrounds
  const FONT = 'Microsoft YaHei';

  const THEMES = {
    'theme-opening': {
      grad: ['#FFE2AD', '#FFF9EC', '#FFD2D2'],
      glow1: [0.18, 0.2, '#FFF2B2'],
      glow2: [0.86, 0.78, '#FFD1DC'],
      dot: 'rgba(255, 138, 101, 0.20)',
      accent: 'D32F2F',
      accentSoft: 'FFE1DE',
      frame: 'F8B353',
      bar: ['#EF4444', '#FF7A59', '#F59E0B'],
      medalA: '#FFF6C2',
      medalB: '#FFC978',
      ribbon: 'FFE07D',
      halo: '#FFB74D',
      titleColor: '8A1B17'
    },
    'theme-ch1': {
      grad: ['#FFD4D1', '#FFF7F4', '#FFE1AD'],
      glow1: [0.14, 0.24, '#FFCDC9'],
      glow2: [0.88, 0.72, '#FFE6A7'],
      dot: 'rgba(229, 57, 53, 0.16)',
      accent: 'CF2A2F',
      accentSoft: 'FFE0DF',
      frame: 'F6938E',
      bar: ['#E53935', '#FF5C8A', '#FF9248'],
      medalA: '#FFE9D6',
      medalB: '#FFABA2',
      ribbon: 'FFC9C4',
      halo: '#FF8A80',
      titleColor: 'CF2A2F'
    },
    'theme-ch2': {
      grad: ['#FFECB3', '#FFFDF2', '#FFD1E8'],
      glow1: [0.18, 0.18, '#FFF1A8'],
      glow2: [0.84, 0.78, '#FBCFE8'],
      dot: 'rgba(245, 158, 11, 0.18)',
      accent: 'C92A76',
      accentSoft: 'FFE1F0',
      frame: 'F8B44E',
      bar: ['#F59E0B', '#FB7185', '#EC4899'],
      medalA: '#FFF5B2',
      medalB: '#F9C6E2',
      ribbon: 'FFE48F',
      halo: '#FBBF24',
      titleColor: 'C92A76'
    },
    'theme-ch3': {
      grad: ['#C1F5E0', '#F3FFFA', '#C8E7FF'],
      glow1: [0.15, 0.22, '#BBF7D0'],
      glow2: [0.86, 0.78, '#BAE6FD'],
      dot: 'rgba(16, 185, 129, 0.18)',
      accent: '097C62',
      accentSoft: 'D2F6EA',
      frame: '4EC59E',
      bar: ['#10B981', '#06B6D4', '#2563EB'],
      medalA: '#CCFBE7',
      medalB: '#B5E3FE',
      ribbon: 'B4F0D8',
      halo: '#34D399',
      titleColor: '097C62'
    },
    'theme-ch4': {
      grad: ['#DFD0FF', '#F7F3FF', '#C7E0FF'],
      glow1: [0.18, 0.2, '#DDD6FE'],
      glow2: [0.84, 0.78, '#BFDBFE'],
      dot: 'rgba(124, 58, 237, 0.16)',
      accent: '6422D3',
      accentSoft: 'EBE2FF',
      frame: '9E7BF2',
      bar: ['#7C3AED', '#6366F1', '#2563EB'],
      medalA: '#EBE5FF',
      medalB: '#B9D8FF',
      ribbon: 'D7C7FF',
      halo: '#A78BFA',
      titleColor: '6422D3'
    },
    'theme-ending': {
      grad: ['#FFD1D1', '#FFF3C4', '#E1CFFF'],
      glow1: [0.2, 0.2, '#FFD6D6'],
      glow2: [0.8, 0.24, '#FFF1A8'],
      dot: 'rgba(245, 158, 11, 0.19)',
      accent: 'C62828',
      accentSoft: 'FEE2E2',
      frame: 'F6B34D',
      bar: ['#EF4444', '#F59E0B', '#7C3AED'],
      medalA: '#FFF5B2',
      medalB: '#F9C6E2',
      ribbon: 'FFE285',
      halo: '#F59E0B',
      titleColor: '8A1B17'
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
      lv.setUint16(6, 0x0800, true); // UTF-8
      lv.setUint16(8, 0, true); // STORE
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5c96, true); // DOS date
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

  /* ---------- Canvas 工具 ---------- */
  function dataUrlToBytes(url) {
    const bin = atob(url.split(',')[1]);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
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
    // 挂绳
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(cx, topY);
    ctx.lineTo(cx, topY + 18);
    ctx.stroke();

    // 暖光晕
    ctx.fillStyle = 'rgba(255, 183, 77, 0.25)';
    ctx.beginPath();
    ctx.ellipse(cx, topY + 46, 36, 31, 0, 0, Math.PI * 2);
    ctx.fill();

    // 灯笼主体
    const lg = ctx.createRadialGradient(cx - 5, topY + 40, 4, cx, topY + 46, 32);
    lg.addColorStop(0, '#FF8A65');
    lg.addColorStop(0.55, '#E53935');
    lg.addColorStop(1, '#B71C1C');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.ellipse(cx, topY + 46, 26, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // 金色灯骨
    ctx.strokeStyle = 'rgba(252, 211, 77, 0.6)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx, topY + 21);
    ctx.bezierCurveTo(cx - 14, topY + 32, cx - 14, topY + 60, cx, topY + 71);
    ctx.moveTo(cx, topY + 21);
    ctx.bezierCurveTo(cx + 14, topY + 32, cx + 14, topY + 60, cx, topY + 71);
    ctx.stroke();

    // 高光
    ctx.save();
    ctx.translate(cx - 10, topY + 38);
    ctx.rotate(-0.22);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 5.5, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 上下金帽
    ctx.fillStyle = '#F59E0B';
    roundRectPath(ctx, cx - 14, topY + 16, 28, 6, 3);
    ctx.fill();
    roundRectPath(ctx, cx - 14, topY + 69, 28, 6, 3);
    ctx.fill();

    // 菱形吊坠
    ctx.save();
    ctx.translate(cx, topY + 83);
    ctx.rotate(Math.PI / 4);
    roundRectPath(ctx, -6, -6, 12, 12, 2);
    ctx.fill();
    ctx.restore();

    // 流苏
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#E53935';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, topY + 91);
    ctx.lineTo(cx, topY + 111);
    ctx.stroke();
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 4, topY + 92);
    ctx.lineTo(cx - 6, topY + 108);
    ctx.moveTo(cx + 4, topY + 92);
    ctx.lineTo(cx + 6, topY + 108);
    ctx.stroke();
    ctx.restore();
  }

  function drawBunting(ctx) {
    ctx.save();
    ctx.strokeStyle = '#E0A96D';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.quadraticCurveTo(600, 34, 1200, 8);
    ctx.stroke();

    const flags = [
      [[48, 10], [94, 14], [68, 47], '#FF5E62'],
      [[154, 15], [202, 18], [174, 51], '#FFD166'],
      [[274, 20], [322, 23], [294, 54], '#2EC4B6'],
      [[396, 24], [444, 25], [416, 55], '#FF9F1C'],
      [[520, 26], [568, 26], [542, 55], '#8B5CF6'],
      [[642, 25], [690, 24], [668, 55], '#EC4899'],
      [[766, 23], [814, 20], [792, 54], '#2EC4B6'],
      [[888, 19], [936, 16], [914, 51], '#FFD166'],
      [[1008, 15], [1054, 11], [1034, 48], '#FF5E62'],
      [[1116, 10], [1160, 7], [1140, 43], '#FF9F1C']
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

  function drawBalloon(ctx, cx, cy, color, knotColor, stringColor) {
    ctx.save();
    ctx.strokeStyle = stringColor;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 28);
    ctx.quadraticCurveTo(cx - 7, cy + 50, cx + 2, cy + 78);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 24, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(cx - 8, cy - 10);
    ctx.rotate(-0.3);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 6, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = knotColor;
    ctx.beginPath();
    ctx.moveTo(cx - 4, cy + 27);
    ctx.lineTo(cx + 4, cy + 27);
    ctx.lineTo(cx, cy + 34);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawMotif(ctx, motif) {
    ctx.save();
    if (motif === 'firework') {
      const cx = 1098;
      const cy = 152;
      const rays = [
        [0, -46, 0, -24, '#FF5E62'],
        [0, 24, 0, 46, '#FF9F1C'],
        [-46, 0, -24, 0, '#FBBF24'],
        [24, 0, 46, 0, '#FF5E62'],
        [-33, -33, -18, -18, '#F472B6'],
        [18, 18, 33, 33, '#FBBF24'],
        [33, -33, 18, -18, '#FF9F1C'],
        [-18, 18, -33, 33, '#F472B6']
      ];
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      rays.forEach(([x1, y1, x2, y2, color]) => {
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(cx + x1, cy + y1);
        ctx.lineTo(cx + x2, cy + y2);
        ctx.stroke();
      });
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.arc(cx, cy, 8.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (motif === 'rainbow') {
      ctx.globalAlpha = 0.56;
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      const arcs = [
        [130, '#FF6B6B'],
        [110, '#FFD166'],
        [90, '#4ECDC4'],
        [70, '#A78BFA']
      ];
      arcs.forEach(([r, color]) => {
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.arc(125, 622, r, Math.PI, 0, false);
        ctx.stroke();
      });
    } else if (motif === 'sun') {
      ctx.globalAlpha = 0.72;
      const cx = 1104;
      const cy = 152;
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34);
        ctx.lineTo(cx + Math.cos(a) * 48, cy + Math.sin(a) * 48);
        ctx.stroke();
      }
      ctx.fillStyle = '#FDE047';
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.fill();
    } else if (motif === 'rocket') {
      ctx.globalAlpha = 0.85;
      ctx.strokeStyle = '#A78BFA';
      ctx.lineWidth = 4;
      ctx.setLineDash([7, 7]);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(1018, 594);
      ctx.quadraticCurveTo(1062, 574, 1102, 536);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.save();
      ctx.translate(1118, 514);
      ctx.rotate(0.62);
      ctx.fillStyle = '#FF5E62';
      ctx.beginPath();
      ctx.moveTo(-10, 12);
      ctx.lineTo(-22, 26);
      ctx.lineTo(-10, 24);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(10, 12);
      ctx.lineTo(22, 26);
      ctx.lineTo(10, 24);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.moveTo(-6, 24);
      ctx.quadraticCurveTo(0, 42, 6, 24);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#6D28D9';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -26);
      ctx.bezierCurveTo(14, -12, 16, 10, 10, 24);
      ctx.lineTo(-10, 24);
      ctx.bezierCurveTo(-16, 10, -14, -12, 0, -26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#60A5FA';
      ctx.beginPath();
      ctx.arc(0, -2, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawClouds(ctx) {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
    ctx.beginPath();
    ctx.moveTo(0, 616);
    ctx.bezierCurveTo(110, 560, 210, 636, 330, 594);
    ctx.bezierCurveTo(450, 548, 550, 624, 680, 586);
    ctx.bezierCurveTo(800, 548, 900, 626, 1020, 584);
    ctx.bezierCurveTo(1100, 556, 1150, 590, 1200, 574);
    ctx.lineTo(1200, 675);
    ctx.lineTo(0, 675);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.moveTo(0, 638);
    ctx.bezierCurveTo(140, 598, 260, 654, 410, 618);
    ctx.bezierCurveTo(560, 582, 690, 646, 860, 612);
    ctx.bezierCurveTo(1000, 584, 1110, 630, 1200, 608);
    ctx.lineTo(1200, 675);
    ctx.lineTo(0, 675);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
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

  function renderSlideBackgroundJpeg(themeKey, options) {
    const t = THEMES[themeKey] || THEMES['theme-opening'];
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(W * BG_SCALE);
    canvas.height = Math.round(H * BG_SCALE);
    const ctx = canvas.getContext('2d');
    ctx.scale(BG_SCALE, BG_SCALE);

    // 1. 线性渐变基底
    const base = ctx.createLinearGradient(0, 0, W, H);
    base.addColorStop(0, t.grad[0]);
    base.addColorStop(0.5, t.grad[1]);
    base.addColorStop(1, t.grad[2]);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);

    // 2. 柔光径向渐变
    const addGlow = ([gx, gy, color]) => {
      const r = 540;
      const g = ctx.createRadialGradient(gx * W, gy * H, 10, gx * W, gy * H, r);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    };
    addGlow(t.glow1);
    addGlow(t.glow2);

    // 3. 轻盈糖果波点
    ctx.fillStyle = t.dot;
    for (let y = 19; y < H; y += 38) {
      for (let x = 19; x < W; x += 38) {
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. 底部白雾云层
    drawClouds(ctx);

    // 5. 星星与彩点（避开主题插画、标题与名牌区域）
    if (options.sparkles !== false) {
      const m = options.motif || '';
      drawStar(ctx, 128, 174, 23, 6.2, '#FBBF24');
      if (m !== 'firework' && m !== 'sun') drawStar(ctx, 1072, 184, 21, 5.8, '#FBBF24');
      if (m !== 'rainbow') drawStar(ctx, 174, 514, 19, 5.2, '#FBBF24');
      if (m !== 'rocket') drawStar(ctx, 1028, 496, 24, 6.6, '#FBBF24');
      ctx.fillStyle = 'rgba(251, 113, 133, 0.62)';
      [[76, 322, 7], [1124, 352, 8], [212, 108, 5.5], [988, 116, 6]].forEach(([x, y, r]) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = 'rgba(56, 189, 248, 0.62)';
      [[136, 408, 5.5], [1068, 276, 6], [242, 560, 6], [958, 554, 5.5]].forEach(([x, y, r]) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 6. 主题插画
    if (options.motif) drawMotif(ctx, options.motif);

    // 7. 彩旗 / 灯笼 / 气球
    if (options.festive) {
      drawBunting(ctx);
      drawLantern(ctx, 64, 14);
      drawLantern(ctx, 1136, 14);
    }
    if (options.balloons) {
      drawBalloon(ctx, 126, 468, '#FF758F', '#E11D48', '#E0A96D');
      drawBalloon(ctx, 1076, 444, '#60A5FA', '#2563EB', '#93C5FD');
    }

    // 8. 顶部彩带栏（总览与单节目页）
    if (options.topbar) {
      const bar = ctx.createLinearGradient(0, 0, W, 0);
      bar.addColorStop(0, t.bar[0]);
      bar.addColorStop(0.52, t.bar[1]);
      bar.addColorStop(1, t.bar[2]);
      ctx.fillStyle = bar;
      ctx.fillRect(0, 0, W, 74);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.fillRect(0, 74, W, 4);
    }

    // 9. 底部半透明白条 + 金色虚线
    ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
    ctx.fillRect(0, 622, W, 53);
    ctx.strokeStyle = 'rgba(217, 150, 50, 0.40)';
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.moveTo(0, 622);
    ctx.lineTo(W, 622);
    ctx.stroke();
    ctx.setLineDash([]);

    // 10. 极简白金绘本双边框（最外圈装饰）
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, W - 10, H - 10);
    ctx.strokeStyle = '#' + t.frame;
    ctx.lineWidth = 3.5;
    ctx.strokeRect(1.75, 1.75, W - 3.5, H - 3.5);

    return dataUrlToBytes(canvas.toDataURL('image/jpeg', 0.9));
  }

  function renderMedalPng(emoji, opts) {
    const size = 280;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const c = size / 2;

    if (opts.halo) {
      ctx.save();
      ctx.strokeStyle = opts.halo;
      ctx.globalAlpha = 0.78;
      ctx.lineWidth = 7;
      ctx.setLineDash([18, 12]);
      ctx.beginPath();
      ctx.arc(c, c, 124, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 阴影圆
    ctx.save();
    ctx.fillStyle = 'rgba(130, 80, 30, 0.14)';
    ctx.beginPath();
    ctx.arc(c, c + 8, 98, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 主圆背景
    const r = opts.halo ? 96 : 114;
    const bg = ctx.createLinearGradient(c - r, c - r, c + r, c + r);
    bg.addColorStop(0, opts.bgA);
    bg.addColorStop(1, opts.bgB);
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(c, c, r, 0, Math.PI * 2);
    ctx.fill();

    // 边框
    ctx.strokeStyle = opts.border;
    ctx.lineWidth = 10;
    ctx.stroke();

    if (opts.outerBorder) {
      ctx.strokeStyle = opts.outerBorder;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(c, c, r + 5, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 居中 Emoji
    ctx.font = `${Math.round(r * 1.05)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(emoji, c, c + 6);

    if (opts.stars) {
      drawStar(ctx, 36, 46, 20, 5.5, '#FBBF24');
      drawStar(ctx, size - 36, size - 46, 17, 4.8, '#FF9F1C');
    }

    return dataUrlToBytes(canvas.toDataURL('image/png'));
  }

  /* ---------- OOXML 拼装工具 ---------- */
  function xmlEsc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function emu(v) {
    return Math.round(v * EMU);
  }

  function spRect(id, name, x, y, w, h, opts = {}) {
    const geom = opts.round
      ? `<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val ${opts.radius ?? 50000}"/></a:avLst></a:prstGeom>`
      : opts.circle
        ? `<a:prstGeom prst="ellipse"><a:avLst/></a:prstGeom>`
        : `<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>`;

    const fill = opts.grad
      ? `<a:gradFill><a:gsLst><a:gs pos="0"><a:srgbClr val="${opts.grad[0]}"/></a:gs><a:gs pos="100000"><a:srgbClr val="${opts.grad[1]}"/></a:gs></a:gsLst><a:lin ang="0" scaled="1"/></a:gradFill>`
      : opts.fill
        ? `<a:solidFill><a:srgbClr val="${opts.fill}">${opts.alpha != null ? `<a:alpha val="${opts.alpha}"/>` : ''}</a:srgbClr></a:solidFill>`
        : '<a:noFill/>';

    const line = opts.line
      ? `<a:ln w="${Math.round((opts.lineW ?? 2) * 12700)}"><a:solidFill><a:srgbClr val="${opts.line}"/></a:solidFill></a:ln>`
      : '<a:ln><a:noFill/></a:ln>';

    const shadow = opts.shadow
      ? `<a:effectLst><a:outerShdw blurRad="63500" dist="38100" dir="5400000" algn="ctr" rotWithShape="0"><a:srgbClr val="5C3419"><a:alpha val="14000"/></a:srgbClr></a:outerShdw></a:effectLst>`
      : '';

    return `<p:sp>
      <p:nvSpPr><p:cNvPr id="${id}" name="${xmlEsc(name)}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
      <p:spPr><a:xfrm><a:off x="${emu(x)}" y="${emu(y)}"/><a:ext cx="${emu(w)}" cy="${emu(h)}"/></a:xfrm>${geom}${fill}${line}${shadow}</p:spPr>
      <p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="zh-CN"/></a:p></p:txBody>
    </p:sp>`;
  }

  function spText(id, name, x, y, w, h, lines, opts = {}) {
    const align = opts.align || 'ctr';
    const anchor = opts.anchor || 'ctr';
    const padL = emu(opts.padX ?? 0);
    const padR = emu(opts.padX ?? 0);
    const padT = emu(opts.padY ?? 0);
    const padB = emu(opts.padY ?? 0);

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
            const spc = r.spc != null ? ` spc="${Math.round(r.spc * 100)}"` : '';
            return `<a:r><a:rPr lang="zh-CN" sz="${sz}" b="${b}"${spc} dirty="0"><a:solidFill><a:srgbClr val="${col}"/></a:solidFill><a:latin typeface="${FONT}"/><a:ea typeface="${FONT}"/><a:cs typeface="${FONT}"/></a:rPr><a:t>${xmlEsc(r.text)}</a:t></a:r>`;
          })
          .join('');
        const pAlign = line.align || align;
        const lnSpc = line.linePct ? `<a:lnSpc><a:spcPct val="${line.linePct}"/></a:lnSpc>` : '';
        const spcAft = line.spcAft ? `<a:spcAft><a:spcPts val="${Math.round(line.spcAft * 100)}"/></a:spcAft>` : '';
        return `<a:p><a:pPr algn="${pAlign}">${lnSpc}${spcAft}</a:pPr>${runXml}<a:endParaRPr lang="zh-CN"/></a:p>`;
      })
      .join('');

    return `<p:sp>
      <p:nvSpPr><p:cNvPr id="${id}" name="${xmlEsc(name)}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
      <p:spPr><a:xfrm><a:off x="${emu(x)}" y="${emu(y)}"/><a:ext cx="${emu(w)}" cy="${emu(h)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></p:spPr>
      <p:txBody><a:bodyPr wrap="${opts.noWrap ? 'none' : 'square'}" lIns="${padL}" rIns="${padR}" tIns="${padT}" bIns="${padB}" anchor="${anchor}"/><a:lstStyle/>${paragraphs}</p:txBody>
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
    const items = rels
      .map((r) => `<Relationship Id="${r.id}" Type="${r.type}" Target="${r.target}"/>`)
      .join('');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${items}</Relationships>`;
  }

  /* ---------- 生成 30 页内容 ---------- */
  const REL_SLIDE_LAYOUT = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout';
  const REL_IMAGE = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/image';

  async function exportProgramPptx({ slides, resolveTitleText }) {
    const mediaMap = new Map(); // cacheKey -> { fileName, bytes }
    const mediaFiles = [];

    function getBg(cacheKey, themeKey, opts) {
      if (!mediaMap.has(cacheKey)) {
        const fileName = `bg_${mediaMap.size + 1}.jpg`;
        const bytes = renderSlideBackgroundJpeg(themeKey, opts);
        mediaMap.set(cacheKey, { fileName, bytes });
        mediaFiles.push({ name: `ppt/media/${fileName}`, data: bytes });
      }
      return mediaMap.get(cacheKey).fileName;
    }

    function getMedal(cacheKey, emoji, opts) {
      if (!mediaMap.has(cacheKey)) {
        const fileName = `medal_${mediaMap.size + 1}.png`;
        const bytes = renderMedalPng(emoji, opts);
        mediaMap.set(cacheKey, { fileName, bytes });
        mediaFiles.push({ name: `ppt/media/${fileName}`, data: bytes });
      }
      return mediaMap.get(cacheKey).fileName;
    }

    const total = slides.length;
    const slideEntries = [];
    const measureCtx = document.createElement('canvas').getContext('2d');
    const measureTitlePx = (txt, ptSize) => {
      measureCtx.font = `900 ${Math.round(ptSize * 1.25)}px "PingFang SC", "Microsoft YaHei", sans-serif`;
      return measureCtx.measureText(txt).width;
    };

    slides.forEach((slide, idx) => {
      const t = THEMES[slide.theme] || THEMES['theme-opening'];
      const pageNum = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      const rels = [{ id: 'rId1', type: REL_SLIDE_LAYOUT, target: '../slideLayouts/slideLayout1.xml' }];
      let nextRel = 2;
      let nextId = 2;
      const addImgRel = (fileName) => {
        const id = `rId${nextRel++}`;
        rels.push({ id, type: REL_IMAGE, target: `../media/${fileName}` });
        return id;
      };

      const shapes = [];
      const pushFooter = (leftRuns, leftText) => {
        shapes.push(
          spText(nextId++, 'FooterLeft', 38, 628, 920, 38, [leftRuns ? { runs: leftRuns } : { text: leftText, size: 12.5, color: '70533F' }], {
            align: 'l',
            anchor: 'ctr'
          })
        );
        shapes.push(spRect(nextId++, 'PagePillBg', 1054, 634, 108, 28, { round: true, grad: [t.bar[0].slice(1), t.bar[2].slice(1)] }));
        shapes.push(spText(nextId++, 'PageNum', 1054, 634, 108, 28, [{ text: pageNum, size: 11.5, color: 'FFFFFF' }], { align: 'ctr', anchor: 'ctr' }));
      };

      if (slide.kind === 'cover') {
        const bgFile = getBg('cover', slide.theme, { festive: true, balloons: true, sparkles: true });
        shapes.push(spPic(nextId++, 'Bg', addImgRel(bgFile), 0, 0, W, H));

        // 精简海报主标题
        shapes.push(
          spText(
            nextId++,
            'CoverTitle',
            100,
            136,
            1000,
            188,
            [
              { text: '“辞旧迎新 展望未来”', size: 48, color: '8A1B17', linePct: 124000, spcAft: 10 },
              { text: '新年文艺汇演', size: 52, color: '8A1B17', linePct: 118000 }
            ],
            { align: 'ctr', anchor: 'ctr' }
          )
        );

        // 暖金红色短装饰线
        shapes.push(spRect(nextId++, 'CoverDivider', 550, 342, 100, 6, { round: true, grad: ['F59E0B', 'EF4444'] }));

        // 翠绿双行班级与日期
        shapes.push(
          spText(
            nextId++,
            'CoverSub',
            220,
            364,
            760,
            94,
            [
              { text: '三年级五班', size: 26, color: '157347', linePct: 138000, spcAft: 4 },
              { text: '2026 年 12 月 28 日', size: 24, color: '157347', linePct: 138000 }
            ],
            { align: 'ctr', anchor: 'ctr' }
          )
        );

        // 主持人双名牌
        shapes.push(spRect(nextId++, 'Host1Bg', 318, 480, 266, 58, { round: true, fill: 'FFFFFF', line: 'F89C97', lineW: 3, shadow: true }));
        shapes.push(spText(nextId++, 'Host1Text', 318, 480, 266, 58, [{ text: '主持人：冯墨箖', size: 19, color: 'E53935' }], { align: 'ctr', anchor: 'ctr' }));

        shapes.push(spRect(nextId++, 'Host2Bg', 616, 480, 266, 58, { round: true, fill: 'FFFFFF', line: '85C1F5', lineW: 3, shadow: true }));
        shapes.push(spText(nextId++, 'Host2Text', 616, 480, 266, 58, [{ text: '主持人：王悦诚', size: 19, color: '1E88E5' }], { align: 'ctr', anchor: 'ctr' }));

        pushFooter(null, '让我们用最热烈的掌声，迎接每一个精彩节目！');
      } else if (slide.kind === 'overview') {
        const bgFile = getBg('overview', slide.theme, { topbar: true, sparkles: false });
        shapes.push(spPic(nextId++, 'Bg', addImgRel(bgFile), 0, 0, W, H));

        const topIcon = getMedal('m_list', '📋', { bgA: '#FFFFFF', bgB: '#FFF4D8', border: '#FFFFFF', halo: null });
        shapes.push(spPic(nextId++, 'TopIcon', addImgRel(topIcon), 34, 15, 44, 44));
        shapes.push(spText(nextId++, 'TopTitle', 90, 14, 720, 46, [{ text: '新年汇演 · 节目总览', size: 22, color: 'FFFFFF' }], { align: 'l', anchor: 'ctr' }));
        shapes.push(spRect(nextId++, 'TopTagBg', 1006, 20, 158, 34, { round: true, fill: 'FFFFFF' }));
        shapes.push(spText(nextId++, 'TopTagText', 1006, 20, 158, 34, [{ text: slide.partLabel, size: 13, color: t.accent }], { align: 'ctr', anchor: 'ctr' }));

        slide.cols.forEach((ch, cIdx) => {
          const cardX = cIdx === 0 ? 34 : 614;
          const cardW = 552;
          const cardY = 104;
          const cardH = 492;
          shapes.push(spRect(nextId++, `ColCard${cIdx}`, cardX, cardY, cardW, cardH, { round: true, radius: 7500, fill: 'FFFFFF', alpha: 96000, line: t.frame, lineW: 2.5, shadow: true }));

          // 篇章小标题条
          shapes.push(spRect(nextId++, `ColHead${cIdx}`, cardX + 20, cardY + 20, cardW - 40, 48, { round: true, radius: 18000, fill: 'FFF3D6' }));
          const chBadge = getMedal(`m_${ch.id}`, ch.icon, { bgA: '#FFFFFF', bgB: '#FFF7E0', border: '#FFFFFF', halo: null });
          shapes.push(spPic(nextId++, `ColIcon${cIdx}`, addImgRel(chBadge), cardX + 32, cardY + 26, 36, 36));
          shapes.push(spText(nextId++, `ColTitle${cIdx}`, cardX + 76, cardY + 20, cardW - 108, 48, [{ text: ch.title, size: 16.5, color: '7C2D12' }], { align: 'l', anchor: 'ctr' }));

          // 节目列表行（兼容每栏最多 7 个节目）
          ch.programs.forEach((p, rIdx) => {
            const ry = cardY + 76 + rIdx * 57;
            shapes.push(spRect(nextId++, `RowBg${p.num}`, cardX + 20, ry, cardW - 40, 48, { round: true, radius: 18000, fill: 'FFFBF2', line: 'F6E1BB', lineW: 1.5 }));
            shapes.push(spRect(nextId++, `NumC${p.num}`, cardX + 28, ry + 9, 30, 30, { circle: true, grad: [t.bar[0].slice(1), t.bar[2].slice(1)] }));
            shapes.push(spText(nextId++, `NumT${p.num}`, cardX + 28, ry + 9, 30, 30, [{ text: String(p.num).padStart(2, '0'), size: 10.5, color: 'FFFFFF' }], { align: 'ctr', anchor: 'ctr' }));

            const resolved = resolveTitleText(p.title);
            const label = p.type === p.title || (p.type === '书法' && p.title === '书法展示') || (p.type === '魔术' && p.title === '魔术表演') ? resolved : `${p.type} · ${resolved}`;
            shapes.push(spText(nextId++, `ProgN${p.num}`, cardX + 68, ry, 306, 48, [{ text: label, size: 12.8, color: '2F2119' }], { align: 'l', anchor: 'ctr' }));
            shapes.push(spText(nextId++, `ProgW${p.num}`, cardX + 374, ry, 146, 48, [{ text: p.performers, size: 11.8, color: '1E6096' }], { align: 'r', anchor: 'ctr' }));
          });
        });

        pushFooter(null, '3.5班“辞旧迎新 展望未来”新年汇演 · 2026年12月28日');
      } else if (slide.kind === 'chapter') {
        const bgFile = getBg(`chapter_${slide.chapter.id}`, slide.theme, { festive: true, motif: slide.chapter.motif, sparkles: true });
        shapes.push(spPic(nextId++, 'Bg', addImgRel(bgFile), 0, 0, W, H));

        const medalFile = getMedal(`mc_${slide.chapter.id}`, slide.chapter.icon, {
          bgA: '#FFFFFF',
          bgB: '#FFFFFF',
          border: '#' + t.frame,
          halo: t.halo
        });
        shapes.push(spPic(nextId++, 'ChapterMedal', addImgRel(medalFile), 506, 126, 188, 188));

        shapes.push(spRect(nextId++, 'ChapterKickerBg', 488, 326, 224, 42, { round: true, grad: [t.bar[0].slice(1), t.bar[2].slice(1)], shadow: true }));
        shapes.push(spText(nextId++, 'ChapterKicker', 488, 326, 224, 42, [{ text: slide.chapterNo, size: 14.5, color: 'FFFFFF', spc: 2 }], { align: 'ctr', anchor: 'ctr' }));

        shapes.push(spText(nextId++, 'ChapterTitle', 100, 382, 1000, 92, [{ text: slide.chapter.title, size: 46, color: t.titleColor }], { align: 'ctr', anchor: 'ctr' }));

        shapes.push(spRect(nextId++, 'ChapterRangeBg', 474, 480, 252, 48, { round: true, fill: 'FFFFFF', line: t.frame, lineW: 3, shadow: true }));
        shapes.push(spText(nextId++, 'ChapterRange', 474, 480, 252, 48, [{ text: slide.chapter.range, size: 19, color: '5B3F30' }], { align: 'ctr', anchor: 'ctr' }));

        if (slide.chapter.roles) {
          shapes.push(spRect(nextId++, 'ChapterRolesBg', 392, 540, 416, 36, { round: true, fill: 'FFFFFF', alpha: 92000, line: t.frame, lineW: 1.8 }));
          shapes.push(spText(nextId++, 'ChapterRoles', 392, 540, 416, 36, [{ text: slide.chapter.roles, size: 14, color: t.accent }], { align: 'ctr', anchor: 'ctr' }));
        }

        pushFooter(null, '3.5班“辞旧迎新 展望未来”新年汇演');
      } else if (slide.kind === 'program') {
        const p = slide.prog;
        const bgFile = getBg(`prog_${slide.chapter.id}`, slide.theme, { topbar: true, motif: slide.chapter.motif, sparkles: true });
        shapes.push(spPic(nextId++, 'Bg', addImgRel(bgFile), 0, 0, W, H));

        const topIcon = getMedal(`m_${slide.chapter.id}`, slide.chapter.icon, { bgA: '#FFFFFF', bgB: '#FFF7E0', border: '#FFFFFF', halo: null });
        shapes.push(spPic(nextId++, 'TopIcon', addImgRel(topIcon), 34, 15, 44, 44));
        shapes.push(spText(nextId++, 'TopTitle', 90, 14, 720, 46, [{ text: slide.chapter.title, size: 22, color: 'FFFFFF' }], { align: 'l', anchor: 'ctr' }));
        shapes.push(spRect(nextId++, 'TopTagBg', 918, 20, 246, 34, { round: true, fill: 'FFFFFF' }));
        shapes.push(spText(nextId++, 'TopTagText', 918, 20, 246, 34, [{ text: '3.5班新年汇演 · 2026.12.28', size: 12.5, color: t.accent }], { align: 'ctr', anchor: 'ctr' }));

        // 编号 + 类型双胶囊
        shapes.push(spRect(nextId++, 'NumBadgeBg', 392, 118, 204, 46, { round: true, grad: [t.bar[0].slice(1), t.bar[2].slice(1)], line: 'FFFFFF', lineW: 3, shadow: true }));
        shapes.push(spText(nextId++, 'NumBadgeTxt', 392, 118, 204, 46, [{ text: `PROGRAM ${String(p.num).padStart(2, '0')}`, size: 16, color: 'FFFFFF', spc: 0.8 }], { align: 'ctr', anchor: 'ctr' }));

        const typeW = Math.max(150, p.type.length * 30 + 54);
        const rowTotalW = 204 + 16 + typeW;
        const rowStartX = (W - rowTotalW) / 2;
        // 重新居中放置编号与类型
        shapes[shapes.length - 2] = spRect(nextId - 2, 'NumBadgeBg', rowStartX, 118, 204, 46, { round: true, grad: [t.bar[0].slice(1), t.bar[2].slice(1)], line: 'FFFFFF', lineW: 3, shadow: true });
        shapes[shapes.length - 1] = spText(nextId - 1, 'NumBadgeTxt', rowStartX, 118, 204, 46, [{ text: `PROGRAM ${String(p.num).padStart(2, '0')}`, size: 16, color: 'FFFFFF', spc: 0.8 }], { align: 'ctr', anchor: 'ctr' });

        shapes.push(spRect(nextId++, 'TypeBadgeBg', rowStartX + 220, 118, typeW, 46, { round: true, fill: 'FFFFFF', line: t.accent, lineW: 3, shadow: true }));
        shapes.push(spText(nextId++, 'TypeBadgeTxt', rowStartX + 220, 118, typeW, 46, [{ text: p.type, size: 16.5, color: t.accent }], { align: 'ctr', anchor: 'ctr' }));

        // 大奖章
        const medalFile = getMedal(`mp_${p.num}`, p.icon, {
          bgA: t.medalA,
          bgB: t.medalB,
          border: '#FFFFFF',
          outerBorder: '#' + t.frame,
          halo: t.halo,
          stars: true
        });
        shapes.push(spPic(nextId++, 'ProgMedal', addImgRel(medalFile), 510, 180, 180, 180));

        // 标题丝带条（按实测字宽精准贴合）
        const titleStr = resolveTitleText(p.title);
        const titleSize = titleStr.length > 9 ? 42 : titleStr.length > 7 ? 48 : 54;
        const ribbonW = Math.min(960, Math.max(220, Math.round(measureTitlePx(titleStr, titleSize) + 46)));
        shapes.push(spRect(nextId++, 'TitleRibbon', (W - ribbonW) / 2, 439, ribbonW, 22, { round: true, radius: 22000, fill: t.ribbon }));
        shapes.push(spText(nextId++, 'ProgTitle', 70, 372, 1060, 96, [{ text: titleStr, size: titleSize, color: '2B1811' }], { align: 'ctr', anchor: 'ctr' }));

        // 表演者名牌
        const perfTextW = Math.max(110, p.performers.length * 36 + 24);
        const perfPillW = Math.min(980, 138 + perfTextW + 52);
        const perfX = (W - perfPillW) / 2;
        shapes.push(spRect(nextId++, 'PerfPillBg', perfX, 496, perfPillW, 74, { round: true, fill: 'FFFFFF', line: t.frame, lineW: 3.5, shadow: true }));
        shapes.push(spRect(nextId++, 'PerfTagBg', perfX + 26, 514, 114, 38, { round: true, fill: t.accentSoft }));
        shapes.push(spText(nextId++, 'PerfTagTxt', perfX + 26, 514, 114, 38, [{ text: '表演者', size: 15, color: t.accent }], { align: 'ctr', anchor: 'ctr' }));
        shapes.push(spText(nextId++, 'PerfName', perfX + 150, 496, perfPillW - 178, 74, [{ text: p.performers, size: p.performers.length > 8 ? 22 : 27, color: t.accent }], { align: 'ctr', anchor: 'ctr' }));

        const nextRuns = slide.nextProg
          ? [
              { text: '下一个：', size: 12.5, color: '70533F' },
              { text: `${String(slide.nextProg.num).padStart(2, '0')} ${resolveTitleText(slide.nextProg.title)}`, size: 12.5, color: t.accent },
              { text: `（${slide.nextProg.performers}）`, size: 12.5, color: '70533F' }
            ]
          : [
              { text: '本节目之后就是 ', size: 12.5, color: '70533F' },
              { text: '全场大谢幕', size: 12.5, color: t.accent },
              { text: '！', size: 12.5, color: '70533F' }
            ];
        pushFooter(nextRuns, null);
      } else {
        // 谢幕页
        const bgFile = getBg('ending', slide.theme, { festive: true, balloons: true, sparkles: true });
        shapes.push(spPic(nextId++, 'Bg', addImgRel(bgFile), 0, 0, W, H));

        const end1 = getMedal('me_1', '🎊', { bgA: '#FFFFFF', bgB: '#FFF9EC', border: '#' + t.frame, halo: null });
        const end2 = getMedal('me_2', '✨', { bgA: '#FFFFFF', bgB: '#FFF9EC', border: '#' + t.frame, halo: null });
        const end3 = getMedal('me_3', '🎉', { bgA: '#FFFFFF', bgB: '#FFF9EC', border: '#' + t.frame, halo: null });
        shapes.push(spPic(nextId++, 'EndBadge1', addImgRel(end1), 432, 166, 98, 98));
        shapes.push(spPic(nextId++, 'EndBadge2', addImgRel(end2), 546, 158, 112, 112));
        shapes.push(spPic(nextId++, 'EndBadge3', addImgRel(end3), 674, 166, 98, 98));

        shapes.push(spText(nextId++, 'EndTitle', 100, 304, 1000, 86, [{ text: '谢谢大家！新年快乐！', size: 48, color: '8A1B17' }], { align: 'ctr', anchor: 'ctr' }));
        shapes.push(
          spText(
            nextId++,
            'EndBlessing',
            160,
            412,
            880,
            106,
            [
              { text: '祝各位老师工作顺利、身体健康！', size: 22, color: '6B4331', linePct: 148000, spcAft: 6 },
              { text: '祝 3.5班 的同学们 2027 快乐成长、天天向上！', size: 22, color: '6B4331', linePct: 148000 }
            ],
            { align: 'ctr', anchor: 'ctr' }
          )
        );

        pushFooter(null, '掌声送给每一位勇敢上台的小演员！');
      }

      slideEntries.push({
        num: idx + 1,
        xml: wrapSlideXml(shapes.join('\n')),
        relsXml: buildRelsXml(rels)
      });
    });

    /* ---------- 组装完整 PPTX 包 ---------- */
    const slideOverrides = slideEntries
      .map((s) => `<Override PartName="/ppt/slides/slide${s.num}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`)
      .join('');

    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="jpeg" ContentType="image/jpeg"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Default Extension="png" ContentType="image/png"/>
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
  <dc:title>3.5班“辞旧迎新 展望未来”新年文艺汇演节目单</dc:title>
</cp:coreProperties>`;

    const appXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">
  <Application>Microsoft Office PowerPoint</Application>
  <PresentationFormat>On-screen Show (16:9)</PresentationFormat>
  <Slides>${slideEntries.length}</Slides>
</Properties>`;

    const sldIdLst = slideEntries
      .map((s) => `<p:sldId id="${255 + s.num}" r:id="rIdS${s.num}"/>`)
      .join('');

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
      <a:dk1><a:srgbClr val="2B1811"/></a:dk1>
      <a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>
      <a:dk2><a:srgbClr val="6B4331"/></a:dk2>
      <a:lt2><a:srgbClr val="FFF2DC"/></a:lt2>
      <a:accent1><a:srgbClr val="E53935"/></a:accent1>
      <a:accent2><a:srgbClr val="F59E0B"/></a:accent2>
      <a:accent3><a:srgbClr val="10B981"/></a:accent3>
      <a:accent4><a:srgbClr val="2563EB"/></a:accent4>
      <a:accent5><a:srgbClr val="7C3AED"/></a:accent5>
      <a:accent6><a:srgbClr val="EC4899"/></a:accent6>
      <a:hlink><a:srgbClr val="1E88E5"/></a:hlink>
      <a:folHlink><a:srgbClr val="7C3AED"/></a:folHlink>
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
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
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
  <p:cSld name="Blank">
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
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
    const filename = '3.5班新年汇演节目单.pptx';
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

  window.exportProgramPptx = exportProgramPptx;
})();
