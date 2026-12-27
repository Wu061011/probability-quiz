(() => {
  'use strict';

  const QUESTIONS = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
  const META = window.QUIZ_META || { count: QUESTIONS.length, title: '概率论刷题' };
  const BY_ID = new Map(QUESTIONS.map(q => [q.id, q]));
  const STORAGE_KEY = 'probability-quiz-v1';
  const MODE_LABEL = { order: '顺序刷题', random: '随机刷题', wrong: '错题练习' };
  const MODE_SHORT = { order: '顺序', random: '随机', wrong: '错题' };
  const LETTERS = ['A', 'B', 'C', 'D'];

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
    trash: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13M10 11v5M14 11v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    empty: '<svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21.5v-16Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m9 10 2 2 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* ---------------- store ---------------- */

  function defaultStore() {
    return {
      version: 1,
      sessions: { order: null, random: null, wrong: null },
      wrong: {},
      seen: {},
      lastSession: null,
      activeMode: null
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      const parsed = JSON.parse(raw);
      const base = defaultStore();
      return {
        ...base,
        ...parsed,
        sessions: { ...base.sessions, ...(parsed.sessions || {}) },
        wrong: parsed.wrong || {},
        seen: parsed.seen || {}
      };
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

  // 题库文本自带 <u>/<sup>/<sub> 白名单标记，其余标签一律转义
  function rich(text) {
    const allowed = String(text)
      .replace(/&lt;/g, '\u0001').replace(/&gt;/g, '\u0002');
    let out = esc(allowed);
    out = out
      .replace(/&lt;(\/?)(u|sup|sub|i|b)&gt;/g, '<$1$2>')
      .replace(/\u0001/g, '&lt;').replace(/\u0002/g, '&gt;');
    return out;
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

  /* ---------------- stats ---------------- */

  function answeredCount(session) {
    return session ? Object.keys(session.responses || {}).length : 0;
  }

  function correctCount(session) {
    if (!session) return 0;
    return Object.values(session.responses || {}).filter(r => r.correct).length;
  }

  function overallStats() {
    const seenIds = Object.keys(store.seen || {});
    let attempts = 0;
    let correct = 0;
    for (const item of Object.values(store.seen || {})) {
      attempts += Number(item.attempts) || 0;
      correct += Number(item.correct) || 0;
    }
    return {
      seen: seenIds.length,
      attempts,
      correct,
      accuracy: attempts ? Math.round((correct / attempts) * 100) : null
    };
  }

  function wrongIds() {
    return Object.keys(store.wrong || {}).map(Number).filter(id => BY_ID.has(id));
  }

  /* ---------------- session ---------------- */

  function newSession(mode, ids) {
    const now = Date.now();
    return {
      mode,
      ids: ids.slice(),
      cursor: 0,
      responses: {},
      pending: null,
      startedAt: now,
      updatedAt: now,
      finished: false,
      finishedAt: null
    };
  }

  function startSession(mode, ids) {
    if (mode === 'wrong' && (!ids || !ids.length)) {
      showToast('错题本是空的，先刷几题吧');
      return;
    }
    store.sessions[mode] = newSession(mode, ids);
    store.activeMode = mode;
    store.lastSession = mode;
    save();
    navigate('quiz');
  }

  function activeSession() {
    const mode = store.activeMode || store.lastSession;
    if (!mode) return null;
    return store.sessions[mode] || null;
  }

  function latestUnfinished() {
    if (store.activeMode && store.sessions[store.activeMode] && !store.sessions[store.activeMode].finished) {
      return store.activeMode;
    }
    let best = null;
    for (const mode of ['order', 'random', 'wrong']) {
      const s = store.sessions[mode];
      if (s && !s.finished && (!best || (s.updatedAt || 0) > (store.sessions[best].updatedAt || 0))) best = mode;
    }
    return best;
  }

  function recordAnswer(q, picked, correct) {
    const seen = store.seen[q.id] || { attempts: 0, correct: 0 };
    seen.attempts += 1;
    if (correct) seen.correct += 1;
    store.seen[q.id] = seen;

    if (correct) {
      if (store.wrong[q.id]) {
        delete store.wrong[q.id];
      }
    } else {
      const w = store.wrong[q.id] || { count: 0 };
      w.count += 1;
      w.lastAt = Date.now();
      store.wrong[q.id] = w;
    }
  }

  /* ---------------- views ---------------- */

  function viewHome() {
    const stats = overallStats();
    const unfinished = latestUnfinished();
    const wc = wrongIds().length;
    const acc = stats.accuracy === null ? '—' : stats.accuracy + '%';

    const continueCard = unfinished
      ? `<button class="card card-continue" data-act="continue">
           <div class="card-continue-main">
             <span class="pill">继续上次</span>
             <strong>${MODE_LABEL[unfinished]}</strong>
             <span class="muted">已做 ${answeredCount(store.sessions[unfinished])} / ${store.sessions[unfinished].ids.length} 题</span>
           </div>
           <span class="card-arrow">${I.arrow}</span>
         </button>`
      : '';

    return `
      <header class="hero">
        <p class="hero-kicker">概率论与数理统计 B · 作业册选择题</p>
        <h1 class="hero-title">随身刷题</h1>
        <p class="hero-sub">${META.count} 道选择题，全部来自作业册；每题附公式解析</p>
        <div class="hero-stats">
          <div><b>${stats.seen}</b><span>已做</span></div>
          <div><b>${acc}</b><span>正确率</span></div>
          <div><b>${wc}</b><span>错题</span></div>
        </div>
      </header>

      ${continueCard}

      <section class="modes">
        <button class="mode" data-act="start" data-mode="order">
          <span class="mode-icon mode-order">${I.play}</span>
          <span class="mode-text"><strong>顺序刷题</strong><span class="muted">按作业册章节顺序</span></span>
        </button>
        <button class="mode" data-act="start" data-mode="random">
          <span class="mode-icon mode-random">${I.shuffle}</span>
          <span class="mode-text"><strong>随机刷题</strong><span class="muted">${META.count} 题打乱</span></span>
        </button>
        <button class="mode" data-act="start" data-mode="wrong">
          <span class="mode-icon mode-wrong">${I.book}</span>
          <span class="mode-text"><strong>错题练习</strong><span class="muted">${wc ? wc + ' 道待攻克' : '暂无错题'}</span></span>
        </button>
      </section>

      <nav class="quick">
        <button class="quick-btn" data-act="route" data-route="wrong">${I.book}<span>错题本</span></button>
        <button class="quick-btn" data-act="route" data-route="stats">${I.chart}<span>统计</span></button>
        <button class="quick-btn" data-act="reset">${I.refresh}<span>重置进度</span></button>
      </nav>`;
  }

  function viewQuiz() {
    const session = activeSession();
    if (!session) return viewHome();

    const total = session.ids.length;
    if (session.finished || session.cursor >= total) return viewResult(session);

    const q = BY_ID.get(session.ids[session.cursor]);
    if (!q) return viewHome();

    const pending = session.pending && session.pending.id === q.id ? session.pending : null;
    const judged = pending && pending.submitted;
    const answerKeys = q.answer.split('');

    const options = q.options.map((o, i) => {
      const key = o.key;
      let cls = 'opt';
      if (pending) {
        if (pending.picked.includes(key)) cls += ' opt-picked';
        if (pending.submitted) {
          if (answerKeys.includes(key)) cls += ' opt-right';
          else if (pending.picked.includes(key)) cls += ' opt-wrong';
        }
      }
      return `<button class="${cls}" data-act="pick" data-key="${key}" ${judged ? 'disabled' : ''}>
          <span class="opt-key">${key}</span>
          <span class="opt-text">${rich(o.text)}</span>
        </button>`;
    }).join('');

    const bar = `<div class="progress"><div class="progress-fill" style="width:${(session.cursor / total) * 100}%"></div></div>`;

    const judgePanel = judged
      ? `<div class="verdict ${pending.correct ? 'ok' : 'bad'}">
           <span class="verdict-badge">${pending.correct ? '✓ 答对' : '✗ 答错'}</span>
           <span class="verdict-ans">正确答案：${q.answer}</span>
         </div>
         <div class="explain"><span class="explain-tag">公式与思路</span>${rich(q.explain)}</div>`
      : '';

    const actions = judged
      ? `<button class="btn btn-primary" data-act="next">${session.cursor + 1 >= total ? '看结果' : '下一题'} ${I.arrow}</button>`
      : `<button class="btn btn-primary" data-act="submit" ${pending && pending.picked.length ? '' : 'disabled'}>提交答案</button>
         <button class="btn btn-ghost" data-act="skip">跳过</button>`;

    return `
      <header class="quiz-top">
        <button class="icon-btn" data-act="route" data-route="home" aria-label="返回首页">${I.home}</button>
        <div class="quiz-meta">
          <span class="pill">${MODE_SHORT[session.mode] || '刷题'}</span>
          <span class="muted">${session.cursor + 1} / ${total}</span>
        </div>
        <button class="icon-btn" data-act="quit" aria-label="结束本次刷题">${I.refresh}</button>
      </header>
      ${bar}
      <article class="question">
        <p class="q-tag">${esc(q.chapter)} · ${esc(q.section)}（原书第 ${q.no} 题）${q.type === 'multi' ? '<span class="pill pill-multi">多选</span>' : ''}</p>
        <h2 class="q-stem">${rich(q.stem)}</h2>
        <div class="options ${q.type === 'multi' ? 'is-multi' : ''}">${options}</div>
        ${judgePanel}
        <div class="actions">${actions}</div>
      </article>`;
  }

  function viewResult(session) {
    const total = session.ids.length;
    const done = answeredCount(session);
    const right = correctCount(session);
    const rate = done ? Math.round((right / done) * 100) : 0;
    const used = (session.finishedAt || Date.now()) - session.startedAt;
    const wrongInSession = Object.entries(session.responses || {})
      .filter(([, r]) => !r.correct)
      .map(([id]) => Number(id));

    const wrongList = wrongInSession.length
      ? `<section class="result-wrong">
           <h3>本次错题（${wrongInSession.length}）</h3>
           <ul>${wrongInSession.map(id => {
             const q = BY_ID.get(id);
             return `<li><span class="pill">${esc(q.chapter.replace(/^第.章\s*/, ''))}</span> ${rich(q.stem)}</li>`;
           }).join('')}</ul>
         </section>`
      : '';

    return `
      <header class="quiz-top">
        <button class="icon-btn" data-act="route" data-route="home" aria-label="返回首页">${I.home}</button>
        <div class="quiz-meta"><span class="pill">${MODE_LABEL[session.mode] || '刷题'}</span><span class="muted">已完成</span></div>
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
          <button class="btn btn-primary" data-act="start" data-mode="${session.mode}">再来一轮 ${I.arrow}</button>
          <button class="btn btn-ghost" data-act="route" data-route="wrong">看错题本</button>
        </div>
      </article>`;
  }

  function viewWrong() {
    const ids = wrongIds();
    if (!ids.length) {
      return `
        <header class="quiz-top">
          <button class="icon-btn" data-act="route" data-route="home" aria-label="返回首页">${I.home}</button>
          <div class="quiz-meta"><span class="pill">错题本</span></div>
          <span class="icon-btn icon-btn-ghost"></span>
        </header>
        <div class="empty">${I.empty}<p>错题本是空的</p><span class="muted">刷题时答错的题会自动进这里</span></div>`;
    }
    const items = ids.map(id => {
      const q = BY_ID.get(id);
      const w = store.wrong[id] || {};
      return `<li>
        <button class="wrong-item" data-act="goto" data-id="${id}">
          <p class="q-tag">${esc(q.chapter)} · ${esc(q.section)}（第 ${q.no} 题）</p>
          <p class="wrong-stem">${rich(q.stem)}</p>
          <p class="wrong-meta"><span class="pill">错 ${w.count || 1} 次</span><span class="muted">答案 ${q.answer}</span></p>
        </button>
      </li>`;
    }).join('');

    return `
      <header class="quiz-top">
        <button class="icon-btn" data-act="route" data-route="home" aria-label="返回首页">${I.home}</button>
        <div class="quiz-meta"><span class="pill">错题本</span><span class="muted">${ids.length} 题</span></div>
        <span class="icon-btn icon-btn-ghost"></span>
      </header>
      <ul class="wrong-list">${items}</ul>
      <div class="actions">
        <button class="btn btn-primary" data-act="start" data-mode="wrong">开始刷错题 ${I.arrow}</button>
      </div>`;
  }

  function viewStats() {
    const stats = overallStats();
    const rows = META.chapters.map(ch => {
      const all = QUESTIONS.filter(q => q.chapter === ch);
      const seen = all.filter(q => store.seen[q.id]);
      const right = all.filter(q => store.seen[q.id] && store.seen[q.id].correct > 0);
      const pct = all.length ? Math.round((seen.length / all.length) * 100) : 0;
      return `<li>
        <div class="stat-row">
          <span>${esc(ch)}</span>
          <span class="muted">${seen.length}/${all.length} · 对 ${right.length}</span>
        </div>
        <div class="progress"><div class="progress-fill" style="width:${pct}%"></div></div>
      </li>`;
    }).join('');

    return `
      <header class="quiz-top">
        <button class="icon-btn" data-act="route" data-route="home" aria-label="返回首页">${I.home}</button>
        <div class="quiz-meta"><span class="pill">统计</span></div>
        <span class="icon-btn icon-btn-ghost"></span>
      </header>
      <article class="stats">
        <div class="result-grid">
          <div><b>${stats.seen}/${META.count}</b><span>已做题库</span></div>
          <div><b>${stats.accuracy === null ? '—' : stats.accuracy + '%'}</b><span>总正确率</span></div>
          <div><b>${wrongIds().length}</b><span>错题</span></div>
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
    else html = viewHome();
    app.innerHTML = html;
  }

  /* ---------------- actions ---------------- */

  function doStart(mode) {
    let ids;
    if (mode === 'wrong') ids = wrongIds();
    else ids = QUESTIONS.map(q => q.id);
    if (mode === 'random') ids = shuffle(ids);
    startSession(mode, ids);
  }

  function doPick(key) {
    const session = activeSession();
    if (!session) return;
    const q = BY_ID.get(session.ids[session.cursor]);
    if (!q) return;
    if (session.pending && session.pending.submitted) return;

    if (!session.pending || session.pending.id !== q.id) {
      session.pending = { id: q.id, picked: [], submitted: false, correct: false };
    }
    const picked = session.pending.picked;
    if (q.type === 'multi') {
      const at = picked.indexOf(key);
      if (at >= 0) picked.splice(at, 1);
      else picked.push(key);
      picked.sort();
    } else {
      session.pending.picked = [key];
    }
    session.updatedAt = Date.now();
    save();
    render();
  }

  function doSubmit() {
    const session = activeSession();
    if (!session) return;
    const q = BY_ID.get(session.ids[session.cursor]);
    if (!q) return;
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
    recordAnswer(q, picked, correct);
    save();
    render();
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
    navigate('home');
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

    if (act === 'start') doStart(target.dataset.mode);
    else if (act === 'route') navigate(target.dataset.route);
    else if (act === 'pick') doPick(target.dataset.key);
    else if (act === 'submit') doSubmit();
    else if (act === 'next') doNext();
    else if (act === 'skip') doSkip();
    else if (act === 'quit') doQuit();
    else if (act === 'reset') doReset();
    else if (act === 'continue') {
      const mode = latestUnfinished();
      if (mode) {
        store.activeMode = mode;
        save();
        navigate('quiz');
      }
    } else if (act === 'goto') {
      const id = Number(target.dataset.id);
      const session = newSession('wrong', [id]);
      store.sessions.wrong = session;
      store.activeMode = 'wrong';
      store.lastSession = 'wrong';
      save();
      navigate('quiz');
    }
  });

  document.addEventListener('keydown', event => {
    if (currentRoute() !== 'quiz') return;
    const key = event.key.toUpperCase();
    const session = activeSession();
    if (!session) return;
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
