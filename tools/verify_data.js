// 数据与逻辑校验：node tools/verify_data.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const base = path.resolve(__dirname, '..');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(base, 'data', 'questions.js'), 'utf8'), sandbox);

const Q = sandbox.window.QUESTIONS;
const META = sandbox.window.QUIZ_META;

let bad = 0;
const fail = msg => { console.error('✗', msg); bad++; };

if (!Array.isArray(Q) || !Q.length) fail('QUESTIONS 为空');
if (META.count !== Q.length) fail(`META.count=${META.count} 与题数 ${Q.length} 不符`);

const ids = new Set();
Q.forEach((q, i) => {
  const tag = `#${q.id} ${q.chapter}/${q.section} 第${q.no}题`;
  if (ids.has(q.id)) fail(`${tag} id 重复`);
  ids.add(q.id);
  if (q.id !== i + 1) fail(`${tag} id 不连续`);
  if (!Array.isArray(q.options) || q.options.length !== 4) fail(`${tag} 选项数量不是 4`);
  else if (q.options.map(o => o.key).join('') !== 'ABCD') fail(`${tag} 选项键不是 ABCD`);
  if (!/^[ABCD]+$/.test(q.answer)) fail(`${tag} answer 非法: ${q.answer}`);
  if (q.type === 'single' && q.answer.length !== 1) fail(`${tag} 单选答案长度 ${q.answer.length}`);
  if (q.type === 'multi' && q.answer.length < 2) fail(`${tag} 多选答案长度 ${q.answer.length}`);
  if (!q.stem || !q.explain) fail(`${tag} 缺题干或解析`);
  if (!q.options.every(o => o.text && o.text.trim())) fail(`${tag} 有空白选项`);
});

// 答案分布
const dist = {};
Q.forEach(q => { dist[q.answer] = (dist[q.answer] || 0) + 1; });
const types = Q.reduce((a, q) => (a[q.type] = (a[q.type] || 0) + 1, a), {});

// HTML 标记白名单检查
const allowed = /^(u|sup|sub)$/;
const tagRe = /<\/?([a-zA-Z]+)[^>]*>/g;
Q.forEach(q => {
  const blob = q.stem + q.options.map(o => o.text).join('') + q.explain;
  let m;
  while ((m = tagRe.exec(blob)) !== null) {
    if (!['u', 'sup', 'sub', 'i', 'b'].includes(m[1].toLowerCase())) {
      fail(`#${q.id} 出现未允许的标签 <${m[1]}>`);
    }
  }
});

console.log('题目总数:', Q.length, '| 类型:', JSON.stringify(types));
console.log('答案分布:', JSON.stringify(dist));
console.log('章节:', META.chapters.map(c => `${c}:${Q.filter(q => q.chapter === c).length}`).join(' | '));
if (bad) { console.error(`\n校验失败 ${bad} 项`); process.exit(1); }
console.log('\n✓ 题库校验全部通过');
