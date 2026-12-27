// 无浏览器环境下的 app.js 逻辑自测：node tools/test_logic.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const base = path.resolve(__dirname, '..');
const handlers = {};
const storage = {};

// —— 极简 DOM 桩 ——
let inputs = [];
const appEl = {
  _html: '',
  addEventListener(type, fn) { handlers[type] = fn; },
  set innerHTML(v) { this._html = v; },
  get innerHTML() { return this._html; },
  querySelectorAll(sel) {
    return sel === 'input[data-blank]' ? inputs : [];
  },
  querySelector(sel) {
    const m = /input\[data-blank="(\d+)"\]/.exec(sel);
    if (m) return inputs.find(el => String(el.dataset.blank) === m[1]) || null;
    return null;
  }
};
const toastEl = { textContent: '', classList: { add() {}, remove() {} } };

global.window = global;
global.localStorage = {
  getItem: k => (k in storage ? storage[k] : null),
  setItem: (k, v) => { storage[k] = String(v); }
};
global.document = {
  getElementById: id => (id === 'app' ? appEl : toastEl),
  addEventListener: (type, fn) => { handlers['doc:' + type] = fn; }
};
global.location = { hash: '#/home' };
global.window.addEventListener = (type, fn) => { handlers['win:' + type] = fn; };
global.scrollTo = () => {};
global.confirm = () => true;
global.navigator = {};

function load(file) {
  vm.runInThisContext(fs.readFileSync(path.join(base, file), 'utf8'), { filename: file });
}
load('data/questions.js');
load('data/fills.js');
load('app.js');

let bad = 0;
const ok = (cond, msg, extra) => {
  if (cond) console.log('  ✓', msg);
  else { console.error('  ✗', msg, extra === undefined ? '' : String(extra).slice(0, 300)); bad++; }
};

function click(act, data = {}) {
  const el = { dataset: { act, ...data } };
  handlers.click({ target: { closest: sel => (sel === '[data-act]' ? el : null) } });
}
function setHash(h) {
  global.location.hash = h;
  if (handlers['win:hashchange']) handlers['win:hashchange']();
}
function makeInputs(values) {
  inputs = values.map((v, i) => ({
    value: v,
    dataset: { blank: String(i) },
    matches: s => s === 'input[data-blank]',
    focus() {}
  }));
}
const app = () => appEl.innerHTML;
const saved = () => JSON.parse(storage['probability-quiz-v1'] || '{}');
const QS = () => window.QUESTIONS;
const FS = () => window.FILLS;

/* ================= 选择题 ================= */
console.log('— 首页 / 选择题 —');
ok(app().includes('随身刷题'), '渲染首页标题');
ok(app().includes('选择题 <span>58') && app().includes('填空题 <span>19'), '两个板块 tab 都在');
ok(app().includes('58 道选择题'), '选择题题数显示 58');

click('start', { bank: 'choice', mode: 'order' });
setHash('#/quiz');
const q1 = QS()[0];
ok(app().includes('1 / 58'), '进入选择题第 1 题');
ok(app().includes(q1.stem.slice(0, 8)), '题面正确');

const wrongKey = ['A', 'B', 'C', 'D'].find(k => k !== q1.answer);
click('pick', { key: wrongKey });
click('submit');
ok(app().includes('答错'), '选择题答错判定');
ok(app().includes('公式与思路'), '解析区出现');
let st = saved();
ok(Object.keys(st.wrong.choice).length === 1, '错题进选择题错题本');
ok(Object.keys(st.wrong.fill).length === 0, '填空题错题本不受影响');
click('next');
const q2 = QS()[1];
click('pick', { key: q2.answer });
click('submit');
ok(app().includes('答对'), '选择题答对判定');
st = saved();
ok(st.seen.choice[q2.id].correct === 1, '选择题答对记账');

/* ================= 填空题 ================= */
console.log('— 填空题板块 —');
click('route', { route: 'fill' });
setHash('#/fill');
ok(app().includes('19 道填空题'), '填空题首页显示 19 道');
ok(app().includes('26 个空'), '填空题首页显示 26 个空');
ok(app().includes('bank-tab is-active'), '填空题 tab 高亮');

click('start', { bank: 'fill', mode: 'order' });
setHash('#/quiz');
const f1 = FS()[0];   // P(A|B)=0.5, P(A∪B)=0.8
ok(app().includes('1 / 19'), '进入填空题第 1 题');
ok(app().includes('填空题 · 顺序'), '顶部标签显示填空题');
ok(app().includes('data-blank="0"') && app().includes('data-blank="1"'), '两个空都渲染出输入框');
ok(app().includes('2 个空都要填对才算对'), '多空提示出现');

makeInputs(['0.5', '0.8']);
click('submit');
ok(app().includes('全对'), '小数写法 0.5 / 0.8 判对');
ok(app().includes('0.5　|　0.8'), '显示标准答案 0.5 | 0.8');
st = saved();
ok(st.seen.fill[f1.id].correct === 1, '填空题答对记账');
ok(!(f1.id in st.wrong.fill), '答对不进填空题错题本');

