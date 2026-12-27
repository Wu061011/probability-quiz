// 数据校验：node tools/verify_data.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const base = path.resolve(__dirname, '..');
const sandbox = { window: {}, console };
vm.createContext(sandbox);
for (const f of ['data/questions.js', 'data/fills.js']) {
  vm.runInContext(fs.readFileSync(path.join(base, f), 'utf8'), sandbox);
}

const Q = sandbox.window.QUESTIONS;
const F = sandbox.window.FILLS;
const META = sandbox.window.QUIZ_META;
const FMETA = sandbox.window.FILL_META;

let bad = 0;
const fail = msg => { console.error('✗', msg); bad++; };

/* ---------- 选择题 ---------- */
if (!Array.isArray(Q) || !Q.length) fail('QUESTIONS 为空');
if (META.count !== Q.length) fail(`META.count=${META.count} 与题数 ${Q.length} 不符`);

const ids = new Set();
Q.forEach((q, i) => {
  const tag = `[选]#${q.id} ${q.chapter}/${q.section} 第${q.no}题`;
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

/* ---------- 填空题 ---------- */
if (!Array.isArray(F) || !F.length) fail('FILLS 为空');
if (FMETA.count !== F.length) fail(`FILL_META.count=${FMETA.count} 与题数 ${F.length} 不符`);
const totalBlanks = F.reduce((n, q) => n + q.blanks.length, 0);
if (FMETA.blanks !== totalBlanks) fail(`FILL_META.blanks=${FMETA.blanks} 与实际 ${totalBlanks} 不符`);

const fids = new Set();
F.forEach((q, i) => {
  const tag = `[填]#${q.id} ${q.chapter}/${q.section} 第${q.no}题`;
  if (fids.has(q.id)) fail(`${tag} id 重复`);
  fids.add(q.id);
  if (q.id !== i + 1) fail(`${tag} id 不连续`);
  if (q.type !== 'fill') fail(`${tag} type 必须是 fill`);
  if (!q.stem) fail(`${tag} 缺题干`);
  if (!Array.isArray(q.blanks) || !q.blanks.length) fail(`${tag} 没有空`);
  else {
    const ph = (q.stem.match(/\[\[(\d+)\]\]/g) || []).map(s => Number(s.replace(/\D/g, '')));
    const expect = q.blanks.map((_, k) => k + 1);
    if (ph.join(',') !== expect.join(',')) fail(`${tag} 占位符 [${ph}] 与空数 ${q.blanks.length} 不匹配`);
    q.blanks.forEach((b, k) => {
      if (!Array.isArray(b.accept) || !b.accept.length) fail(`${tag} 第 ${k + 1} 空无 accept`);
      if (!b.display) fail(`${tag} 第 ${k + 1} 空无 display`);
      const acc = new Set(b.accept.map(norm));
      if (b.display && !acc.has(norm(b.display))) fail(`${tag} 第 ${k + 1} 空 display 归一化后不在 accept 中`);
    });
  }
  if (!q.explain) fail(`${tag} 缺解析`);
});

/* ---------- 归一化（与 app.js 的 norm() 保持一致）---------- */
function norm(s) {
  let out = '';
  for (const ch of String(s)) {
    let c = ch.codePointAt(0);
    if (c === 0x3000) c = 0x20;
    else if (c >= 0xff01 && c <= 0xff5e) c -= 0xfee0;
    out += String.fromCodePoint(c);
  }
  return out
    .replace(/\s+/g, '')
    .replace(/，/g, ',')
    .replace(/（/g, '(').replace(/）/g, ')')
    .replace(/[－−–—]/g, '-')
    .replace(/．/g, '.')
    .toLowerCase();
}

/* ---------- 标签白名单 ---------- */
const tagRe = /<\/?([a-zA-Z]+)[^>]*>/g;
[...Q, ...F].forEach(q => {
  const blob = q.stem + (q.options ? q.options.map(o => o.text).join('') : '') + q.explain;
  let m;
  while ((m = tagRe.exec(blob)) !== null) {
    if (!['u', 'sup', 'sub', 'i', 'b'].includes(m[1].toLowerCase())) {
      fail(`#${q.id} 出现未允许的标签 <${m[1]}>`);
    }
  }
});

/* ---------- 汇总 ---------- */
const dist = {};
Q.forEach(q => { dist[q.answer] = (dist[q.answer] || 0) + 1; });
const types = Q.reduce((a, q) => (a[q.type] = (a[q.type] || 0) + 1, a), {});

console.log(`选择题 ${Q.length} 道 | 类型 ${JSON.stringify(types)} | 答案分布 ${JSON.stringify(dist)}`);
console.log(`填空题 ${F.length} 道 | 共 ${totalBlanks} 个空`);
console.log('选择题章节:', META.chapters.map(c => `${c.replace(/^第./, '')}:${Q.filter(q => q.chapter === c).length}`).join(' | '));
const fch = [...new Set(F.map(q => q.chapter))];
console.log('填空题章节:', fch.map(c => `${c.replace(/^第./, '')}:${F.filter(q => q.chapter === c).length}`).join(' | '));

if (bad) { console.error(`\n校验失败 ${bad} 项`); process.exit(1); }
console.log('\n✓ 题库校验全部通过（选择题 + 填空题）');
