(() => {
  'use strict';

  const CHOICES = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
  const FILLS = Array.isArray(window.FILLS) ? window.FILLS : [];
  const META = window.QUIZ_META || { count: CHOICES.length, title: '概率论刷题' };
  const FILL_META = window.FILL_META || { count: FILLS.length, blanks: 0 };

  const STORAGE_KEY = 'probability-quiz-v1';
  const MODE_LABEL = { order: '顺序刷题', random: '随机刷题', wrong: '错题练习' };
  const MODE_SHORT = { order: '顺序', random: '随机', wrong: '错题' };
  const LETTERS = ['A', 'B', 'C', 'D'];

  const BANKS = {
    choice: { key: 'choice', label: '选择题', list: CHOICES, meta: META, unit: '题' },
    fill: { key: 'fill', label: '填空题', list: FILLS, meta: FILL_META, unit: '题' }
  };
  const BY_ID = {
    choice: new Map(CHOICES.map(q => [q.id, q])),
    fill: new Map(FILLS.map(q => [q.id, q]))
  };

  const app = document.getElementById('app');
  const toastEl = document.getElementById('toast');
  const ui = { toastTimer: null, storageFailed: false };

  const I = {
    play: '<svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 7 8 5-8 5V7Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    shuffle: '<svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h2.5c4 0 5 10 9 10H20M4 17h2.5c1.5 0 2.5-1.5 3.5-3.5M14 7h6m0 0-2-2m2 2-2 2m2 8-2 2m2-2-2-2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    book: '<svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21.5v-16Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M5 18.5A2.5 2.5 0 0 1 7.5 16H19M9 7h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    arrow: '<svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    home: '<svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m4 11 8-7 8 7v9H4v-9Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.5 20v-6h5v6" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    chart: '<svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20V9m6 11V4m6 16v-7m-12 7h16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    refresh: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 6M20 5v6h-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    empty: '<svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21.5v-16Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m9 10 2 2 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* ---------------- store ---------------- */

  function defaultStore() {
    return {
      version: 2,
      bank: 'choice',
      sessions: {},
      wrong: { choice: {}, fill: {} },
      seen: { choice: {}, fill: {} },
      activeKey: null,
      lastKey: null
    };
  }

  // v1 里 wrong / seen 是扁平的 {题号: …}，v2 起按题库分桶
  function toBuckets(old) {
    const out = { choice: {}, fill: {} };
    if (!old) return out;
    const keys = Object.keys(old);
    if (keys.includes('choice') || keys.includes('fill')) {
      out.choice = old.choice || {};
      out.fill = old.fill || {};
      return out;
    }
    out.choice = old;
    return out;
  }

  function migrate(parsed) {
    const base = defaultStore();
    const out = { ...base, ...parsed };
    out.wrong = toBuckets(parsed.wrong);
    out.seen = toBuckets(parsed.seen);

    // v1 → v2：老会话键 order/random/wrong 属于选择题
    const sessions = {};
    const src = parsed.sessions || {};
    for (const [k, v] of Object.entries(src)) {
      if (!v) continue;
      const key = k.includes('-') ? k : `choice-${k}`;
      if (!v.bank) v.bank = key.slice(0, key.indexOf('-')) || 'choice';
      sessions[key] = v;
    }
    out.sessions = sessions;
    const oldMode = parsed.activeMode;
    out.activeKey = parsed.activeKey || (oldMode ? `choice-${oldMode}` : null);
    out.lastKey = parsed.lastKey || (parsed.lastSession ? `choice-${parsed.lastSession}` : null);
    delete out.activeMode;
    delete out.lastSession;
    out.version = 2;
    return out;
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      return migrate(JSON.parse(raw));
    } catch (err) {
      ui.storageFailed = true;
      return defaultStore();
    }
  }

  let store = loadStore();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (err) {
      if (!ui.storageFailed) {
        ui.storageFailed = true;
        showToast('浏览器未允许本地存储，进度可能无法保留');
      }
    }
  }

  /* ---------------- utils ---------------- */

  function esc(v) {
    return String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;').replaceAll("'", '&#039;');
  }

  // 题库文本自带 <u>/<sup>/<sub> 白名单标记
  function rich(text) {
    const guarded = String(text)
      .replace(/&lt;/g, '\u0001').replace(/&gt;/g, '\u0002');
    let out = esc(guarded);
    out = out
      .replace(/&lt;(\/?)(u|sup|sub|i|b)&gt;/g, '<$1$2>')
      .replace(/\u0001/g, '&lt;').replace(/\u0002/g, '&gt;');
    return out;
  }

  // 填空作答归一化：全角→半角、去空白、去常见中文标点差异、转小写
  function norm(text) {
    let out = '';
    for (const ch of String(text)) {
      let code = ch.codePointAt(0);
      if (code === 0x3000) code = 0x20;
      else if (code >= 0xFF01 && code <= 0xFF5E) code -= 0xFEE0;
      out += String.fromCodePoint(code);
    }
    return out
      .replace(/\s+/g, '')
      .replace(/[，]/g, ',')
      .replace(/[（）]/g, m => (m === '（' ? '(' : ')'))
      .replace(/[－−–—]/g, '-')
      .replace(/[．]/g, '.')
      .toLowerCase();
  }

  function blankMatches(blank, input) {
    const v = norm(input);
    if (!v) return false;
    return blank.accept.some(a => norm(a) === v);
  }

  function showToast(message) {
    clearTimeout(ui.toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add('show');
    ui.toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function formatDuration(ms) {
    const total = Math.max(0, Math.round(ms / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function navigate(route) {
    const hash = '#/' + route;
    if (location.hash === hash) render();
    else location.hash = hash;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function currentRoute() {
    return (location.hash.replace(/^#\/?/, '') || 'home').split('?')[0];
  }

  /* ---------------- stats & session ---------------- */

  function answeredCount(session) {
    return session ? Object.keys(session.responses || {}).length : 0;
  }

  function correctCount(session) {
    if (!session) return 0;
    return Object.values(session.responses || {}).filter(r => r.correct).length;
  }

  function bankStats(bank) {
    const items = bank === 'fill' ? store.seen.fill : store.seen.choice;
    let attempts = 0;
    let correct = 0;
    for (const item of Object.values(items || {})) {
      attempts += Number(item.attempts) || 0;
      correct += Number(item.correct) || 0;
    }
    return {
      seen: Object.keys(items || {}).length,
      attempts,
      correct,
      accuracy: attempts ? Math.round((correct / attempts) * 100) : null
    };
  }

  function wrongIds(bank) {
    const map = bank === 'fill' ? store.wrong.fill : store.wrong.choice;
    return Object.keys(map || {}).map(Number).filter(id => BY_ID[bank].has(id));
  }

  function newSession(bank, mode, ids) {
    const now = Date.now();
    return {
      bank, mode,
      ids: ids.slice(),
      cursor: 0,
      responses: {},
      pending: null,
      drafts: {},
      startedAt: now,
      updatedAt: now,
      finished: false,
      finishedAt: null
    };
  }

  function startSession(bank, mode, ids) {
    if (mode === 'wrong' && (!ids || !ids.length)) {
      showToast('错题本是空的，先刷几题吧');
      return;
    }
    const key = `${bank}-${mode}`;
    store.sessions[key] = newSession(bank, mode, ids);
    store.activeKey = key;
    store.lastKey = key;
    store.bank = bank;
    save();
    navigate('quiz');
  }

  function activeSession() {
    const key = store.activeKey || store.lastKey;
    if (!key) return null;
    return store.sessions[key] || null;
  }

  function latestUnfinished(bank) {
    const prefix = bank + '-';
    let best = null;
    for (const [key, s] of Object.entries(store.sessions || {})) {
      if (!key.startsWith(prefix) || !s || s.finished) continue;
      if (!best || (s.updatedAt || 0) > (store.sessions[best].updatedAt || 0)) best = key;
    }
    return best;
  }

  function recordAnswer(bank, qid, correct) {
    const seen = store.seen[bank] || (store.seen[bank] = {});
    const item = seen[qid] || { attempts: 0, correct: 0 };
    item.attempts += 1;
    if (correct) item.correct += 1;
    seen[qid] = item;

    const wrong = store.wrong[bank] || (store.wrong[bank] = {});
    if (correct) {
      delete wrong[qid];
    } else {
      const w = wrong[qid] || { count: 0 };
      w.count += 1;
      w.lastAt = Date.now();
      wrong[qid] = w;
    }
  }

  /* ---------------- shared fragments ---------------- */

  function bankTabs(current) {
    return `<nav class="bank-tabs">
      <button class="bank-tab ${current === 'choice' ? 'is-active' : ''}" data-act="route" data-route="home">
        选择题 <span>${CHOICES.length}</span>
      </button>
      <button class="bank-tab ${current === 'fill' ? 'is-active' : ''}" data-act="route" data-route="fill">
        填空题 <span>${FILLS.length}</span>
      </button>
    </nav>`;
  }

  function modeList(bank) {
    const meta = BANKS[bank].meta;
    const bankKey = bank === 'fill' ? `填空题 ${FILLS.length} 道 · ${FILL_META.blanks} 个空` : `${meta.count} 题打乱`;
    return `<section class="modes">
      <button class="mode" data-act="start" data-bank="${bank}" data-mode="order">
        <span class="mode-icon mode-order">${I.play}</span>
        <span class="mode-text"><strong>顺序${bank === 'fill' ? '填空' : '刷题'}</strong><span class="muted">按作业册章节顺序</span></span>
      </button>
      <button class="mode" data-act="start" data-bank="${bank}" data-mode="random">
        <span class="mode-icon mode-random">${I.shuffle}</span>
        <span class="mode-text"><strong>随机${bank === 'fill' ? '填空' : '刷题'}</strong><span class="muted">${bankKey}</span></span>
      </button>
      <button class="mode" data-act="start" data-bank="${bank}" data-mode="wrong">
        <span class="mode-icon mode-wrong">${I.book}</span>
        <span class="mode-text"><strong>错题练习</strong><span class="muted">${
          wrongIds(bank).length ? wrongIds(bank).length + ' 道待攻克' : '暂无错题'}</span></span>
      </button>
    </section>`;
  }

  function quickNav(bank) {
    return `<nav class="quick">
      <button class="quick-btn" data-act="route" data-route="wrong">${I.book}<span>错题本</span></button>
      <button class="quick-btn" data-act="route" data-route="stats">${I.chart}<span>统计</span></button>
      <button class="quick-btn" data-act="reset">${I.refresh}<span>重置进度</span></button>
    </nav>`;
  }

  function heroBlock(bank, kicker, sub) {
    const stats = bankStats(bank);
    const wc = wrongIds(bank).length;
    const total = BANKS[bank].list.length;
    const acc = stats.accuracy === null ? '—' : stats.accuracy + '%';
    return `<header class="hero">
      <p class="hero-kicker">${kicker}</p>
      <h1 class="hero-title">随身刷题</h1>
      <p class="hero-sub">${sub}</p>
      <div class="hero-stats">
        <div><b>${stats.seen}/${total}</b><span>已做</span></div>
        <div><b>${acc}</b><span>正确率</span></div>
        <div><b>${wc}</b><span>错题</span></div>
      </div>
    </header>`;
  }

  function continueCard(bank) {
    const key = latestUnfinished(bank);
    if (!key) return '';
    const s = store.sessions[key];
    return `<button class="card card-continue" data-act="continue" data-key="${key}">
      <div class="card-continue-main">
        <span class="pill">继续上次</span>
        <strong>${BANKS[bank].label} · ${MODE_LABEL[s.mode]}</strong>
        <span class="muted">已做 ${answeredCount(s)} / ${s.ids.length} ${s.bank === 'fill' ? '组' : '题'}</span>
      </div>
      <span class="card-arrow">${I.arrow}</span>
    </button>`;
  }

  /* ---------------- views ---------------- */

  function viewChoiceHome() {
    return `${bankTabs('choice')}
      ${heroBlock('choice', '概率论与数理统计 B · 作业册选择题', '58 道选择题，全部来自作业册；每题附公式解析')}
      ${continueCard('choice')}
      ${modeList('choice')}
      ${quickNav('choice')}`;
  }

  function viewFillHome() {
    return `${bankTabs('fill')}
      ${heroBlock('fill', '概率论与数理统计 B · 作业册填空题', `${FILLS.length} 道填空题、${FILL_META.blanks} 个空；自己敲答案，判分后给公式解析`)}
      ${continueCard('fill')}
      ${modeList('fill')}
      ${quickNav('fill')}`;
  }

  function choiceBody(q, pending) {
    const judged = pending && pending.submitted;
    const answerKeys = q.answer.split('');
    const options = q.options.map(o => {
      const key = o.key;
      let cls = 'opt';
      if (pending) {
        if (pending.picked.includes(key)) cls += ' opt-picked';
        if (judged) {
          if (answerKeys.includes(key)) cls += ' opt-right';
          else if (pending.picked.includes(key)) cls += ' opt-wrong';
        }
      }
      return `<button class="${cls}" data-act="pick" data-key="${key}" ${judged ? 'disabled' : ''}>
          <span class="opt-key">${key}</span>
          <span class="opt-text">${rich(o.text)}</span>
        </button>`;
    }).join('');
    return `<div class="options ${q.type === 'multi' ? 'is-multi' : ''}">${options}</div>`;
  }

  function fillBody(q, pending) {
    const judged = pending && pending.submitted;
    const picked = (pending && pending.picked) || [];
    const parts = rich(q.stem).split(/\[\[(\d+)\]\]/);
    let html = '';
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 0) {
        html += parts[i];
      } else {
        const idx = Number(parts[i]) - 1;
        const blank = q.blanks[idx];
        const val = picked[idx] || '';
        let cls = 'blank-input';
        let hint = '';
        if (judged) {
          const ok = blankMatches(blank, val);
          cls += ok ? ' is-right' : ' is-wrong';
          hint = ok ? '' : `<span class="blank-fix">${rich(blank.display)}</span>`;
        }
        html += `<span class="blank-wrap"><input class="${cls}" data-blank="${idx}"
                    value="${esc(val)}" ${judged ? 'disabled' : ''}
                    autocomplete="off" autocapitalize="off" spellcheck="false"
                    inputmode="text" placeholder="?">${hint}</span>`;
      }
    }
    return `<div class="fill-stem">${html}</div>
      <p class="fill-tip muted">${q.blanks.length > 1 ? `${q.blanks.length} 个空都要填对才算对` : '填一个空'} · 分数写 <code>3/8</code>、小数写 <code>0.375</code> 都认</p>`;
  }

  function viewQuiz() {
    const session = activeSession();
    if (!session) return viewChoiceHome();

    const total = session.ids.length;
    if (session.finished || session.cursor >= total) return viewResult(session);

    const bank = session.bank || 'choice';
    const q = BY_ID[bank].get(session.ids[session.cursor]);
    if (!q) return viewChoiceHome();

    const pending = session.pending && session.pending.id === q.id ? session.pending : null;
    const judged = pending && pending.submitted;

    const body = bank === 'fill' ? fillBody(q, pending) : choiceBody(q, pending);
    const answerText = bank === 'fill'
      ? q.blanks.map(b => rich(b.display)).join('　|　')
      : q.answer;

    const verdictText = bank === 'fill'
      ? (pending && pending.correct ? '✓ 全对' : '✗ 有错')
      : (pending && pending.correct ? '✓ 答对' : '✗ 答错');

    const verdict = judged
      ? `<div class="verdict ${pending.correct ? 'ok' : 'bad'}">
           <span class="verdict-badge">${verdictText}</span>
           <span class="verdict-ans">正确答案：${answerText}</span>
         </div>
         <div class="explain"><span class="explain-tag">公式与思路</span>${rich(q.explain)}</div>`
      : '';

    const actions = judged
      ? `<button class="btn btn-primary" data-act="next">${session.cursor + 1 >= total ? '看结果' : '下一题'} ${I.arrow}</button>`
      : bank === 'fill'
        ? `<button class="btn btn-primary" data-act="submit">提交答案</button>
           <button class="btn btn-ghost" data-act="reveal">看答案</button>`
        : `<button class="btn btn-primary" data-act="submit" ${pending && pending.picked.length ? '' : 'disabled'}>提交答案</button>
           <button class="btn btn-ghost" data-act="skip">跳过</button>`;

    return `
      <header class="quiz-top">
        <button class="icon-btn" data-act="route" data-route="${bank === 'fill' ? 'fill' : 'home'}" aria-label="返回">${I.home}</button>
        <div class="quiz-meta">
          <span class="pill">${BANKS[bank].label} · ${MODE_SHORT[session.mode] || '刷题'}</span>
          <span class="muted">${session.cursor + 1} / ${total}</span>
        </div>
        <button class="icon-btn" data-act="quit" aria-label="结束本次刷题">${I.refresh}</button>
      </header>
      <div class="progress"><div class="progress-fill" style="width:${(session.cursor / total) * 100}%"></div></div>
      <article class="question">
        <p class="q-tag">${esc(q.chapter)} · ${esc(q.section)}（原书第 ${q.no} 题）${
          bank === 'choice' && q.type === 'multi' ? '<span class="pill pill-multi">多选</span>' : ''}${
          bank === 'fill' ? `<span class="pill pill-fill">${q.blanks.length} 个空</span>` : ''}</p>
        <h2 class="q-stem">${bank === 'fill' ? '把空填上' : rich(q.stem)}</h2>
        ${body}
        ${verdict}
        <div class="actions">${actions}</div>
      </article>`;
  }

  function viewResult(session) {
    const total = session.ids.length;
    const done = answeredCount(session);
    const right = correctCount(session);
    const rate = done ? Math.round((right / done) * 100) : 0;
    const used = (session.finishedAt || Date.now()) - session.startedAt;
    const bank = session.bank || 'choice';
    const wrongInSession = Object.entries(session.responses || {})
      .filter(([, r]) => !r.correct)
      .map(([id]) => Number(id));

    const wrongList = wrongInSession.length
      ? `<section class="result-wrong">
           <h3>本次错题（${wrongInSession.length}）</h3>
           <ul>${wrongInSession.map(id => {
             const q = BY_ID[bank].get(id);
             return `<li><span class="pill">${esc(q.chapter.replace(/^第.章\s*/, ''))}</span> ${rich(q.stem)}</li>`;
           }).join('')}</ul>
         </section>`
      : '';

    return `
      <header class="quiz-top">
        <button class="icon-btn" data-act="route" data-route="${bank === 'fill' ? 'fill' : 'home'}" aria-label="返回">${I.home}</button>
        <div class="quiz-meta"><span class="pill">${BANKS[bank].label} · ${MODE_LABEL[session.mode] || '刷题'}</span><span class="muted">已完成</span></div>
        <span class="icon-btn icon-btn-ghost"></span>
      </header>
      <article class="result">
        <h2 class="result-title">本轮完成</h2>
        <div class="result-grid">
          <div><b>${right}/${done}</b><span>答对</span></div>
          <div><b>${rate}%</b><span>正确率</span></div>
          <div><b>${formatDuration(used)}</b><span>用时</span></div>
        </div>
        ${wrongList}
        <div class="actions">
          <button class="btn btn-primary" data-act="start" data-bank="${bank}" data-mode="${session.mode}">再来一轮 ${I.arrow}</button>
          <button class="btn btn-ghost" data-act="route" data-route="wrong">看错题本</button>
        </div>
      </article>`;
  }

  function viewWrong() {
    const bank = store.bank === 'fill' ? 'fill' : 'choice';
    const ids = wrongIds(bank);
    const head = `<header class="quiz-top">
        <button class="icon-btn" data-act="route" data-route="${bank === 'fill' ? 'fill' : 'home'}" aria-label="返回">${I.home}</button>
        <div class="quiz-meta"><span class="pill">错题本 · ${BANKS[bank].label}</span><span class="muted">${ids.length} 题</span></div>
        <span class="icon-btn icon-btn-ghost"></span>
      </header>`;

    if (!ids.length) {
      return `${bankTabs(bank)}${head}
        <div class="empty">${I.empty}<p>${BANKS[bank].label}的错题本是空的</p><span class="muted">刷题时答错的题会自动进这里</span></div>`;
    }
    const items = ids.map(id => {
      const q = BY_ID[bank].get(id);
      const w = (store.wrong[bank] || {})[id] || {};
      const ans = bank === 'fill' ? q.blanks.map(b => rich(b.display)).join('　|　') : q.answer;
      return `<li>
        <button class="wrong-item" data-act="goto" data-bank="${bank}" data-id="${id}">
          <p class="q-tag">${esc(q.chapter)} · ${esc(q.section)}（第 ${q.no} 题）</p>
          <p class="wrong-stem">${rich(q.stem)}</p>
          <p class="wrong-meta"><span class="pill">错 ${w.count || 1} 次</span><span class="muted">答案 ${ans}</span></p>
        </button>
      </li>`;
    }).join('');

    return `${bankTabs(bank)}${head}
      <ul class="wrong-list">${items}</ul>
      <div class="actions">
        <button class="btn btn-primary" data-act="start" data-bank="${bank}" data-mode="wrong">开始刷错题 ${I.arrow}</button>
      </div>`;
  }

  function viewStats() {
    const bank = store.bank === 'fill' ? 'fill' : 'choice';
    const stats = bankStats(bank);
    const list = BANKS[bank].list;
    const chapters = [...new Set(list.map(q => q.chapter))];
    const rows = chapters.map(ch => {
      const all = list.filter(q => q.chapter === ch);
      const seen = all.filter(q => (store.seen[bank] || {})[q.id]);
      const right = all.filter(q => (store.seen[bank] || {})[q.id] && (store.seen[bank] || {})[q.id].correct > 0);
      const pct = all.length ? Math.round((seen.length / all.length) * 100) : 0;
      return `<li>
        <div class="stat-row">
          <span>${esc(ch)}</span>
          <span class="muted">${seen.length}/${all.length} · 对 ${right.length}</span>
        </div>
        <div class="progress"><div class="progress-fill" style="width:${pct}%"></div></div>
      </li>`;
    }).join('');

    return `${bankTabs(bank)}
      <header class="quiz-top">
        <button class="icon-btn" data-act="route" data-route="${bank === 'fill' ? 'fill' : 'home'}" aria-label="返回">${I.home}</button>
        <div class="quiz-meta"><span class="pill">统计 · ${BANKS[bank].label}</span></div>
        <span class="icon-btn icon-btn-ghost"></span>
      </header>
      <article class="stats">
        <div class="result-grid">
          <div><b>${stats.seen}/${list.length}</b><span>已做题库</span></div>
          <div><b>${stats.accuracy === null ? '—' : stats.accuracy + '%'}</b><span>总正确率</span></div>
          <div><b>${wrongIds(bank).length}</b><span>错题</span></div>
        </div>
        <ul class="stat-list">${rows}</ul>
      </article>`;
  }

  function render() {
    const route = currentRoute();
    let html;
    if (route === 'quiz') html = viewQuiz();
    else if (route === 'wrong') html = viewWrong();
    else if (route === 'stats') html = viewStats();
    else if (route === 'fill') { store.bank = 'fill'; html = viewFillHome(); }
    else { store.bank = 'choice'; html = viewChoiceHome(); }
    app.innerHTML = html;
  }

  /* ---------------- actions ---------------- */

  function doStart(bank, mode) {
    store.bank = mode === undefined && bank ? bank : (bank || 'choice');
    let ids;
    if (mode === 'wrong') ids = wrongIds(bank);
    else ids = BANKS[bank].list.map(q => q.id);
    if (mode === 'random') ids = shuffle(ids);
    startSession(bank, mode, ids);
  }

  function currentQuestion(session) {
    return BY_ID[session.bank].get(session.ids[session.cursor]);
  }

  function ensurePending(session, q) {
    if (!session.pending || session.pending.id !== q.id) {
      session.pending = { id: q.id, picked: [], submitted: false, correct: false };
    }
    return session.pending;
  }

  function doPick(key) {
    const session = activeSession();
    if (!session || session.bank !== 'choice') return;
    const q = currentQuestion(session);
    if (!q) return;
    if (session.pending && session.pending.submitted) return;

    const pending = ensurePending(session, q);
    const picked = pending.picked;
    if (q.type === 'multi') {
      const at = picked.indexOf(key);
      if (at >= 0) picked.splice(at, 1);
      else picked.push(key);
      picked.sort();
    } else {
      pending.picked = [key];
    }
    session.updatedAt = Date.now();
    save();
    render();
  }

  // 填空题：收集输入框当前值
  function collectBlanks(session, q) {
    const inputs = app.querySelectorAll('input[data-blank]');
    const values = new Array(q.blanks.length).fill('');
    inputs.forEach(el => {
      const idx = Number(el.dataset.blank);
      values[idx] = el.value;
    });
    return values;
  }

  function doSubmit() {
    const session = activeSession();
    if (!session) return;
    const q = currentQuestion(session);
    if (!q) return;
    const bank = session.bank || 'choice';

    if (bank === 'fill') {
      const pending = ensurePending(session, q);
      const values = collectBlanks(session, q);
      pending.picked = values;
      if (!values.some(v => String(v).trim())) {
        showToast('先把空填上');
        return;
      }
      const correct = q.blanks.every((b, i) => blankMatches(b, values[i]));
      pending.submitted = true;
      pending.correct = correct;
      session.responses[q.id] = { picked: values, correct };
      session.updatedAt = Date.now();
      recordAnswer(bank, q.id, correct);
      save();
      render();
      return;
    }

    if (!session.pending || !session.pending.picked.length) {
      showToast('先选一个答案');
      return;
    }
    const picked = session.pending.picked.slice();
    const correct = picked.slice().sort().join('') === q.answer.split('').sort().join('');
    session.pending.submitted = true;
    session.pending.correct = correct;
    session.responses[q.id] = { picked, correct };
    session.updatedAt = Date.now();
    recordAnswer(bank, q.id, correct);
    save();
    render();
  }

  function doReveal() {
    const session = activeSession();
    if (!session || session.bank !== 'fill') return;
    const q = currentQuestion(session);
    if (!q) return;
    const pending = ensurePending(session, q);
    if (pending.submitted) return;
    const values = collectBlanks(session, q);
    pending.picked = values;
    pending.submitted = true;
    pending.correct = false;
    session.responses[q.id] = { picked: values, correct: false };
    session.updatedAt = Date.now();
    recordAnswer('fill', q.id, false);
    save();
    render();
    showToast('已看答案，这题记入错题本');
  }

  function doNext() {
    const session = activeSession();
    if (!session) return;
    session.cursor += 1;
    session.pending = null;
    session.updatedAt = Date.now();
    if (session.cursor >= session.ids.length) {
      session.finished = true;
      session.finishedAt = Date.now();
    }
    save();
    render();
  }

  function doSkip() {
    const session = activeSession();
    if (!session) return;
    session.pending = null;
    session.cursor += 1;
    session.updatedAt = Date.now();
    if (session.cursor >= session.ids.length) {
      session.finished = true;
      session.finishedAt = Date.now();
    }
    save();
    render();
  }

  function doQuit() {
    const session = activeSession();
    if (session && !session.finished) {
      session.finished = true;
      session.finishedAt = Date.now();
      save();
    }
    showToast('本轮已结束，进度已保存');
    navigate(store.bank === 'fill' ? 'fill' : 'home');
  }

  function doReset() {
    if (!window.confirm('清空所有刷题记录、错题本和统计？此操作不可撤销。')) return;
    store = defaultStore();
    save();
    render();
    showToast('已重置');
  }

  /* ---------------- events ---------------- */

  app.addEventListener('click', event => {
    const target = event.target.closest('[data-act]');
    if (!target) return;
    const act = target.dataset.act;

    if (act === 'start') doStart(target.dataset.bank || store.bank || 'choice', target.dataset.mode);
    else if (act === 'route') navigate(target.dataset.route);
    else if (act === 'pick') doPick(target.dataset.key);
    else if (act === 'submit') doSubmit();
    else if (act === 'reveal') doReveal();
    else if (act === 'next') doNext();
    else if (act === 'skip') doSkip();
    else if (act === 'quit') doQuit();
    else if (act === 'reset') doReset();
    else if (act === 'continue') {
      const key = target.dataset.key;
      if (key && store.sessions[key]) {
        store.activeKey = key;
        store.bank = store.sessions[key].bank;
        save();
        navigate('quiz');
      }
    } else if (act === 'goto') {
      const bank = target.dataset.bank || 'choice';
      const id = Number(target.dataset.id);
      const key = `${bank}-wrong`;
      store.sessions[key] = newSession(bank, 'wrong', [id]);
      store.activeKey = key;
      store.lastKey = key;
      store.bank = bank;
      save();
      navigate('quiz');
    }
  });

  app.addEventListener('keydown', event => {
    if (event.key !== 'Enter') return;
    const el = event.target;
    if (el && el.matches && el.matches('input[data-blank]')) {
      event.preventDefault();
      const session = activeSession();
      const q = session && currentQuestion(session);
      const submitted = session && session.pending && session.pending.submitted;
      if (submitted) doNext();
      else if (q && Number(el.dataset.blank) + 1 < q.blanks.length) {
        const next = app.querySelector(`input[data-blank="${Number(el.dataset.blank) + 1}"]`);
        if (next) next.focus();
      } else doSubmit();
    }
  });

  document.addEventListener('keydown', event => {
    if (currentRoute() !== 'quiz') return;
    const session = activeSession();
    if (!session || session.bank !== 'choice') return;
    const key = event.key.toUpperCase();
    const pending = session.pending;

    if (LETTERS.includes(key)) {
      event.preventDefault();
      doPick(key);
    } else if (key === 'ENTER' || key === ' ') {
      event.preventDefault();
      if (pending && pending.submitted) doNext();
      else doSubmit();
    } else if (key >= '1' && key <= '4') {
      event.preventDefault();
      doPick(LETTERS[Number(key) - 1]);
    }
  });

  window.addEventListener('hashchange', render);

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  render();
})();