click('next');
const f2 = FS()[1];   // 1/5
makeInputs(['0.2']);
click('submit');
ok(app().includes('全对'), '第 2 题 0.2 判对（等价于 1/5）');

click('next');
const f3 = FS()[2];   // 0.25
makeInputs(['0.5']);
click('submit');
ok(app().includes('有错'), '错答判错');
ok(app().includes('0.25'), '判错后给出正确答案');
st = saved();
ok(f3.id in st.wrong.fill, '错答进填空题错题本');

click('next');
const f4 = FS()[3];   // 3/8
makeInputs(['']);
click('reveal');
ok(app().includes('有错') && app().includes('3/8'), '看答案：判错并显示答案');
st = saved();
ok(f4.id in st.wrong.fill, '看答案记入错题本');

/* ================= 归一化细节 ================= */
console.log('— 答案归一化 —');
click('quit');
const jumpTo = id => {
  const s = saved();
  s.sessions['fill-order'] = {
    bank: 'fill', mode: 'order', ids: [id], cursor: 0, responses: {}, pending: null,
    startedAt: Date.now(), updatedAt: Date.now(), finished: false, finishedAt: null
  };
  s.activeKey = 'fill-order';
  s.bank = 'fill';
  storage['probability-quiz-v1'] = JSON.stringify(s);
  appEl.innerHTML = '';
  load('app.js');
  setHash('#/quiz');
};
const cube = FS().find(q => q.stem.includes('X³'));
jumpTo(cube.id);
makeInputs(['F(y^(1/3))']);
click('submit');
ok(app().includes('全对'), 'F(y^(1/3)) 与 F(∛y) 等价，判对');
jumpTo(cube.id);
makeInputs(['F（∛y）']);
click('submit');
ok(app().includes('全对'), '全角括号 F（∛y）也判对');

const phiQ = FS().find(q => q.explain.includes('Φ(x)'));
jumpTo(phiQ.id);
makeInputs([' Φ(x) ']);
click('submit');
ok(app().includes('全对'), 'Φ(x) 前后加空格仍判对');

const twoBlank = FS().find(q => q.blanks.length === 3);   // p39 Q1：2 | 0.25 | N(2,0.25)
jumpTo(twoBlank.id);
makeInputs(['2', '1/4', 'N(2，1/4)']);
click('submit');
ok(app().includes('全对'), '三个空用等价写法（1/4、全角逗号）全判对');

/* ================= 错题模式 / 恢复 ================= */
console.log('— 错题模式与恢复 —');
click('route', { route: 'wrong' });
setHash('#/wrong');
ok(app().includes('错题本 · 填空题'), '错题本显示填空题的错题');

click('start', { bank: 'fill', mode: 'wrong' });
setHash('#/quiz');
ok(app().includes('填空题 · 错题'), '进入填空题错题模式');
const wq = FS().find(q => (saved().wrong.fill || {})[q.id]);
makeInputs(wq.blanks.map(b => b.display));
click('submit');
ok(app().includes('全对'), '错题填对');
st = saved();
ok(!(wq.id in st.wrong.fill), '填对后自动移出错题本');

appEl.innerHTML = '';
load('app.js');
setHash('#/fill');
ok(app().includes('继续上次') && app().includes('填空题'), '填空题首页出现「继续上次」');
click('continue', { key: 'fill-order' });
setHash('#/quiz');
ok(app().includes('填空题 · ') && app().includes('quiz-top'), '继续上次回到填空题会话');

/* ================= v1 → v2 迁移 ================= */
console.log('— 旧数据迁移 —');
storage['probability-quiz-v1'] = JSON.stringify({
  version: 1,
  sessions: { order: { mode: 'order', ids: [1, 2], cursor: 1, responses: {}, pending: null, startedAt: 1, updatedAt: 2, finished: false } },
  wrong: { 5: { count: 1, lastAt: 1 } },
  seen: { 5: { attempts: 1, correct: 0 } },
  lastSession: 'order',
  activeMode: 'order'
});
appEl.innerHTML = '';
load('app.js');
setHash('#/home');
ok(app().includes('继续上次'), '迁移后首页仍能续做');
ok(app().includes('选择题 · 顺序刷题'), 'v1 会话迁成选择题的顺序刷题');
ok(app().includes('已做 0 / 2'), 'v1 会话进度保留');
ok(app().includes('<b>1</b><span>错题</span>'), 'v1 错题计入选择题错题本');
click('continue', { key: 'choice-order' });
setHash('#/quiz');
st = saved();
ok(st.sessions['choice-order'] && st.sessions['choice-order'].cursor === 1, 'v1 会话迁到 choice-order');
ok(st.wrong.choice['5'] && Object.keys(st.wrong.fill).length === 0, 'v1 错题迁到 choice 桶');
ok(st.activeKey === 'choice-order', 'v1 activeMode 迁到 activeKey');
ok(st.seen.choice['5'] && Object.keys(st.seen.fill).length === 0, 'v1 统计迁到 choice 桶');

console.log(bad ? `\n✗ 有 ${bad} 项失败` : '\n✓ 交互逻辑自测全部通过（选择题 + 填空题 + 迁移）');
process.exit(bad ? 1 : 0);
