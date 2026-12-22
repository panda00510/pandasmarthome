(() => {
  'use strict';

  /**
   * 3.5班“辞旧迎新 展望未来”元旦汇演完整主持词数据
   * 严格保持原稿全部名字、节目与台词一致。
   * speaker: 'feng' (冯墨箖) | 'wang' (王悦诚) | 'both' (合)
   */
  const SCRIPT_DATA = [
    {
      id: 'opening',
      icon: '🎉',
      title: '【开场】',
      subtitle: '欢聚一堂 · 拉开序幕',
      theme: 'theme-opening',
      lines: [
        { speaker: 'feng', tone: '精神饱满，微笑', text: '尊敬的各位老师——' },
        { speaker: 'wang', tone: '活泼响亮', text: '亲爱的同学们——' },
        { speaker: 'both', text: '大家好！' },
        { speaker: 'feng', text: '听，新年的钟声快要敲响啦！' },
        { speaker: 'wang', text: '看，咱们3.5班的教室里张灯结彩，多热闹呀！' },
        { speaker: 'feng', text: '过去的一年，我们在课堂上举手发言，在操场上奔跑欢笑，学到了好多新本领。' },
        { speaker: 'wang', text: '新的一年，我们即将迎来“辞旧迎新，展望未来”的元旦大联欢！' },
        { speaker: 'feng', text: '今天，同学们准备了唱歌、跳舞、乐器、朗诵、讲故事，还有超神秘的魔术！' },
        { speaker: 'wang', toneAfter: '引导鼓掌', text: '大家准备好了吗？让我听听你们的掌声！' },
        { speaker: 'feng', text: '3.5班元旦汇演——' },
        { speaker: 'both', text: '现在开始！' }
      ]
    },
    {
      id: 'ch1',
      icon: '🏮',
      title: '【第一篇章：欢聚迎新】',
      subtitle: '节目 1—5',
      theme: 'theme-ch1',
      lines: [
        { speaker: 'feng', text: '首先进入第一篇章——欢聚迎新！' },
        { speaker: 'wang', text: '过新年，当然要送出最美的祝福。大家听，清脆的笛声响起来啦！' },
        { speaker: 'feng', tag: '🎋 节目1 · 竹笛', text: '请欣赏竹笛独奏《祝福祖国》，表演者：蔡羚熙！' },
        { speaker: 'wang', text: '悠扬的笛声刚停，下面马上要切换成“动感频道”！' },
        { speaker: 'feng', tag: '🕺 节目2 · 街舞', text: '快跟着节奏动起来，有请王墨丹带来酷炫街舞《Radio》！' },
        { speaker: 'wang', tone: '放柔声音', text: '跳完酷酷的舞，我们听一首温暖的歌。你知道吗？《萱草花》是专门唱给妈妈的歌。' },
        { speaker: 'feng', tag: '🌼 节目3 · 歌曲', text: '请欣赏歌曲《萱草花》，表演者：胡伈怡。大家一起静静聆听吧。' },
        { speaker: 'wang', tone: '兴奋', text: '接下来这位厉害的角色，大家都认识！他脚踩风火轮，勇敢又有本领！他是谁？' },
        { speaker: 'feng', tag: '🔥 节目4 · 古筝', tone: '和观众互动', text: '对，就是哪吒！请欣赏古筝演奏《就是哪吒》，表演者：赖沛曦！' },
        { speaker: 'wang', text: '古筝弹得真有气势！一笔一画写好中国字，也是咱们中国娃的真本事。' },
        { speaker: 'feng', tag: '🖌️ 节目5 · 书法', text: '请大家安静下来，一起欣赏秦玥卿、秦玥乔带来的书法展示，掌声送给她们！' },
        { speaker: 'wang', text: '哇，笛声、街舞、古筝还有漂亮的毛笔字，第一篇章真是太精彩了！' },
        { speaker: 'feng', text: '接下来，让我们插上想象的翅膀，进入第二篇章——童心筑梦！' }
      ]
    },
    {
      id: 'ch2',
      icon: '🌈',
      title: '【第二篇章：童心筑梦】',
      subtitle: '节目 6—11',
      theme: 'theme-ch2',
      lines: [
        { speaker: 'wang', text: '同学们，你们心里的梦想是什么呀？不管是什么，只要努力，就一定能实现！' },
        { speaker: 'feng', tag: '🌟 节目6 · 梦想', text: '请欣赏歌曲《我的未来不是梦》，表演者：徐滋远！' },
        { speaker: 'wang', text: '冬天虽然冷冷的，但歌声能把我们带回阳光明媚的夏天。' },
        { speaker: 'feng', tag: '☀️ 节目7 · 夏天', text: '让我们吹着清爽的微风，欣赏文若汐带来的歌曲《小城夏天》！' },
        { speaker: 'wang', text: '在老师和爸爸妈妈的关心下，我们就像一朵朵向阳生长的小花。' },
        { speaker: 'feng', tag: '🌸 节目8 · 歌曲', text: '下面请涂锦怡、蒋雨欣为我们唱响《最美的花》，掌声欢迎！' },
        { speaker: 'wang', text: '2027年就要来啦，我们一起大声跟它打个招呼吧！' },
        { speaker: 'feng', tag: '📅 节目9 · 朗诵', text: '请欣赏诗歌朗诵《新年，你好》，表演者：颜子诚！' },
        { speaker: 'wang', tone: '轻声，带画面感', text: '下雪啦，雪花轻轻飘落，舞步也跟着旋转起来，一定特别美。' },
        { speaker: 'feng', tag: '❄️ 节目10 · 舞蹈', text: '请欣赏舞蹈《半生雪》，表演者：张欣瑜、秦艺桐！' },
        { speaker: 'wang', text: '还记得刚才霸气的古筝版《就是哪吒》吗？' },
        { speaker: 'feng', tag: '🎶 节目11 · 长笛', text: '现在“哪吒”换了一件乐器出场！长笛吹出来的《就是哪吒》会是什么感觉呢？有请谢子萱、吴宛霏！' },
        { speaker: 'wang', text: '不同的乐器，一样好听！在快乐长大的路上，还藏着许多温暖的小故事呢。' },
        { speaker: 'feng', text: '下面进入第三篇章——快乐成长！' }
      ]
    },
    {
      id: 'ch3',
      icon: '🌱',
      title: '【第三篇章：快乐成长】',
      subtitle: '节目 12—17',
      theme: 'theme-ch3',
      lines: [
        { speaker: 'wang', text: '成长中，总有人默默关心着我们，这些温暖的瞬间，值得我们记在心里。' },
        { speaker: 'feng', tag: '📖 节目12 · 故事', text: '下面请听邓乔恩同学讲故事《难忘的关心》！' },
        { speaker: 'wang', text: '只要不怕困难，坚持努力，我们的愿望总有一天会实现。' },
        { speaker: 'feng', tag: '🎵 节目13 · 歌曲', text: '请欣赏歌曲《如愿》，表演者：汪梓辰。' },
        { speaker: 'wang', tone: '语速轻快', text: '听完好听的歌，是时候活动一下肩膀啦！跟着明快的节奏，感受跳舞的快乐！' },
        { speaker: 'feng', tag: '⚡ 节目14 · 爵士舞', text: '有请蔺千贻带来活力满满的爵士舞《NEON》！' },
        { speaker: 'wang', tone: '微笑', text: '下面这首曲子大家一定耳熟能详，快听听口风琴是怎么吹出来的。' },
        { speaker: 'feng', tag: '🎹 节目15 · 口风琴', text: '请欣赏口风琴演奏《玛丽有只小羊》，表演者：张靖哲！' },
        { speaker: 'wang', text: '成长的路上，我们要有满满的自豪感，更要有不怕挑战的勇气！' },
        { speaker: 'feng', tag: '🎷 节目16 · 萨克斯', text: '请欣赏萨克斯演奏《自豪与勇气》，表演者：罗文浩！' },
        { speaker: 'wang', tone: '昂扬', text: '刚才都是唱歌跳舞和乐器，接下来咱们要来点响亮又有气势的！' },
        { speaker: 'feng', tag: '📜 节目17 · 古诗', text: '请欣赏杜雨桐同学背诵古诗——《将进酒》！' },
        { speaker: 'wang', text: '哇，连李白的《将进酒》都背得这么有气势，咱们3.5班的同学真是藏龙卧虎！' },
        { speaker: 'feng', text: '带着这份精彩，我们马上进入最后一个篇章——携手向未来！' }
      ]
    },
    {
      id: 'ch4',
      icon: '🚀',
      title: '【第四篇章：携手向未来】',
      subtitle: '节目 18—22',
      theme: 'theme-ch4',
      lines: [
        { speaker: 'wang', text: '有一种树，一年四季都是绿油油的，大雪压不倒它，特别坚强！它是松树。' },
        { speaker: 'feng', tag: '🌲 节目18 · 古诗', text: '请欣赏吴承航同学带来的古诗《松树》。' },
        { speaker: 'wang', text: '接下来这个故事可惊险啦！一架飞机的两台发动机突然停了，机长要怎么拯救整架飞机的人呢？' },
        { speaker: 'feng', tag: '✈️ 节目19 · 故事', text: '快屏住呼吸，请听魏源骏同学讲故事《全美1549》！' },
        { speaker: 'wang', text: '刚才用长笛惊艳全场的谢子萱、吴宛霏，现在又要亮出她们的金嗓子啦！' },
        { speaker: 'feng', tag: '🎤 节目20 · 歌曲', text: '请欣赏她们带来的歌曲《{{SONG_PLACEHOLDER}}》，掌声有请！' },
        { speaker: 'wang', tone: '神秘地压低声音', text: '注意啦！注意啦！接下来是见证奇迹的时刻！大家千万别眨眼哦！' },
        { speaker: 'feng', tag: '🎩 节目21 · 魔术', text: '有请王语琛同学带来神秘的魔术表演，请大家睁大眼睛看仔细！' },
        { speaker: 'wang', text: '太神奇啦！快乐的时光总是过得飞快，转眼间就到了最后一个节目。' },
        { speaker: 'feng', tag: '🎆 节目22 · 大合唱', text: '下面，让我们全体起立，挥起双手，一起大合唱《新年好》！把最棒的祝福送给每一个人！' },
        { speaker: 'both', text: '预备——唱！' }
      ]
    },
    {
      id: 'ending',
      icon: '🎊',
      title: '【结束语】',
      subtitle: '圆满落幕 · 新年祝福',
      theme: 'theme-ending',
      lines: [
        { speaker: 'feng', text: '今天的表演真是太精彩了！掌声送给每一位勇敢上台的小伙伴！' },
        { speaker: 'wang', text: '也要把最响亮的掌声，送给一直陪伴和指导我们的老师！' },
        { speaker: 'feng', text: '辞旧迎新，我们收获了快乐和成长；' },
        { speaker: 'wang', text: '展望未来，我们充满勇气和梦想！' },
        { speaker: 'feng', text: '新的一年，祝我们3.5班团结友爱、越来越棒！' },
        { speaker: 'wang', text: '祝各位老师工作顺利、身体健康！' },
        { speaker: 'feng', text: '祝同学们新年快乐、天天向上！' },
        { speaker: 'wang', text: '3.5班元旦汇演——' },
        { speaker: 'both', text: '到此结束！谢谢大家！' }
      ]
    }
  ];

  const STORAGE_KEY_SONG = 'zhuchi_35_song_name';
  const STORAGE_KEY_STATE = 'zhuchi_35_ui_state';
  const DEFAULT_SONG = '【待填：歌曲名】';

  const SPEAKER_LABEL = { feng: '冯墨箖', wang: '王悦诚', both: '合' };

  const state = {
    view: 'script', // 'script' | 'slides'
    mode: 'both', // 'both' | 'feng' | 'wang'
    fontSize: 22,
    showTones: true,
    printLayout: 'ppt-1', // 'ppt-1' | 'ppt-2' | 'portrait'
    slideIndex: 0,
    songName: DEFAULT_SONG,
    focusedKey: null
  };

  let slides = [];

  function loadSaved() {
    try {
      const savedSong = localStorage.getItem(STORAGE_KEY_SONG);
      if (savedSong && savedSong.trim()) state.songName = savedSong.trim();
      const raw = localStorage.getItem(STORAGE_KEY_STATE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.view === 'script' || parsed.view === 'slides') state.view = parsed.view;
        if (['both', 'feng', 'wang'].includes(parsed.mode)) state.mode = parsed.mode;
        if (typeof parsed.fontSize === 'number') state.fontSize = Math.max(16, Math.min(34, parsed.fontSize));
        if (typeof parsed.showTones === 'boolean') state.showTones = parsed.showTones;
        if (['ppt-1', 'ppt-2', 'portrait'].includes(parsed.printLayout)) state.printLayout = parsed.printLayout;
      }
    } catch {
      // Ignore storage errors (e.g. private browsing)
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY_STATE,
        JSON.stringify({
          view: state.view,
          mode: state.mode,
          fontSize: state.fontSize,
          showTones: state.showTones,
          printLayout: state.printLayout
        })
      );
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

  function formatText(rawText, editable = true) {
    const safe = escHtml(rawText);
    if (!safe.includes('{{SONG_PLACEHOLDER}}')) return safe;
    const song = escHtml(state.songName);
    if (!editable) {
      return safe.replace('{{SONG_PLACEHOLDER}}', `<span class="editable-slot">${song}</span>`);
    }
    return safe.replace(
      '{{SONG_PLACEHOLDER}}',
      `<span contenteditable="true" class="editable-slot" data-slot="song" title="点击直接修改歌曲名">${song}</span>`
    );
  }

  function toneHtml(tone, isAfter = false) {
    if (!tone) return '';
    return `<span class="tone-hint">${isAfter ? ' ' : ''}（${escHtml(tone)}）${isAfter ? '' : ' '}</span>`;
  }

  function avatarHtml(speaker) {
    if (speaker === 'feng') {
      return `<div class="avatar avatar-feng" title="冯墨箖"><span class="avatar-emoji">☀️</span><span class="avatar-char">箖</span></div>`;
    }
    if (speaker === 'wang') {
      return `<div class="avatar avatar-wang" title="王悦诚"><span class="avatar-emoji">⭐</span><span class="avatar-char">诚</span></div>`;
    }
    return '';
  }

  function buildLegend() {
    const el = document.getElementById('legendBar');
    if (state.mode === 'both') {
      el.innerHTML = `
        <span class="legend-chip legend-feng">← ☀️ 冯墨箖（左）</span>
        <span class="legend-chip legend-wang">王悦诚（右） ⭐ →</span>
        <span class="legend-chip legend-both">✨ 合（齐声·居中）</span>
      `;
    } else if (state.mode === 'feng') {
      el.innerHTML = `
        <span class="legend-chip legend-feng">☀️ 红色大框 = 冯墨箖的台词</span>
        <span class="legend-chip legend-both">✨ 紫色大框 = 一起说</span>
        <span class="legend-chip legend-cue">👂 灰色虚线 = 听王悦诚说完再接</span>
      `;
    } else {
      el.innerHTML = `
        <span class="legend-chip legend-wang">⭐ 蓝色大框 = 王悦诚的台词</span>
        <span class="legend-chip legend-both">✨ 紫色大框 = 一起说</span>
        <span class="legend-chip legend-cue">👂 灰色虚线 = 听冯墨箖说完再接</span>
      `;
    }
  }

  function renderScriptView() {
    const container = document.getElementById('scriptContainer');
    let html = '';

    SCRIPT_DATA.forEach((section, sIdx) => {
      html += `
        <section class="section-block">
          <div class="section-header ${section.theme}">
            <div class="section-title-group">
              <span class="section-icon">${section.icon}</span>
              <h2 class="section-title">${escHtml(section.title)}</h2>
            </div>
            <span class="section-subtitle">${escHtml(section.subtitle)}</span>
          </div>
          <div class="lines-list">
      `;

      section.lines.forEach((line, lIdx) => {
        const key = `${sIdx}-${lIdx}`;
        const focusedClass = state.focusedKey === key ? ' is-focused' : '';
        const text = `${toneHtml(line.tone)}${formatText(line.text)}${toneHtml(line.toneAfter, true)}`;

        if (state.mode === 'both') {
          if (line.speaker === 'feng') {
            html += `
              <div class="line-row is-feng">
                ${avatarHtml('feng')}
                <div class="bubble bubble-feng card-pop is-tap-line${focusedClass}" data-focus="${key}">
                  <div class="line-head">
                    <span class="speaker-name is-feng">冯墨箖</span>
                    ${line.tag ? `<span class="prog-tag is-feng">${escHtml(line.tag)}</span>` : ''}
                  </div>
                  <p class="script-text">${text}</p>
                </div>
              </div>`;
          } else if (line.speaker === 'wang') {
            html += `
              <div class="line-row is-wang">
                <div class="bubble bubble-wang card-pop is-tap-line${focusedClass}" data-focus="${key}">
                  <div class="line-head">
                    ${line.tag ? `<span class="prog-tag is-wang">${escHtml(line.tag)}</span>` : ''}
                    <span class="speaker-name is-wang">王悦诚</span>
                  </div>
                  <p class="script-text">${text}</p>
                </div>
                ${avatarHtml('wang')}
              </div>`;
          } else {
            html += `
              <div class="line-row is-both">
                <div class="bubble bubble-both card-pop is-tap-line${focusedClass}" data-focus="${key}">
                  <p class="script-text">✨ 合：${text} ✨</p>
                </div>
              </div>`;
          }
        } else {
          if (line.speaker !== state.mode && line.speaker !== 'both') return;
          const prev = lIdx > 0 ? section.lines[lIdx - 1] : null;
          const cue =
            prev && prev.speaker !== state.mode && prev.speaker !== 'both'
              ? `<div class="cue-strip"><strong>👂 听 ${SPEAKER_LABEL[prev.speaker]} 说完：</strong>“${formatText(prev.text, false)}”</div>`
              : '';

          if (line.speaker === 'both') {
            html += `
              <div class="line-card-single is-both card-pop is-tap-line${focusedClass}" data-focus="${key}">
                ${cue}
                <p class="script-text">✨ 合（一起说）：${text} ✨</p>
              </div>`;
          } else {
            html += `
              <div class="line-card-single is-${state.mode} card-pop is-tap-line${focusedClass}" data-focus="${key}">
                ${cue}
                <div class="single-flex">
                  ${avatarHtml(state.mode)}
                  <div class="single-content">
                    <div class="line-head">
                      <span class="speaker-name is-${state.mode}">${SPEAKER_LABEL[state.mode]}</span>
                      ${line.tag ? `<span class="prog-tag is-${state.mode}">${escHtml(line.tag)}</span>` : ''}
                    </div>
                    <p class="script-text">${text}</p>
                  </div>
                </div>
              </div>`;
          }
        }
      });

      html += `</div></section>`;
    });

    container.innerHTML = html;
    bindDynamicEvents(container);
  }

  /** 将主持词自动切分成适合 PPT 16:9 播放和手卡打印的幻灯片页 */
  function buildSlides() {
    const modeTitle =
      state.mode === 'feng' ? '冯墨箖专属手卡' : state.mode === 'wang' ? '王悦诚专属手卡' : '合体对话提词卡';

    const list = [
      {
        kind: 'cover',
        label: '封面',
        title: '3.5班“辞旧迎新 展望未来”元旦汇演主持词',
        modeTitle
      }
    ];

    SCRIPT_DATA.forEach((section) => {
      const filtered = [];
      section.lines.forEach((line, idx) => {
        if (state.mode !== 'both' && line.speaker !== state.mode && line.speaker !== 'both') return;
        const prev = idx > 0 ? section.lines[idx - 1] : null;
        const cue =
          state.mode !== 'both' && prev && prev.speaker !== state.mode && prev.speaker !== 'both'
            ? { speaker: prev.speaker, text: prev.text }
            : null;
        filtered.push({ ...line, cue });
      });

      const perSlide = state.mode === 'both' ? 4 : 3;
      const totalChunks = Math.max(1, Math.ceil(filtered.length / perSlide));
      for (let i = 0; i < filtered.length; i += perSlide) {
        const chunkIdx = Math.floor(i / perSlide) + 1;
        const partLabel = totalChunks > 1 ? ` · 第 ${chunkIdx}/${totalChunks} 页` : '';
        list.push({
          kind: 'content',
          label: `${section.title.replace(/[【】]/g, '')}${partLabel}`,
          section,
          part: totalChunks > 1 ? `${chunkIdx} / ${totalChunks}` : section.subtitle,
          modeTitle,
          items: filtered.slice(i, i + perSlide)
        });
      }
    });

    return list;
  }

  function renderSlideHtml(slide, index, total, editable = true) {
    const pageNum = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

    if (slide.kind === 'cover') {
      const hostsHtml =
        state.mode === 'feng'
          ? `<div class="ppt-host-card is-feng">☀️ 主持人：冯墨箖（专属版）</div>`
          : state.mode === 'wang'
            ? `<div class="ppt-host-card is-wang">⭐ 主持人：王悦诚（专属版）</div>`
            : `<div class="ppt-host-card is-feng">☀️ 冯墨箖</div><div class="ppt-host-card is-wang">⭐ 王悦诚</div>`;

      return `
        <article class="ppt-slide is-cover">
          <svg class="ppt-cover-bunting" viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden="true">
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
          </svg>
          <svg class="ppt-cover-lantern is-left" viewBox="0 0 44 64" aria-hidden="true">
            <line x1="22" y1="0" x2="22" y2="10" stroke="#B45309" stroke-width="2" />
            <rect x="14" y="9" width="16" height="4" rx="2" fill="#F59E0B" />
            <ellipse cx="22" cy="28" rx="16" ry="15" fill="#E11D48" />
            <ellipse cx="22" cy="28" rx="9" ry="14" fill="#FB7185" opacity="0.35" />
            <rect x="14" y="42" width="16" height="4" rx="2" fill="#F59E0B" />
            <line x1="22" y1="46" x2="22" y2="60" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round" />
          </svg>
          <svg class="ppt-cover-lantern is-right" viewBox="0 0 44 64" aria-hidden="true">
            <line x1="22" y1="0" x2="22" y2="10" stroke="#B45309" stroke-width="2" />
            <rect x="14" y="9" width="16" height="4" rx="2" fill="#F59E0B" />
            <ellipse cx="22" cy="28" rx="16" ry="15" fill="#E11D48" />
            <ellipse cx="22" cy="28" rx="9" ry="14" fill="#FB7185" opacity="0.35" />
            <rect x="14" y="42" width="16" height="4" rx="2" fill="#F59E0B" />
            <line x1="22" y1="46" x2="22" y2="60" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round" />
          </svg>
          <div class="ppt-cover-badge">🏮 2027 喜迎新年 · ${escHtml(slide.modeTitle)} ✨</div>
          <h2 class="ppt-cover-title">3.5班“辞旧迎新 展望未来”<br />元旦汇演主持词</h2>
          <p class="ppt-cover-meta">时间：2026年12月28日 &nbsp;·&nbsp; 共 ${total} 页</p>
          <div class="ppt-cover-hosts">${hostsHtml}</div>
          <p class="ppt-cover-note">🎈 微笑站直 · 眼神看同学 · 声音响亮有精神</p>
        </article>`;
    }

    const linesHtml = slide.items
      .map((item) => {
        const text = `${toneHtml(item.tone)}${formatText(item.text, editable)}${toneHtml(item.toneAfter, true)}`;
        const cue = item.cue
          ? `<div class="ppt-cue"><strong>👂 听 ${SPEAKER_LABEL[item.cue.speaker]} 说完：</strong>“${formatText(item.cue.text, false)}”</div>`
          : '';

        if (item.speaker === 'both') {
          return `
            <div class="ppt-line is-both">
              <div class="ppt-line-content">
                ${cue}
                <p class="ppt-line-text">✨ 合：${text} ✨</p>
              </div>
            </div>`;
        }

        return `
          <div class="ppt-line is-${item.speaker}">
            ${avatarHtml(item.speaker)}
            <div class="ppt-line-content">
              ${cue}
              <div class="ppt-line-meta">
                <span class="speaker-name is-${item.speaker}">${SPEAKER_LABEL[item.speaker]}</span>
                ${item.tag ? `<span class="prog-tag is-${item.speaker}">${escHtml(item.tag)}</span>` : ''}
              </div>
              <p class="ppt-line-text">${text}</p>
            </div>
          </div>`;
      })
      .join('');

    return `
      <article class="ppt-slide">
        <div class="ppt-topbar ${slide.section.theme}">
          <div class="ppt-topbar-left">
            <span class="ppt-topbar-icon">${slide.section.icon}</span>
            <h2 class="ppt-topbar-title">${escHtml(slide.section.title)}</h2>
          </div>
          <div class="ppt-topbar-right">
            <span class="ppt-chip">${escHtml(slide.part)}</span>
            <span class="ppt-chip">${escHtml(slide.modeTitle)}</span>
          </div>
        </div>
        <div class="ppt-body">${linesHtml}</div>
        <div class="ppt-footer">
          <span>3.5班“辞旧迎新 展望未来”元旦汇演 · 2026年12月28日</span>
          <span class="ppt-page-num">${pageNum}</span>
        </div>
      </article>`;
  }

  function renderSlidesView() {
    if (state.slideIndex >= slides.length) state.slideIndex = Math.max(0, slides.length - 1);
    const current = slides[state.slideIndex];
    const stage = document.getElementById('slideStage');
    stage.innerHTML = renderSlideHtml(current, state.slideIndex, slides.length, true);
    bindDynamicEvents(stage);

    document.getElementById('slideCounter').textContent = `${state.slideIndex + 1} / ${slides.length}`;
    document.getElementById('slideTitlePreview').textContent = current.label;
    const pct = slides.length > 1 ? ((state.slideIndex + 1) / slides.length) * 100 : 100;
    document.getElementById('progressBar').style.width = `${pct}%`;

    document.getElementById('prevSlideBtn').disabled = state.slideIndex === 0;
    document.getElementById('nextSlideBtn').disabled = state.slideIndex >= slides.length - 1;

    const dots = document.getElementById('slideDots');
    dots.innerHTML = slides
      .map(
        (s, i) =>
          `<button type="button" class="slide-dot${i === state.slideIndex ? ' is-active' : ''}" data-slide="${i}" title="${escHtml(s.label)}">${i + 1}</button>`
      )
      .join('');
    dots.querySelectorAll('.slide-dot').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.slideIndex = Number(btn.dataset.slide);
        renderSlidesView();
      });
    });
  }

  function renderPrintDeck() {
    const deck = document.getElementById('printDeck');
    const styleTag = document.getElementById('dynamicPageStyle');

    document.body.classList.remove('print-ppt-1', 'print-ppt-2', 'print-portrait');
    document.body.classList.add(`print-${state.printLayout}`);

    if (state.printLayout === 'portrait') {
      styleTag.textContent = '@page { size: A4 portrait; margin: 12mm; }';
      deck.innerHTML = '';
      return;
    }

    styleTag.textContent = '@page { size: A4 landscape; margin: 10mm; }';

    if (state.printLayout === 'ppt-1') {
      deck.innerHTML = slides
        .map((s, i) => `<div class="print-sheet-1">${renderSlideHtml(s, i, slides.length, false)}</div>`)
        .join('');
    } else {
      let html = '';
      for (let i = 0; i < slides.length; i += 2) {
        const first = `<div class="cut-slot">${renderSlideHtml(slides[i], i, slides.length, false)}</div>`;
        const second = slides[i + 1]
          ? `<div class="cut-slot">${renderSlideHtml(slides[i + 1], i + 1, slides.length, false)}</div>`
          : `<div class="cut-slot" style="opacity:0.25;"></div>`;
        html += `<div class="print-sheet-2">${first}${second}</div>`;
      }
      deck.innerHTML = html;
    }
  }

  function bindDynamicEvents(root) {
    root.querySelectorAll('.editable-slot[data-slot="song"]').forEach((slot) => {
      slot.addEventListener('click', (e) => e.stopPropagation());
      slot.addEventListener('input', (e) => {
        state.songName = (e.target.textContent || '').trim() || DEFAULT_SONG;
        saveSong();
      });
      slot.addEventListener('blur', (e) => {
        state.songName = (e.target.textContent || '').trim() || DEFAULT_SONG;
        e.target.textContent = state.songName;
        saveSong();
        renderPrintDeck();
      });
      slot.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          e.target.blur();
        }
      });
    });

    root.querySelectorAll('.is-tap-line[data-focus]').forEach((card) => {
      card.addEventListener('click', () => {
        const key = card.dataset.focus;
        state.focusedKey = state.focusedKey === key ? null : key;
        renderScriptView();
      });
    });
  }

  function syncControls() {
    document.body.classList.toggle('view-script', state.view === 'script');
    document.body.classList.toggle('view-slides', state.view === 'slides');
    document.body.classList.toggle('hide-tones', !state.showTones);

    document.getElementById('scriptView').hidden = state.view !== 'script';
    document.getElementById('slidesView').hidden = state.view !== 'slides';

    document.querySelectorAll('.view-tabs .seg-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === state.view);
    });
    document.querySelectorAll('.role-tabs .seg-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.mode === state.mode);
    });

    document.documentElement.style.setProperty('--script-font-size', `${state.fontSize}px`);
    document.getElementById('fontSlider').value = String(state.fontSize);
    document.getElementById('fontSizeLabel').textContent = `${state.fontSize}px`;

    document.getElementById('toneToggleBtn').setAttribute('aria-pressed', String(state.showTones));
    document.getElementById('toneDot').classList.toggle('is-on', state.showTones);
    document.getElementById('toneLabel').textContent = state.showTones ? '语气提示' : '已隐藏语气';

    document.getElementById('printLayout').value = state.printLayout;
  }

  function renderAll() {
    slides = buildSlides();
    syncControls();
    buildLegend();
    renderScriptView();
    renderSlidesView();
    renderPrintDeck();
  }

  function init() {
    loadSaved();
    renderAll();

    document.querySelectorAll('.view-tabs .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.view = btn.dataset.view;
        saveState();
        renderAll();
      });
    });

    document.querySelectorAll('.role-tabs .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        state.slideIndex = 0;
        saveState();
        renderAll();
      });
    });

    const setFont = (val) => {
      state.fontSize = Math.max(16, Math.min(34, parseInt(val, 10) || 22));
      saveState();
      syncControls();
    };

    document.getElementById('fontSlider').addEventListener('input', (e) => setFont(e.target.value));
    document.getElementById('fontMinus').addEventListener('click', () => setFont(state.fontSize - 2));
    document.getElementById('fontPlus').addEventListener('click', () => setFont(state.fontSize + 2));

    document.getElementById('toneToggleBtn').addEventListener('click', () => {
      state.showTones = !state.showTones;
      saveState();
      syncControls();
    });

    document.getElementById('printLayout').addEventListener('change', (e) => {
      state.printLayout = e.target.value;
      saveState();
      renderPrintDeck();
    });

    document.getElementById('printBtn').addEventListener('click', () => {
      renderPrintDeck();
      window.print();
    });

    document.getElementById('prevSlideBtn').addEventListener('click', () => {
      if (state.slideIndex > 0) {
        state.slideIndex -= 1;
        renderSlidesView();
      }
    });

    document.getElementById('nextSlideBtn').addEventListener('click', () => {
      if (state.slideIndex < slides.length - 1) {
        state.slideIndex += 1;
        renderSlidesView();
      }
    });

    document.getElementById('fullscreenBtn').addEventListener('click', () => {
      const target = document.getElementById('slidesView');
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else if (target.requestFullscreen) {
        target.requestFullscreen().catch(() => {});
      }
    });

    document.addEventListener('keydown', (e) => {
      if (state.view !== 'slides') return;
      if (e.target && e.target.isContentEditable) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        if (state.slideIndex < slides.length - 1) {
          state.slideIndex += 1;
          renderSlidesView();
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (state.slideIndex > 0) {
          state.slideIndex -= 1;
          renderSlidesView();
        }
      }
    });

    window.addEventListener('beforeprint', () => {
      renderPrintDeck();
    });
  }

  init();
})();
