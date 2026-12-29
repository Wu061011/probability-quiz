// 验证填空 #6 的答案已修正：node tools/check_fix.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const base = path.resolve(__dirname, '..');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(base, 'data', 'fills.js'), 'utf8'), sandbox);
const q = sandbox.window.FILLS.find(x => x.stem.includes('分布律为'));
console.log('id =', q.id);
console.log('blanks =', JSON.stringify(q.blanks));
console.log('explain head =', q.explain.slice(0, 90));

// 按题面重算一遍
const P00 = 0.4, P11 = 0.1;
// 归一：A + B = 0.5；独立：A = (0.4 + A) * (A + B)
const A = Number(((0.4 * 0.5) / (1 - 0.5)).toFixed(6));
const B = Number((0.5 - A).toFixed(6));
console.log('recomputed A =', A, 'B =', B);
const okA = q.blanks[0].accept.includes(String(A));
const okB = q.blanks[1].accept.includes(String(B));
console.log(okA && okB ? 'OK: 答案与重算一致' : 'MISMATCH');
