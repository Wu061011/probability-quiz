// 无浏览器环境下的 app.js 逻辑自测：node tools/test_logic.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const base = path.resolve(__dirname, '..');
const handlers = {};
const storage = {};

const appEl = {
  _html: '',
  addEventListener(type, fn) { handlers[type] = fn; },
  set innerHTML(v) { this._html = v; },
  get innerHTML() { return this._html; }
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

// 模拟浏览器：改 hash 会触发 hashchange → app 重新渲染
function setHash(h) {
  global.location.hash = h;
  if (handlers['win:hashchange']) handlers['win:hashchange']();
}
global.confirm = () => true;
global.navigator = {};

function load(file) {
  vm.runInThisContext(fs.readFileSync(path.join(base, file), 'utf8'), { filename: file });
}
load('data/questions.js');
load('app.js');

let bad = 0;
const ok = (cond, msg, extra) => {
  if (cond) console.log('  ✓', msg);
  else { console.error('  ✗', msg, extra ?? ''); bad++; }
};

// 点击模拟
function click(act, data = {}) {
  const el = { dataset: { act, ...data } };
  handlers.click({ target: { closest: sel => (sel === '[data-act]' ? el : null) } });
}
const app = () => appEl.innerHTML;
const saved = () => JSON.parse(storage['probability-quiz-v1'] || '{}');

console.log('— 首页 —');
ok(app().includes('随身刷题'), '渲染首页标题');
ok(app().includes('顺序刷题') && app().includes('随机刷题') && app().includes('错题练习'), '三个模式入口都在');
ok(app().includes('58 道选择题'), '题数显示 58');

console.log('— 顺序刷题 → 答题 → 判分 —');
click('start', { mode: 'order' });
setHash('#/quiz');
ok(handlers.click && app().includes('1 / 58'), '进入第 1 题', app().slice(0, 120));
const firstQ = sandboxQuestions()[0];
ok(app().includes(firstQ.stem.slice(0, 8)), '题面是第 1 题');
ok(app().includes('提交答案'), '未作答时显示提交按钮');

// 选一个错答案
const wrongKey = ['A', 'B', 'C', 'D'].find(k => k !== firstQ.answer);
click('pick', { key: wrongKey });
ok(app().includes('opt-picked'), '选中态已渲染');
click('submit');
ok(app().includes('答错'), '答错判定正确');
ok(app().includes('公式与思路'), '解析区出现（公式先行）');
ok(app().includes(firstQ.explain.slice(0, 10)), '解析文本取自题库');
let st = saved();
ok(Object.keys(st.wrong).length === 1, '错题进入错题本');
ok(st.seen[firstQ.id].attempts === 1 && st.seen[firstQ.id].correct === 0, '统计记账 attempts=1, correct=0');

click('next');
ok(app().includes('2 / 58'), '进入第 2 题');

// 答对第 2 题
const q2 = sandboxQuestions()[1];
click('pick', { key: q2.answer });
click('submit');
ok(app().includes('答对'), '答对判定正确');
st = saved();
ok(st.seen[q2.id].correct === 1, '答对记账 correct=1');
ok(!(q2.id in st.wrong), '答对的题不进错题本');

console.log('— 刷新页面后进度可恢复 —');
// 模拟刷新：重新执行 app.js（localStorage 还在）
appEl.innerHTML = '';
load('app.js');
setHash('#/home');
click('continue');
ok(app().includes('顺序'), '首页「继续上次」可续做', app().slice(0, 200));

console.log('— 错题模式 —');
click('start', { mode: 'wrong' });
ok(app().includes('1 / 1'), '错题模式只出 1 题');
click('pick', { key: firstQ.answer });
click('submit');
ok(app().includes('答对'), '错题答对');
st = saved();
ok(Object.keys(st.wrong).length === 0, '答对后自动移出错题本');

console.log('— 多选题 —');
const multiId = sandboxQuestions().find(q => q.type === 'multi').id;
const multiQ = sandboxQuestions().find(q => q.type === 'multi');
// 直接跳到多选那一题
st = saved();
st.sessions.order = {
  mode: 'order', ids: [multiId], cursor: 0, responses: {}, pending: null,
  startedAt: Date.now(), updatedAt: Date.now(), finished: false, finishedAt: null
};
st.activeMode = 'order';
storage['probability-quiz-v1'] = JSON.stringify(st);
appEl.innerHTML = '';
load('app.js');
setHash('#/quiz');
ok(app().includes('多选'), '多选题有「多选」标记');
// 只选一个就提交 → 应判错
click('pick', { key: multiQ.answer[0] });
click('submit');
ok(app().includes('答错'), '多选只选一个判错');
// 下一轮全选对
click('next');
ok(app().includes('本轮完成'), '最后一题后进入结果页');
ok(app().includes('本次错题'), '结果页列出本次错题');

console.log('— 键盘快捷键 —');
st = saved();
st.sessions.order = {
  mode: 'order', ids: [1, 2], cursor: 0, responses: {}, pending: null,
  startedAt: Date.now(), updatedAt: Date.now(), finished: false, finishedAt: null
};
storage['probability-quiz-v1'] = JSON.stringify(st);
appEl.innerHTML = '';
load('app.js');
setHash('#/quiz');
handlers['doc:keydown']({ key: 'a', preventDefault() {} });
ok(app().includes('opt-picked'), '键盘 A 可选项');
handlers['doc:keydown']({ key: 'Enter', preventDefault() {} });
ok(app().includes('答对') || app().includes('答错'), '键盘 Enter 可提交');

function sandboxQuestions() { return window.QUESTIONS; }

console.log(bad ? `\n✗ 有 ${bad} 项失败` : '\n✓ 交互逻辑自测全部通过');
process.exit(bad ? 1 : 0);
