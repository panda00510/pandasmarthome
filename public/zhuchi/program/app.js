(() => {
  'use strict';

  /**
   * 3.5班“辞旧迎新 展望未来”新年文艺汇演 · 现场大屏动态 PPT（共 32 页）
   * 严格保持最新 24 个节目、表演者姓名与篇章顺序。
   */
  const CHAPTERS = [
    {
      id: 'ch1',
      icon: '🏮',
      title: '第一篇章：欢聚迎新',
      range: '节目 1 — 7',
      roles: '王悦诚 逗哏 · 冯墨箖 捧哏',
      theme: 'theme-ch1',
      motif: 'firework',
      programs: [
        { num: 1, icon: '🎋', type: '竹笛', title: '《祝福祖国》', performers: '蔡羚熙' },
        { num: 2, icon: '🌅', type: '诗歌朗诵', title: '《新年 你好》', performers: '颜子诚' },
        { num: 3, icon: '🖌️', type: '书法', title: '书法展示', performers: '秦玥卿、秦玥乔' },
        { num: 4, icon: '🔥', type: '古筝', title: '《就是哪吒》', performers: '赖沛曦' },
        { num: 5, icon: '🕺', type: '街舞', title: '《Radio》', performers: '王墨丹' },
        { num: 6, icon: '🌼', type: '歌曲', title: '《萱草花》', performers: '胡伈怡、李宛霖' },
        { num: 7, icon: '🎩', type: '魔术', title: '魔术表演', performers: '王语琛' }
      ]
    },
    {
      id: 'ch2',
      icon: '🌈',
      title: '第二篇章：童心筑梦',
      range: '节目 8 — 13',
      roles: '冯墨箖 逗哏 · 王悦诚 捧哏',
      theme: 'theme-ch2',
      motif: 'rainbow',
      programs: [
        { num: 8, icon: '🎤', type: '歌曲', title: '《恭喜恭喜》', performers: '谢子萱、吴宛霏' },
        { num: 9, icon: '🌲', type: '古诗', title: '《松树》', performers: '吴承航' },
        { num: 10, icon: '🌟', type: '歌曲', title: '《我的未来不是梦》', performers: '徐滋远' },
        { num: 11, icon: '🎹', type: '口风琴演奏', title: '《玛丽有只小羊》', performers: '张靖哲' },
        { num: 12, icon: '🌸', type: '歌曲', title: '《最美的花季》', performers: '涂锦怡、蒋雨欣' },
        { num: 13, icon: '❄️', type: '舞蹈', title: '《半生雪》', performers: '张欣瑜、秦艺桐' }
      ]
    },
    {
      id: 'ch3',
      icon: '🌱',
      title: '第三篇章：快乐成长',
      range: '节目 14 — 18',
      roles: '王悦诚 逗哏 · 冯墨箖 捧哏',
      theme: 'theme-ch3',
      motif: 'sun',
      programs: [
        { num: 14, icon: '📖', type: '讲故事', title: '《难忘的关心》', performers: '邓乔恩' },
        { num: 15, icon: '🎶', type: '长笛', title: '《就是哪吒》', performers: '谢子萱、吴宛霏' },
        { num: 16, icon: '⚡', type: '爵士舞', title: '《NEON》', performers: '蔺千贻' },
        { num: 17, icon: '🎩', type: '魔术', title: '魔术表演', performers: '刘博昊' },
        { num: 18, icon: '☀️', type: '歌曲', title: '《小城夏天》', performers: '文若汐' }
      ]
    },
    {
      id: 'ch4',
      icon: '🚀',
      title: '第四篇章：携手向未来',
      range: '节目 19 — 24',
      roles: '冯墨箖 逗哏 · 王悦诚 捧哏',
      theme: 'theme-ch4',
      motif: 'rocket',
      programs: [
        { num: 19, icon: '🎷', type: '萨克斯', title: '《自豪与勇气》', performers: '罗文浩' },
        { num: 20, icon: '📜', type: '诗歌朗诵', title: '《将进酒》', performers: '杜雨桐' },
        { num: 21, icon: '🎵', type: '歌曲', title: '《如愿》', performers: '汪梓辰' },
        { num: 22, icon: '✈️', type: '讲故事', title: '《全美 1549》', performers: '魏源骏' },
        { num: 23, icon: '🥁', type: '非洲鼓', title: '《中华少年》', performers: '孙唯馨、熊宣贻' },
        { num: 24, icon: '🎉', type: '歌曲', title: '《新年好》', performers: '冯墨箖、王悦诚' }
      ]
    }
  ];

  const STORAGE_KEY_SONG = 'zhuchi_35_song_name';
  const DEFAULT_SONG = '【待填：歌曲名】';

  const state = {
    slideIndex: 0,
    direction: 'next',
    songName: DEFAULT_SONG
  };

  let slides = [];

  function loadSong() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SONG);
      if (saved && saved.trim()) state.songName = saved.trim();
    } catch {
      // Ignore storage errors
    }
  }

  function saveSong() {
    try {
      localStorage.setItem(STORAGE_KEY_SONG, state.songName);
    } catch {
      // Ignore storage errors
    }
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function resolveTitleText(raw) {
    if (!raw.includes('{{SONG_PLACEHOLDER}}')) return raw;
    return `《${state.songName}》`;
  }

  function formatProgramTitle(raw, editable = true) {
    if (!raw.includes('{{SONG_PLACEHOLDER}}')) return escHtml(raw);
    const safeSong = escHtml(state.songName);
    if (!editable) return `《<span class="editable-slot">${safeSong}</span>》`;
    return `《<span contenteditable="true" class="editable-slot" data-slot="song" title="点击直接修改歌曲名">${safeSong}</span>》`;
  }

  /* ---------- 精致 SVG 节日插画素材 ---------- */
  const BUNTING_SVG = `
    <svg class="ppt-bunting" viewBox="0 0 1200 56" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,6 Q600,32 1200,6" fill="none" stroke="#E0A96D" stroke-width="2.5" />
      <polygon points="48,9 94,13 68,46" fill="#FF5E62" />
      <polygon points="154,14 202,17 174,50" fill="#FFD166" />
      <polygon points="274,19 322,22 294,53" fill="#2EC4B6" />
      <polygon points="396,23 444,24 416,54" fill="#FF9F1C" />
      <polygon points="520,25 568,25 542,54" fill="#8B5CF6" />
      <polygon points="642,24 690,23 668,54" fill="#EC4899" />
      <polygon points="766,22 814,19 792,53" fill="#2EC4B6" />
      <polygon points="888,18 936,15 914,50" fill="#FFD166" />
      <polygon points="1008,14 1054,10 1034,47" fill="#FF5E62" />
      <polygon points="1116,9 1160,6 1140,42" fill="#FF9F1C" />
    </svg>`;

  function lanternSvg(side) {
    return `
      <svg class="ppt-lantern is-${side}" viewBox="0 0 72 112" aria-hidden="true">
        <defs>
          <radialGradient id="lg-${side}" cx="45%" cy="42%" r="60%">
            <stop offset="0%" stop-color="#FF8A65"/>
            <stop offset="55%" stop-color="#E53935"/>
            <stop offset="100%" stop-color="#B71C1C"/>
          </radialGradient>
        </defs>
        <line x1="36" y1="0" x2="36" y2="16" stroke="#B45309" stroke-width="2.5"/>
        <ellipse cx="36" cy="44" rx="34" ry="30" fill="#FFB74D" opacity="0.22"/>
        <rect x="22" y="14" width="28" height="6" rx="3" fill="#F59E0B"/>
        <ellipse cx="36" cy="44" rx="26" ry="25" fill="url(#lg-${side})"/>
        <path d="M36,19 C22,30 22,58 36,69" fill="none" stroke="#FCD34D" stroke-width="1.3" opacity="0.55"/>
        <path d="M36,19 C50,30 50,58 36,69" fill="none" stroke="#FCD34D" stroke-width="1.3" opacity="0.55"/>
        <ellipse cx="26" cy="36" rx="6" ry="11" fill="#FFFFFF" opacity="0.22" transform="rotate(-12 26 36)"/>
        <rect x="22" y="67" width="28" height="6" rx="3" fill="#F59E0B"/>
        <rect x="30" y="75" width="12" height="12" rx="2" fill="#F59E0B" transform="rotate(45 36 81)"/>
        <line x1="36" y1="88" x2="36" y2="108" stroke="#E53935" stroke-width="3" stroke-linecap="round"/>
        <line x1="32" y1="89" x2="30" y2="105" stroke="#F59E0B" stroke-width="2" stroke-linecap="round"/>
        <line x1="40" y1="89" x2="42" y2="105" stroke="#F59E0B" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
  }

  function balloonsSvg() {
    return `
      <svg class="ppt-balloon is-left" viewBox="0 0 60 110" aria-hidden="true">
        <path d="M30,58 Q24,78 32,106" fill="none" stroke="#E0A96D" stroke-width="2"/>
        <ellipse cx="30" cy="31" rx="22" ry="26" fill="#FF758F"/>
        <ellipse cx="22" cy="22" rx="6" ry="10" fill="#FFFFFF" opacity="0.35" transform="rotate(-16 22 22)"/>
        <polygon points="26,56 34,56 30,62" fill="#E11D48"/>
      </svg>
      <svg class="ppt-balloon is-right" viewBox="0 0 60 110" aria-hidden="true">
        <path d="M30,58 Q36,78 28,106" fill="none" stroke="#93C5FD" stroke-width="2"/>
        <ellipse cx="30" cy="31" rx="22" ry="26" fill="#60A5FA"/>
        <ellipse cx="22" cy="22" rx="6" ry="10" fill="#FFFFFF" opacity="0.35" transform="rotate(-16 22 22)"/>
        <polygon points="26,56 34,56 30,62" fill="#2563EB"/>
      </svg>`;
  }

  const MOTIFS = {
    firework: `
      <svg class="ppt-motif is-firework" viewBox="0 0 120 120" aria-hidden="true">
        <g stroke-linecap="round" stroke-width="4">
          <line x1="60" y1="14" x2="60" y2="34" stroke="#FF5E62"/>
          <line x1="60" y1="86" x2="60" y2="106" stroke="#FF9F1C"/>
          <line x1="14" y1="60" x2="34" y2="60" stroke="#FBBF24"/>
          <line x1="86" y1="60" x2="106" y2="60" stroke="#FF5E62"/>
          <line x1="27" y1="27" x2="41" y2="41" stroke="#F472B6"/>
          <line x1="79" y1="79" x2="93" y2="93" stroke="#FBBF24"/>
          <line x1="93" y1="27" x2="79" y2="41" stroke="#FF9F1C"/>
          <line x1="41" y1="79" x2="27" y2="93" stroke="#F472B6"/>
        </g>
        <circle cx="60" cy="60" r="8" fill="#FBBF24"/>
      </svg>`,
    rainbow: `
      <svg class="ppt-motif is-rainbow" viewBox="0 0 300 160" aria-hidden="true">
        <path d="M20,150 A130,130 0 0,1 280,150" fill="none" stroke="#FF6B6B" stroke-width="18" stroke-linecap="round"/>
        <path d="M40,150 A110,110 0 0,1 260,150" fill="none" stroke="#FFD166" stroke-width="18" stroke-linecap="round"/>
        <path d="M60,150 A90,90 0 0,1 240,150" fill="none" stroke="#4ECDC4" stroke-width="18" stroke-linecap="round"/>
        <path d="M80,150 A70,70 0 0,1 220,150" fill="none" stroke="#A78BFA" stroke-width="18" stroke-linecap="round"/>
      </svg>`,
    sun: `
      <svg class="ppt-motif is-sun" viewBox="0 0 120 120" aria-hidden="true">
        <g stroke="#FBBF24" stroke-width="7" stroke-linecap="round">
          <line x1="60" y1="10" x2="60" y2="24"/>
          <line x1="60" y1="96" x2="60" y2="110"/>
          <line x1="10" y1="60" x2="24" y2="60"/>
          <line x1="96" y1="60" x2="110" y2="60"/>
          <line x1="25" y1="25" x2="35" y2="35"/>
          <line x1="85" y1="85" x2="95" y2="95"/>
          <line x1="95" y1="25" x2="85" y2="35"/>
          <line x1="35" y1="85" x2="25" y2="95"/>
        </g>
        <circle cx="60" cy="60" r="28" fill="#FDE047"/>
      </svg>`,
    rocket: `
      <svg class="ppt-motif is-rocket" viewBox="0 0 140 120" aria-hidden="true">
        <path d="M10,108 Q50,90 88,52" fill="none" stroke="#A78BFA" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round"/>
        <g transform="translate(88 22) rotate(35)">
          <path d="M18,0 C32,14 34,36 28,50 L8,50 C2,36 4,14 18,0 Z" fill="#FFFFFF" stroke="#6D28D9" stroke-width="3"/>
          <circle cx="18" cy="24" r="6" fill="#60A5FA"/>
          <polygon points="8,40 -4,52 8,50" fill="#FF5E62"/>
          <polygon points="28,40 40,52 28,50" fill="#FF5E62"/>
          <path d="M12,50 Q18,68 24,50 Z" fill="#FBBF24"/>
        </g>
      </svg>`
  };

  function sparklesSvg(motif = '') {
    const showTopRightStar = motif !== 'firework' && motif !== 'sun';
    const showBottomLeftStar = motif !== 'rainbow';
    const showBottomRightStar = motif !== 'rocket';
    return `
      <svg class="ppt-sparkles" viewBox="0 0 1200 675" preserveAspectRatio="none" aria-hidden="true">
        <g fill="#FBBF24">
          <path class="tw" d="M128 164 l7 18 l18 7 l-18 7 l-7 18 l-7 -18 l-18 -7 l18 -7 z" />
          ${showTopRightStar ? '<path class="tw tw-2" d="M1072 178 l6 16 l16 6 l-16 6 l-6 16 l-6 -16 l-16 -6 l16 -6 z" />' : ''}
          ${showBottomLeftStar ? '<path class="tw tw-3" d="M174 510 l6 15 l15 6 l-15 6 l-6 15 l-6 -15 l-15 -6 l15 -6 z" />' : ''}
          ${showBottomRightStar ? '<path class="tw tw-4" d="M1028 492 l8 19 l19 8 l-19 8 l-8 19 l-8 -19 l-19 -8 l19 -8 z" />' : ''}
        </g>
        <g fill="#FB7185" opacity="0.62">
          <circle class="tw tw-2" cx="76" cy="322" r="7" />
          <circle class="tw tw-3" cx="1124" cy="352" r="8" />
          <circle class="tw" cx="212" cy="108" r="5.5" />
          <circle class="tw tw-4" cx="988" cy="116" r="6" />
        </g>
        <g fill="#38BDF8" opacity="0.62">
          <circle class="tw tw-4" cx="136" cy="408" r="5.5" />
          <circle class="tw" cx="1068" cy="276" r="6" />
          <circle class="tw tw-2" cx="242" cy="560" r="6" />
          <circle class="tw tw-3" cx="958" cy="554" r="5.5" />
        </g>
      </svg>`;
  }

  const CLOUD_BOTTOM_SVG = `
    <svg class="ppt-cloud-bottom" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,104 C110,48 210,126 330,82 C450,36 550,114 680,74 C800,36 900,116 1020,72 C1100,44 1150,78 1200,62 L1200,160 L0,160 Z" fill="rgba(255,255,255,0.52)" />
      <path d="M0,126 C140,86 260,144 410,108 C560,72 690,136 860,102 C1000,74 1110,120 1200,98 L1200,160 L0,160 Z" fill="rgba(255,255,255,0.45)" />
    </svg>`;

  function buildSlides() {
    const flat = CHAPTERS.flatMap((ch) => ch.programs);
    const list = [
      { kind: 'cover', label: '封面 · 新年文艺汇演', theme: 'theme-opening' },
      { kind: 'overview', label: '节目总览（上）', partLabel: '节目 1 — 13', cols: [CHAPTERS[0], CHAPTERS[1]], theme: 'theme-opening' },
      { kind: 'overview', label: '节目总览（下）', partLabel: '节目 14 — 24', cols: [CHAPTERS[2], CHAPTERS[3]], theme: 'theme-opening' }
    ];

    CHAPTERS.forEach((chapter, cIdx) => {
      list.push({
        kind: 'chapter',
        label: chapter.title,
        chapterNo: `CHAPTER 0${cIdx + 1}`,
        chapter,
        theme: chapter.theme
      });
      chapter.programs.forEach((prog) => {
        list.push({
          kind: 'program',
          label: `节目 ${prog.num} · ${resolveTitleText(prog.title)}`,
          chapter,
          prog,
          nextProg: flat[prog.num] || null,
          theme: chapter.theme
        });
      });
    });

    list.push({ kind: 'ending', label: '谢幕 · 新年快乐', theme: 'theme-ending' });
    return list;
  }

  function renderSlideHtml(slide, index, total, editable = true, animateClass = '') {
    const pageNum = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

    if (slide.kind === 'cover') {
      return `
        <article class="ppt-slide ${slide.theme} ${animateClass}">
          ${BUNTING_SVG}
          ${lanternSvg('left')}
          ${lanternSvg('right')}
          ${balloonsSvg()}
          ${sparklesSvg('cover')}
          ${CLOUD_BOTTOM_SVG}
          <div class="ppt-cover-body">
            <h2 class="cover-title">
              “辞旧迎新 展望未来”<br />
              新年文艺汇演
            </h2>
            <div class="cover-divider" aria-hidden="true"></div>
            <p class="cover-subtitle">
              三年级五班<br />
              2026 年 12 月 28 日
            </p>
            <div class="cover-hosts">
              <span class="cover-host-pill is-feng">☀️ 主持人：冯墨箖</span>
              <span class="cover-host-pill is-wang">⭐ 主持人：王悦诚</span>
            </div>
          </div>
          <div class="ppt-footer">
            <span>🎈 让我们用最热烈的掌声，迎接每一个精彩节目！</span>
            <span class="ppt-page-num">${pageNum}</span>
          </div>
        </article>`;
    }

    if (slide.kind === 'overview') {
      const colsHtml = slide.cols
        .map(
          (ch) => `
          <div class="overview-col">
            <div class="overview-col-head"><span>${ch.icon}</span><span>${escHtml(ch.title)}</span></div>
            ${ch.programs
              .map(
                (p) => `
                <div class="overview-item">
                  <span class="overview-num">${String(p.num).padStart(2, '0')}</span>
                  <span class="overview-name">${p.icon} ${p.type === p.title || (p.type === '书法' && p.title === '书法展示') || (p.type === '魔术' && p.title === '魔术表演') ? formatProgramTitle(p.title, false) : `${escHtml(p.type)} · ${formatProgramTitle(p.title, false)}`}</span>
                  <span class="overview-who">${escHtml(p.performers)}</span>
                </div>`
              )
              .join('')}
          </div>`
        )
        .join('');

      return `
        <article class="ppt-slide ${slide.theme} ${animateClass}">
          <div class="ppt-topbar">
            <div class="ppt-topbar-left">
              <span class="ppt-topbar-icon">📋</span>
              <h2 class="ppt-topbar-title">新年汇演 · 节目总览</h2>
            </div>
            <span class="ppt-topbar-tag">${escHtml(slide.partLabel)}</span>
          </div>
          ${CLOUD_BOTTOM_SVG}
          <div class="overview-grid">${colsHtml}</div>
          <div class="ppt-footer">
            <span>3.5班“辞旧迎新 展望未来”新年汇演 · 2026年12月28日</span>
            <span class="ppt-page-num">${pageNum}</span>
          </div>
        </article>`;
    }

    if (slide.kind === 'chapter') {
      return `
        <article class="ppt-slide ${slide.theme} ${animateClass}">
          ${BUNTING_SVG}
          ${lanternSvg('left')}
          ${lanternSvg('right')}
          ${MOTIFS[slide.chapter.motif] || ''}
          ${sparklesSvg(slide.chapter.motif)}
          ${CLOUD_BOTTOM_SVG}
          <div class="chapter-body">
            <div class="medal-halo-wrap">
              <span class="medal-halo-ring" aria-hidden="true"></span>
              <div class="chapter-medal">${slide.chapter.icon}</div>
            </div>
            <div class="chapter-kicker">${escHtml(slide.chapterNo)}</div>
            <h2 class="chapter-title">${escHtml(slide.chapter.title)}</h2>
            <div class="chapter-range">${escHtml(slide.chapter.range)}</div>
            ${slide.chapter.roles ? `<div class="chapter-roles">🎤 ${escHtml(slide.chapter.roles)}</div>` : ''}
          </div>
          <div class="ppt-footer">
            <span>3.5班“辞旧迎新 展望未来”新年汇演</span>
            <span class="ppt-page-num">${pageNum}</span>
          </div>
        </article>`;
    }

    if (slide.kind === 'program') {
      const p = slide.prog;
      const nextText = slide.nextProg
        ? `下一个：<strong>${String(slide.nextProg.num).padStart(2, '0')} ${escHtml(resolveTitleText(slide.nextProg.title))}</strong>（${escHtml(slide.nextProg.performers)}）`
        : '本节目之后就是 <strong>全场大谢幕</strong>！';

      return `
        <article class="ppt-slide ${slide.theme} ${animateClass}">
          <div class="ppt-topbar">
            <div class="ppt-topbar-left">
              <span class="ppt-topbar-icon">${slide.chapter.icon}</span>
              <h2 class="ppt-topbar-title">${escHtml(slide.chapter.title)}</h2>
            </div>
            <span class="ppt-topbar-tag">3.5班新年汇演 · 2026.12.28</span>
          </div>
          ${MOTIFS[slide.chapter.motif] || ''}
          ${sparklesSvg(slide.chapter.motif)}
          ${CLOUD_BOTTOM_SVG}
          <div class="program-body">
            <div class="prog-num-row">
              <span class="prog-num-badge">✨ PROGRAM ${String(p.num).padStart(2, '0')}</span>
              <span class="prog-type-badge">${escHtml(p.type)}</span>
            </div>
            <div class="prog-medal-wrap">
              <span class="medal-halo-ring" aria-hidden="true"></span>
              <span class="prog-star is-left" aria-hidden="true">✨</span>
              <div class="prog-medal">${p.icon}</div>
              <span class="prog-star is-right" aria-hidden="true">🌟</span>
            </div>
            <h2 class="prog-title"><span class="ribbon-mark">${formatProgramTitle(p.title, editable)}</span></h2>
            <div class="prog-performers">
              <span class="prog-performers-label">⭐ 表演者</span>
              <span>${escHtml(p.performers)}</span>
            </div>
          </div>
          <div class="ppt-footer">
            <span class="ppt-next">${nextText}</span>
            <span class="ppt-page-num">${pageNum}</span>
          </div>
        </article>`;
    }

    return `
      <article class="ppt-slide ${slide.theme} ${animateClass}">
        ${BUNTING_SVG}
        ${lanternSvg('left')}
        ${lanternSvg('right')}
        ${balloonsSvg()}
        ${sparklesSvg('ending')}
        ${CLOUD_BOTTOM_SVG}
        <div class="chapter-body">
          <div class="ending-medals">
            <span class="ending-badge">🎊</span>
            <span class="ending-badge">✨</span>
            <span class="ending-badge">🎉</span>
          </div>
          <h2 class="ending-title">谢谢大家！新年快乐！</h2>
          <p class="ending-blessing">
            祝各位老师工作顺利、身体健康！<br />
            祝 3.5班 的同学们 2027 快乐成长、天天向上！
          </p>
        </div>
        <div class="ppt-footer">
          <span>🎈 掌声送给每一位勇敢上台的小演员！</span>
          <span class="ppt-page-num">${pageNum}</span>
        </div>
      </article>`;
  }

  function renderSlides() {
    if (state.slideIndex >= slides.length) state.slideIndex = Math.max(0, slides.length - 1);
    const current = slides[state.slideIndex];
    const stage = document.getElementById('slideStage');
    const anim = state.direction === 'prev' ? 'enter-prev' : 'enter-next';
    stage.innerHTML = renderSlideHtml(current, state.slideIndex, slides.length, true, anim);
    bindEditableSong(stage);

    document.getElementById('slideCounter').textContent = `${state.slideIndex + 1} / ${slides.length}`;
    document.getElementById('fsCounter').textContent = `${String(state.slideIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    document.getElementById('slideTitlePreview').textContent = current.label;
    document.getElementById('progressBar').style.width = `${((state.slideIndex + 1) / slides.length) * 100}%`;

    document.getElementById('prevSlideBtn').disabled = state.slideIndex === 0;
    document.getElementById('nextSlideBtn').disabled = state.slideIndex >= slides.length - 1;
    document.getElementById('fsPrevBtn').disabled = state.slideIndex === 0;
    document.getElementById('fsNextBtn').disabled = state.slideIndex >= slides.length - 1;

    const dots = document.getElementById('slideDots');
    dots.innerHTML = slides
      .map((s, i) => {
        const cls = ['slide-dot'];
        if (s.kind === 'chapter' || s.kind === 'cover' || s.kind === 'ending') cls.push('is-chapter');
        if (i === state.slideIndex) cls.push('is-active');
        const label =
          s.kind === 'program'
            ? String(s.prog.num)
            : s.kind === 'cover'
              ? '封'
              : s.kind === 'overview'
                ? '目'
                : s.kind === 'ending'
                  ? '终'
                  : s.chapter.icon;
        return `<button type="button" class="${cls.join(' ')}" data-slide="${i}" title="${escHtml(s.label)}">${label}</button>`;
      })
      .join('');
    dots.querySelectorAll('.slide-dot').forEach((btn) => {
      btn.addEventListener('click', () => goSlide(Number(btn.dataset.slide)));
    });
  }

  function renderPrintDeck() {
    const deck = document.getElementById('printDeck');
    deck.innerHTML = slides
      .map((s, i) => `<div class="print-sheet-1">${renderSlideHtml(s, i, slides.length, false, '')}</div>`)
      .join('');
  }

  function renderToc() {
    const list = document.getElementById('tocList');
    list.innerHTML = slides
      .map(
        (s, i) => `
        <button type="button" class="toc-item${i === state.slideIndex ? ' is-active' : ''}" data-slide="${i}">
          <span class="toc-num">${String(i + 1).padStart(2, '0')}</span>
          <span>${escHtml(s.label)}</span>
        </button>`
      )
      .join('');
    list.querySelectorAll('.toc-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        goSlide(Number(btn.dataset.slide));
        document.getElementById('tocDialog').close();
      });
    });
  }

  function bindEditableSong(root) {
    root.querySelectorAll('.editable-slot[data-slot="song"]').forEach((slot) => {
      slot.addEventListener('input', (e) => {
        state.songName = (e.target.textContent || '').trim() || DEFAULT_SONG;
        saveSong();
      });
      slot.addEventListener('blur', (e) => {
        state.songName = (e.target.textContent || '').trim() || DEFAULT_SONG;
        e.target.textContent = state.songName;
        saveSong();
        slides = buildSlides();
        renderPrintDeck();
      });
      slot.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          e.target.blur();
        }
      });
    });
  }

  function goSlide(idx) {
    const next = Math.max(0, Math.min(slides.length - 1, idx));
    if (next === state.slideIndex) return;
    state.direction = next < state.slideIndex ? 'prev' : 'next';
    state.slideIndex = next;
    renderSlides();
    if (slides[state.slideIndex]?.kind === 'ending') launchFireworksAndConfetti();
    else if (slides[state.slideIndex]?.kind === 'chapter') launchConfettiBurst(0.65);
  }

  function toggleFullscreen() {
    const stageWrap = document.getElementById('slideStageWrap');
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (stageWrap.requestFullscreen) {
      stageWrap.requestFullscreen().catch(() => {});
    }
  }

  /* ---------- 现场大屏氛围粒子：烟花绽放 + 飘落彩带 ---------- */
  const fxCanvas = document.getElementById('fxCanvas');
  const fxCtx = fxCanvas ? fxCanvas.getContext('2d') : null;
  let particles = [];
  let fxRaf = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLORS = ['#FF5E62', '#FFD166', '#2EC4B6', '#60A5FA', '#A78BFA', '#F472B6', '#FF9F1C'];

  function sizeCanvas() {
    if (!fxCanvas) return;
    const rect = fxCanvas.getBoundingClientRect();
    if (rect.width && rect.height && (fxCanvas.width !== rect.width || fxCanvas.height !== rect.height)) {
      fxCanvas.width = rect.width;
      fxCanvas.height = rect.height;
    }
  }

  function startFxLoop() {
    if (fxRaf || !fxCtx || reducedMotion) return;
    const tick = () => {
      sizeCanvas();
      fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
      const next = [];
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.kind === 'spark') {
          p.vy += 0.08;
          p.vx *= 0.96;
          p.vy *= 0.96;
          p.life -= 0.02;
        } else {
          p.vy += 0.12;
          p.vx *= 0.99;
          p.rot += p.vr;
          if (p.y > fxCanvas.height * 0.72) p.life -= 0.025;
        }
        if (p.life > 0 && p.y < fxCanvas.height + 30) {
          next.push(p);
          fxCtx.save();
          fxCtx.globalAlpha = Math.max(0, p.life);
          fxCtx.fillStyle = p.color;
          if (p.kind === 'spark') {
            fxCtx.beginPath();
            fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            fxCtx.fill();
          } else {
            fxCtx.translate(p.x, p.y);
            fxCtx.rotate(p.rot);
            fxCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          }
          fxCtx.restore();
        }
      }
      particles = next;
      if (particles.length) {
        fxRaf = requestAnimationFrame(tick);
      } else {
        fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
        fxRaf = null;
      }
    };
    fxRaf = requestAnimationFrame(tick);
  }

  function launchConfettiBurst(scale = 1) {
    if (reducedMotion || !fxCanvas) return;
    sizeCanvas();
    const count = Math.round(90 * scale);
    for (let i = 0; i < count; i++) {
      particles.push({
        kind: 'confetti',
        x: fxCanvas.width * (0.12 + Math.random() * 0.76),
        y: fxCanvas.height * 0.08 - Math.random() * 30,
        vx: (Math.random() - 0.5) * 9,
        vy: 1.5 + Math.random() * 4.5,
        size: 7 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.28,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        life: 1
      });
    }
    startFxLoop();
  }

  function launchFirework(cx, cy) {
    if (reducedMotion || !fxCanvas) return;
    sizeCanvas();
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    for (let i = 0; i < 36; i++) {
      const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.1;
      const speed = 2.6 + Math.random() * 4.2;
      particles.push({
        kind: 'spark',
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 3 + Math.random() * 3,
        color: i % 3 === 0 ? '#FFFFFF' : color,
        life: 1
      });
    }
    startFxLoop();
  }

  function launchFireworksAndConfetti() {
    if (reducedMotion || !fxCanvas) return;
    sizeCanvas();
    launchConfettiBurst(1.1);
    launchFirework(fxCanvas.width * 0.24, fxCanvas.height * 0.28);
    setTimeout(() => launchFirework(fxCanvas.width * 0.76, fxCanvas.height * 0.26), 220);
    setTimeout(() => launchFirework(fxCanvas.width * 0.5, fxCanvas.height * 0.2), 460);
  }

  function init() {
    loadSong();
    slides = buildSlides();
    renderSlides();
    renderPrintDeck();

    // 封面首次进入时放一小波欢迎彩带
    setTimeout(() => launchConfettiBurst(0.6), 350);

    document.getElementById('prevSlideBtn').addEventListener('click', () => goSlide(state.slideIndex - 1));
    document.getElementById('nextSlideBtn').addEventListener('click', () => goSlide(state.slideIndex + 1));
    document.getElementById('fsPrevBtn').addEventListener('click', () => goSlide(state.slideIndex - 1));
    document.getElementById('fsNextBtn').addEventListener('click', () => goSlide(state.slideIndex + 1));
    document.getElementById('fsExitBtn').addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    });

    document.getElementById('fullscreenBtn').addEventListener('click', toggleFullscreen);
    const confettiBtn = document.getElementById('confettiBtn');
    if (confettiBtn) confettiBtn.addEventListener('click', launchFireworksAndConfetti);
    document.getElementById('fsConfettiBtn').addEventListener('click', launchFireworksAndConfetti);

    const dialog = document.getElementById('tocDialog');
    const openToc = () => {
      renderToc();
      dialog.showModal();
    };
    document.getElementById('menuBtn').addEventListener('click', openToc);
    document.getElementById('fsTocBtn').addEventListener('click', openToc);
    document.getElementById('closeTocBtn').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });

    const exportBtn = document.getElementById('exportPptxBtn');
    if (exportBtn) {
      exportBtn.addEventListener('click', async () => {
        if (exportBtn.disabled || typeof window.exportProgramPptx !== 'function') return;
        const origText = exportBtn.textContent;
        exportBtn.disabled = true;
        exportBtn.textContent = '⏳ 正在生成 PPTX...';
        try {
          slides = buildSlides();
          await window.exportProgramPptx({ slides, resolveTitleText });
        } catch (err) {
          console.error('PPTX export failed:', err);
          alert('导出失败，请刷新页面重试。');
        } finally {
          exportBtn.disabled = false;
          exportBtn.textContent = origText;
        }
      });
    }

    window.addEventListener('beforeprint', () => {
      slides = buildSlides();
      renderPrintDeck();
    });

    document.addEventListener('keydown', (e) => {
      if (e.target && e.target.isContentEditable) return;
      if (dialog.open) return;
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'c' || e.key === 'C') {
        launchFireworksAndConfetti();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        openToc();
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goSlide(state.slideIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goSlide(state.slideIndex - 1);
      }
    });
  }

  init();
})();
