// 40 张学习通截图 ↔ 题库查重：node tools/dedupe_photos.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const base = path.resolve(__dirname, '..');
const sb = { window: {} };
vm.createContext(sb);
for (const f of ['data/questions.js', 'data/fills.js']) {
  vm.runInContext(fs.readFileSync(path.join(base, f), 'utf8'), sb);
}
const CH = sb.window.QUESTIONS;
const FL = sb.window.FILLS;

// [照片号, 类型, 截图里的官方答案, 题库章, 节关键字, 题号]
const MAP = [
  ['0628', 'choice', 'D', '第六章', '第三节', 3],
  ['0629', 'choice', 'A', '第六章', '第三节', 4],
  ['0630', 'choice', 'B', '第六章', '第三节', 5],
  ['0631', 'fill', '弃真错误/取伪错误', '第六章', '第三节', 1],
  ['0632', 'fill', '越小/越小', '第六章', '第三节', 2],
  ['0633', 'choice', 'D', '第六章', '第二节', 1],
  ['0634', 'choice', 'C', '第六章', '第二节', 2],
  ['0635', 'choice', 'D', '第六章', '第一节', 1],
  ['0636', 'choice', 'B', '第六章', '第一节', 2],
  ['0637', 'choice', 'B', '第六章', '第一节', 3],
  ['0638', 'multi', 'A,B,D / B', '第六章', '第一节', 4],
  ['0639', 'choice', 'A', '第五章', '第二节', 1],
  ['0640', 'choice', 'C', '第五章', '第二节', 2],
  ['0641', 'choice', 'C', '第五章', '第二节', 3],
  ['0642', 'choice', 'C', '第五章', '第三节', 3],
  ['0643', 'choice', 'B', '第五章', '第三节', 4],
  ['0644', 'choice', 'B', '第五章', '第三节', 5],
  ['0645', 'fill', 'a', '第三章', '第一节', 3],
  ['0646', 'choice', 'B', '第三章', '总习题三', 1],
  ['0647', 'choice', 'B', '第三章', '总习题三', 2],
  ['0648', 'choice', 'A', '第三章', '总习题三', 3],
  ['0649', 'choice', 'B', '第三章', '第二节', 1],
  ['0650', 'choice', 'D', '第三章', '第二节', 2],
  ['0651', 'choice', 'B', '第三章', '第二节', 3],
  ['0652', 'choice', 'C', '第三章', '第二节', 4],
  ['0653', 'choice', 'B', '第二章', '第五节', 1],
  ['0654', 'choice', 'D', '第二章', '第五节', 2],
  ['0655', 'fill', '0.4/0.1', '第二章', '第五节', 3],
  ['0656', 'choice', 'C', '第二章', '第三节', 1],
  ['0657', 'choice', 'A', '第二章', '第三节', 2],
  ['0658', 'choice', 'D', '第二章', '第三节', 3],
  ['0659', 'choice', 'A', '第二章', '第三节', 4],
  ['0660', 'choice', 'B', '第二章', '第三节', 5],
  ['0661', 'choice', 'A', '第二章', '第三节', 6],
  ['0662', 'choice', 'C', '第二章', '第三节', 7],
  ['0663', 'choice', 'C', '第二章', '第二节', 1],
  ['0664', 'choice', 'A', '第二章', '第二节', 2],
  ['0665', 'choice', 'B', '第一章', '总习题一', 1],
  ['0666', 'choice', 'B', '第一章', '总习题一', 2],
  ['0667', 'choice', 'D', '第二章', '第一节', 1],
];

function find(bank, chKey, secKey, no) {
  return bank.find(q => q.chapter.startsWith(chKey) && q.section.includes(secKey) && q.no === no);
}

let dup = 0, miss = 0, mismatch = 0;
for (const [photo, type, official, chKey, secKey, no] of MAP) {
  const inChoice = find(CH, chKey, secKey, no);
  const inFill = find(FL, chKey, secKey, no);
  const hit = inChoice || inFill;
  let answer = '';
  if (hit) {
    dup++;
    answer = inChoice ? inChoice.answer : hit.blanks.map(b => b.display).join('/');
  } else {
    miss++;
  }
  const firstToken = official.split('/')[0].split(',')[0].trim();
  let same = '';
  if (hit) {
    if (inChoice) same = (firstToken === inChoice.answer || official.startsWith(inChoice.answer)
      || official.split('/')[0].trim().split(',').join('') === inChoice.answer) ? 'OK' : 'DIFF';
    else same = hit.blanks[0].accept.some(a => String(a).toLowerCase() === firstToken.toLowerCase()) ? 'OK' : 'DIFF';
    if (same === 'DIFF') mismatch++;
  }
  console.log(`${photo}  ${type.padEnd(6)} 官方=${official.padEnd(16)} → ${hit ? (inChoice ? '选择题' : '填空题') + ' ' + chKey + secKey + ' 第' + no + '题 答案=' + answer : '未找到'} ${same}`);
}
console.log(`\n合计 ${MAP.length} 张 | 重复 ${dup} | 未匹配 ${miss} | 官方答案与题库不一致 ${mismatch}`);
if (miss || mismatch) process.exit(1);
console.log('结论：40 张全部为题库已有题，无可新增；官方答案与题库答案一致。');
