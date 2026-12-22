(() => {
  'use strict';

  /**
   * 3.5班“辞旧迎新 展望未来”元旦汇演完整节目单（共 22 个节目）
   * 与 ../app.js 主持词完全一致，第 20 个节目歌名共享同一个 localStorage key。
   */
  const CHAPTERS = [
    {
      id: 'ch1',
      icon: '🏮',
      title: '第一篇章：欢聚迎新',
      range: '节目 1 — 5',
      theme: 'theme-ch1',
      programs: [
        { num: 1, icon: '🎋', type: '竹笛独奏', title: '《祝福祖国》', performers: '蔡羚熙' },
        { num: 2, icon: '🕺', type: '酷炫街舞', title: '《Radio》', performers: '王墨丹' },
        { num: 3, icon: '🌼', type: '歌曲', title: '《萱草花》', performers: '胡伈怡' },
        { num: 4, icon: '🔥', type: '古筝演奏', title: '《就是哪吒》', performers: '赖沛曦' },
        { num: 5, icon: '🖌️', type: '书法展示', title: '书法展示', performers: '秦玥卿、秦玥乔' }
      ]
    },
    {
      id: 'ch2',
      icon: '🌈',
      title: '第二篇章：童心筑梦',
      range: '节目 6 — 11',
      theme: 'theme-ch2',
      programs: [
        { num: 6, icon: '🌟', type: '歌曲', title: '《我的未来不是梦》', performers: '徐滋远' },
        { num: 7, icon: '☀️', type: '歌曲', title: '《小城夏天》', performers: '文若汐' },
        { num: 8, icon: '🌸', type: '歌曲', title: '《最美的花》', performers: '涂锦怡、蒋雨欣' },
        { num: 9, icon: '📅', type: '诗歌朗诵', title: '《新年，你好》', performers: '颜子诚' },
        { num: 10, icon: '❄️', type: '舞蹈', title: '《半生雪》', performers: '张欣瑜、秦艺桐' },
        { num: 11, icon: '🎶', type: '长笛演奏', title: '《就是哪吒》', performers: '谢子萱、吴宛霏' }
      ]
    },
    {
      id: 'ch3',
      icon: '🌱',
      title: '第三篇章：快乐成长',
      range: '节目 12 — 17',
      theme: 'theme-ch3',
      programs: [
        { num: 12, icon: '📖', type: '讲故事', title: '《难忘的关心》', performers: '邓乔恩' },
        { num: 13, icon: '🎵', type: '歌曲', title: '《如愿》', performers: '汪梓辰' },
        { num: 14, icon: '⚡', type: '爵士舞', title: '《NEON》', performers: '蔺千贻' },
        { num: 15, icon: '🎹', type: '口风琴演奏', title: '《玛丽有只小羊》', performers: '张靖哲' },
        { num: 16, icon: '🎷', type: '萨克斯演奏', title: '《自豪与勇气》', performers: '罗文浩' },
        { num: 17, icon: '📜', type: '背诵古诗', title: '《将进酒》', performers: '杜雨桐' }
      ]
    },
    {
      id: 'ch4',
      icon: '🚀',
      title: '第四篇章：携手向未来',
      range: '节目 18 — 22',
      theme: 'theme-ch4',
      programs: [
        { num: 18, icon: '🌲', type: '古诗朗诵', title: '《松树》', performers: '吴承航' },
        { num: 19, icon: '✈️', type: '讲故事', title: '《全美1549》', performers: '魏源骏' },
        { num: 20, icon: '🎤', type: '歌曲', title: '{{SONG_PLACEHOLDER}}', performers: '谢子萱、吴宛霏' },
        { num: 21, icon: '🎩', type: '魔术表演', title: '神秘魔术', performers: '王语琛' },
        { num: 22, icon: '🎆', type: '大合唱', title: '《新年好》', performers: '全体同学' }
      ]
    }
  ];

  // 与 ../app.js 共享同一个歌曲名缓存 key
  const STORAGE_KEY_SONG = 'zhuchi_35_song_name';
  const DEFAULT_SONG = '【待填：歌曲名】';

  const state = {
    view: 'slides', // 'slides' | 'list'
    printLayout: 'ppt-1', // 'ppt-1' | 'list'
    slideIndex: 0,
    songName: DEFAULT_SONG
  };

  let slides = [];
  const programSlideMap = new Map();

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

  const BUNTING_SVG = `
    <svg class="ppt-bunting" viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,4 Q400,22 800,4" fill="none" stroke="#E5B98A" stroke-width="2" />
      <polygon points="40,6 70,9 53,30" fill="#FF6B6B" />
      <polygon points="120,10 152,12 135,34" fill="#FFD166" />
      <polygon points="205,13 237,15 220,36" fill="#4ECDC4" />
      <polygon points="295,15 327,16 310,37" fill="#FF9F1C" />
      <polygon points="385,16 417,16 401,37" fill="#8B5CF6" />
      <polygon points="473,15 505,14 489,36" fill="#FF6B6B" />
      <polygon points="563,13 595,11 579,34" fill="#4ECDC4" />
      <polygon points="648,10 680,8 665,31" fill="#FFD166" />
      <polygon points="730,6 760,4 747,26" fill="#FF9F1C" />
    </svg>`;

  const LANTERNS_SVG = `
    <svg class="ppt-lantern is-left" viewBox="0 0 44 64" aria-hidden="true">
      <line x1="22" y1="0" x2="22" y2="10" stroke="#B45309" stroke-width="2" />
      <rect x="14" y="9" width="16" height="4" rx="2" fill="#F59E0B" />
      <ellipse cx="22" cy="28" rx="16" ry="15" fill="#E11D48" />
      <ellipse cx="22" cy="28" rx="9" ry="14" fill="#FB7185" opacity="0.35" />
      <rect x="14" y="42" width="16" height="4" rx="2" fill="#F59E0B" />
      <line x1="22" y1="46" x2="22" y2="60" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round" />
    </svg>
    <svg class="ppt-lantern is-right" viewBox="0 0 44 64" aria-hidden="true">
      <line x1="22" y1="0" x2="22" y2="10" stroke="#B45309" stroke-width="2" />
      <rect x="14" y="9" width="16" height="4" rx="2" fill="#F59E0B" />
      <ellipse cx="22" cy="28" rx="16" ry="15" fill="#E11D48" />
      <ellipse cx="22" cy="28" rx="9" ry="14" fill="#FB7185" opacity="0.35" />
      <rect x="14" y="42" width="16" height="4" rx="2" fill="#F59E0B" />
      <line x1="22" y1="46" x2="22" y2="60" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round" />
    </svg>`;

  function buildSlides() {
    programSlideMap.clear();
    const flatPrograms = CHAPTERS.flatMap((ch) => ch.programs);
    const list = [
      { kind: 'cover', label: '封面', theme: 'theme-opening' },
      { kind: 'overview', label: '节目总览（上）', partLabel: '节目 1 — 11', cols: [CHAPTERS[0], CHAPTERS[1]], theme: 'theme-opening' },
      { kind: 'overview', label: '节目总览（下）', partLabel: '节目 12 — 22', cols: [CHAPTERS[2], CHAPTERS[3]], theme: 'theme-opening' }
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
        const nextProg = flatPrograms[prog.num] || null; // prog.num is 1-based
        programSlideMap.set(prog.num, list.length);
        list.push({
          kind: 'program',
          label: `节目 ${prog.num} · ${resolveTitleText(prog.title)}`,
          chapter,
          prog,
          nextProg,
          theme: chapter.theme
        });
      });
    });

    list.push({ kind: 'ending', label: '圆满落幕 · 新年快乐', theme: 'theme-ending' });
    return list;
  }

  const SPARKLES_SVG = `
    <svg class="ppt-sparkles" viewBox="0 0 1200 675" preserveAspectRatio="none" aria-hidden="true">
      <g fill="#FBBF24" opacity="0.85">
        <path d="M120 140 l6 16 l16 6 l-16 6 l-6 16 l-6 -16 l-16 -6 l16 -6 z" />
        <path d="M1085 160 l5 14 l14 5 l-14 5 l-5 14 l-5 -14 l-14 -5 l14 -5 z" />
        <path d="M180 510 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5 l12 -5 z" />
        <path d="M1030 485 l7 17 l17 7 l-17 7 l-7 17 l-7 -17 l-17 -7 l17 -7 z" />
      </g>
      <g fill="#FB7185" opacity="0.65">
        <circle cx="95" cy="320" r="8" />
        <circle cx="1110" cy="350" r="9" />
        <circle cx="290" cy="110" r="6" />
        <circle cx="910" cy="120" r="7" />
      </g>
      <g fill="#38BDF8" opacity="0.65">
        <circle cx="145" cy="420" r="6" />
        <circle cx="1065" cy="270" r="7" />
        <circle cx="330" cy="545" r="7" />
        <circle cx="880" cy="540" r="6" />
      </g>
    </svg>`;

  const CLOUD_BOTTOM_SVG = `
    <svg class="ppt-cloud-bottom" viewBox="0 0 1200 150" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,95 C100,45 190,115 310,75 C430,35 520,105 650,70 C780,35 880,110 1010,68 C1100,38 1150,75 1200,58 L1200,150 L0,150 Z" fill="rgba(255,255,255,0.55)" />
    </svg>`;

  function renderSlideHtml(slide, index, total, editable = true) {
    const pageNum = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

    if (slide.kind === 'cover') {
      return `
        <article class="ppt-slide ${slide.theme}">
          ${BUNTING_SVG}
          ${LANTERNS_SVG}
          ${SPARKLES_SVG}
          ${CLOUD_BOTTOM_SVG}
          <div class="ppt-cover-body">
            <div class="cover-badge">🏮 2027 喜迎新年 · 现场大屏节目单 ✨</div>
            <h2 class="cover-title">
              3.5班“辞旧迎新 展望未来”<br />
              <span class="cover-title-ribbon">元旦文艺汇演</span>
            </h2>
            <p class="cover-subtitle">2026年12月28日 &nbsp;·&nbsp; 共 4 大篇章 · 22 个精彩节目</p>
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
                  <span class="overview-name">${p.icon} ${p.type === p.title ? formatProgramTitle(p.title, false) : `${escHtml(p.type)} · ${formatProgramTitle(p.title, false)}`}</span>
                  <span class="overview-who">${escHtml(p.performers)}</span>
                </div>`
              )
              .join('')}
          </div>`
        )
        .join('');

      return `
        <article class="ppt-slide ${slide.theme}">
          <div class="ppt-topbar">
            <div class="ppt-topbar-left">
              <span class="ppt-topbar-icon">📋</span>
              <h2 class="ppt-topbar-title">3.5班元旦汇演 · 节目总览</h2>
            </div>
            <span class="ppt-topbar-tag">${escHtml(slide.partLabel)}</span>
          </div>
          <div class="overview-grid">${colsHtml}</div>
          <div class="ppt-footer">
            <span>3.5班“辞旧迎新 展望未来”元旦汇演 · 2026年12月28日</span>
            <span class="ppt-page-num">${pageNum}</span>
          </div>
        </article>`;
    }

    if (slide.kind === 'chapter') {
      return `
        <article class="ppt-slide ${slide.theme}">
          ${BUNTING_SVG}
          ${LANTERNS_SVG}
          ${SPARKLES_SVG}
          ${CLOUD_BOTTOM_SVG}
          <div class="chapter-body">
            <div class="chapter-medal">${slide.chapter.icon}</div>
            <div class="chapter-kicker">${escHtml(slide.chapterNo)}</div>
            <h2 class="chapter-title">${escHtml(slide.chapter.title)}</h2>
            <div class="chapter-range">${escHtml(slide.chapter.range)}</div>
          </div>
          <div class="ppt-footer">
            <span>3.5班“辞旧迎新 展望未来”元旦汇演</span>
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
        <article class="ppt-slide ${slide.theme}">
          <div class="ppt-topbar">
            <div class="ppt-topbar-left">
              <span class="ppt-topbar-icon">${slide.chapter.icon}</span>
              <h2 class="ppt-topbar-title">${escHtml(slide.chapter.title)}</h2>
            </div>
            <span class="ppt-topbar-tag">3.5班元旦汇演 · 2026.12.28</span>
          </div>
          ${SPARKLES_SVG}
          ${CLOUD_BOTTOM_SVG}
          <div class="program-body">
            <div class="prog-num-row">
              <span class="prog-num-badge">✨ PROGRAM ${String(p.num).padStart(2, '0')}</span>
              <span class="prog-type-badge">${escHtml(p.type)}</span>
            </div>
            <div class="prog-medal-wrap">
              <span class="prog-star is-left" aria-hidden="true">✨</span>
              <div class="prog-medal">${p.icon}</div>
              <span class="prog-star is-right" aria-hidden="true">🌟</span>
            </div>
            <h2 class="prog-title"><span class="prog-title-ribbon">${formatProgramTitle(p.title, editable)}</span></h2>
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
      <article class="ppt-slide ${slide.theme}">
        ${BUNTING_SVG}
        ${LANTERNS_SVG}
        ${SPARKLES_SVG}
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
          <div class="chapter-range">3.5班“辞旧迎新 展望未来”元旦汇演 · 圆满落幕</div>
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
    stage.innerHTML = renderSlideHtml(current, state.slideIndex, slides.length, true);
    bindEditableSong(stage);

    const counter = `${state.slideIndex + 1} / ${slides.length}`;
    document.getElementById('slideCounter').textContent = counter;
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
        const label = s.kind === 'program' ? String(s.prog.num) : s.kind === 'cover' ? '封' : s.kind === 'overview' ? '目' : s.kind === 'ending' ? '终' : s.chapter.icon;
        return `<button type="button" class="${cls.join(' ')}" data-slide="${i}" title="${escHtml(s.label)}">${label}</button>`;
      })
      .join('');

    dots.querySelectorAll('.slide-dot').forEach((btn) => {
      btn.addEventListener('click', () => goSlide(Number(btn.dataset.slide)));
    });
  }

  function renderList() {
    const container = document.getElementById('listContainer');
    container.innerHTML = CHAPTERS.map(
      (ch) => `
      <section class="list-chapter ${ch.theme}">
        <div class="list-chapter-head">
          <span>${ch.icon} ${escHtml(ch.title)}</span>
          <span>${escHtml(ch.range)}</span>
        </div>
        <table class="list-table">
          <tbody>
            ${ch.programs
              .map(
                (p) => `
                <tr class="list-row" data-prog="${p.num}">
                  <td class="list-cell list-cell-num">${String(p.num).padStart(2, '0')}</td>
                  <td class="list-cell list-cell-type">${p.icon} ${escHtml(p.type)}</td>
                  <td class="list-cell list-cell-title">${formatProgramTitle(p.title, false)}</td>
                  <td class="list-cell list-cell-who">${escHtml(p.performers)}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </section>`
    ).join('');

    container.querySelectorAll('.list-row[data-prog]').forEach((row) => {
      row.addEventListener('click', () => {
        const target = programSlideMap.get(Number(row.dataset.prog)) ?? 0;
        state.view = 'slides';
        state.slideIndex = target;
        syncView();
        renderSlides();
      });
    });
  }

  function renderPrintDeck() {
    const deck = document.getElementById('printDeck');
    const styleTag = document.getElementById('dynamicPageStyle');

    document.body.classList.remove('print-ppt-1', 'print-list');
    document.body.classList.add(`print-${state.printLayout}`);

    if (state.printLayout === 'list') {
      styleTag.textContent = '@page { size: A4 portrait; margin: 12mm; }';
      deck.innerHTML = '';
      return;
    }

    styleTag.textContent = '@page { size: A4 landscape; margin: 10mm; }';
    deck.innerHTML = slides
      .map((s, i) => `<div class="print-sheet-1">${renderSlideHtml(s, i, slides.length, false)}</div>`)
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
        state.view = 'slides';
        syncView();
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
        renderList();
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

  function syncView() {
    document.body.classList.toggle('view-slides', state.view === 'slides');
    document.body.classList.toggle('view-list', state.view === 'list');
    document.getElementById('slidesView').hidden = state.view !== 'slides';
    document.getElementById('listView').hidden = state.view !== 'list';
    document.querySelectorAll('.view-tabs .seg-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === state.view);
    });
  }

  function goSlide(idx) {
    const next = Math.max(0, Math.min(slides.length - 1, idx));
    if (next === state.slideIndex) return;
    state.slideIndex = next;
    renderSlides();
    if (slides[state.slideIndex]?.kind === 'ending') launchConfetti();
  }

  function toggleFullscreen() {
    const stageWrap = document.getElementById('slideStageWrap');
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (stageWrap.requestFullscreen) {
      state.view = 'slides';
      syncView();
      renderSlides();
      stageWrap.requestFullscreen().catch(() => {});
    }
  }

  /* 轻量的本地彩带庆祝动效（零第三方库，纯 Canvas） */
  let confettiFrame = null;
  function launchConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    canvas.width = rect.width;
    canvas.height = rect.height;

    const colors = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899'];
    const pieces = Array.from({ length: 90 }, () => ({
      x: canvas.width * (0.15 + Math.random() * 0.7),
      y: canvas.height * 0.12 - Math.random() * 40,
      vx: (Math.random() - 0.5) * 8,
      vy: 2 + Math.random() * 4.5,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));

    if (confettiFrame) cancelAnimationFrame(confettiFrame);
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.11;
        p.vx *= 0.99;
        p.rot += p.vr;
        if (p.y > canvas.height * 0.78) p.life -= 0.03;
        if (p.life > 0 && p.y < canvas.height + 20) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          ctx.restore();
        }
      }
      if (alive) confettiFrame = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    tick();
  }

  function init() {
    loadSong();
    slides = buildSlides();
    syncView();
    renderSlides();
    renderList();
    renderPrintDeck();

    document.querySelectorAll('.view-tabs .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.view = btn.dataset.view;
        syncView();
      });
    });

    document.getElementById('prevSlideBtn').addEventListener('click', () => goSlide(state.slideIndex - 1));
    document.getElementById('nextSlideBtn').addEventListener('click', () => goSlide(state.slideIndex + 1));
    document.getElementById('fsPrevBtn').addEventListener('click', () => goSlide(state.slideIndex - 1));
    document.getElementById('fsNextBtn').addEventListener('click', () => goSlide(state.slideIndex + 1));
    document.getElementById('fsExitBtn').addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    });

    document.getElementById('fullscreenBtn').addEventListener('click', toggleFullscreen);
    document.getElementById('confettiBtn').addEventListener('click', launchConfetti);
    document.getElementById('fsConfettiBtn').addEventListener('click', launchConfetti);

    const dialog = document.getElementById('tocDialog');
    document.getElementById('menuBtn').addEventListener('click', () => {
      renderToc();
      dialog.showModal();
    });
    document.getElementById('closeTocBtn').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });

    document.getElementById('printLayout').addEventListener('change', (e) => {
      state.printLayout = e.target.value;
      renderPrintDeck();
    });
    document.getElementById('printBtn').addEventListener('click', () => {
      slides = buildSlides();
      renderPrintDeck();
      window.print();
    });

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
        return;
      }
      if (e.key === 'c' || e.key === 'C') {
        launchConfetti();
        return;
      }
      if (state.view !== 'slides') return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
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
