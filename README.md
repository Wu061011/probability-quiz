# 概率论与数理统计 · 随身刷题

概率论（B）作业册的网页刷题应用，两个板块：**选择题 58 道**（57 单选 + 1 多选）、**填空题 19 道（26 个空）**，每题附公式解析。

- 在线版：https://wu061011.github.io/probability-quiz/
- 本机双击 `启动刷题.command`；手机同 Wi-Fi 扫码用 `手机访问.command`

## 功能

- 顶部两个板块切换：**选择题 / 填空题**，各自独立的题库、错题本、统计
- 三种模式：**顺序**（按作业册章节）、**随机**（打乱）、**错题练习**
- 选择题：点选项即判定；填空题：题干里直接嵌输入框，敲答案后判分
- 每题判定后展示「公式与思路」——先列公式，再讲为什么
- 答错自动进错题本、答对自动移出；错题本可点单题重做
- 按章进度统计，进度自动保存（localStorage）
- 选择题键盘 `A/B/C/D` 或 `1–4`，`Enter` 提交 / 下一题；填空题 `Enter` 跳下一个空 / 提交
- PWA：可「添加到主屏幕」，离线可用

### 填空题判分规则

- 分数、小数等价：`3/8` = `0.375`、`1/5` = `0.2`、`1/4` = `0.25`
- 归一化后比较：去空白、全角转半角、中文逗号/括号转英文、忽略大小写
- 每题可多空，**全部填对**才判对；判错时逐个空标红并给出正确答案
- 「看答案」按钮：直接看答案与解析，这题记为答错并进错题本

## 题库来源

`~/Downloads/概率B作业册.pdf`（46 页，第一章～第六章）。
作业册**没有答案页**，全部答案由 Agent 逐题解出，数值考点用 Python 复算。

| 章 | 选择题 | 填空题 |
|---|---|---|
| 第一章 随机事件的概率 | 13 | 5 |
| 第二章 随机变量及其分布 | 18 | 3 |
| 第三章 随机变量的数字特征 | 11 | 1 |
| 第四章 极限定理 | 1 | 5 |
| 第五章 样本与抽样分布 | 6 | 2 |
| 第六章 参数估计与假设检验 | 9 | 3 |
| 合计 | **58** | **19（26 空）** |

## 目录

```
index.html              入口
app.js                  应用逻辑（双题库 / 路由 / 会话 / 判分 / 错题本 / 统计 / v1→v2 迁移）
styles.css              样式（移动优先）
data/questions.js       选择题库（tools/build_questions.py 生成，勿手改）
data/fills.js           填空题库（同上）
data/precache.json      sw.js 预取清单
sw.js  manifest.webmanifest  PWA
assets/icons/           图标（180/192/512/512maskable/64）
tools/questions_data.py 选择题源文件（改题改这里）
tools/fill_data.py      填空题源文件（题干用 [[1]] [[2]] 标空位）
tools/build_questions.py 校验 + 生成两个题库文件
tools/verify_data.js    题库结构与标记白名单校验（含填空占位符一致性）
tools/test_logic.js     app.js 逻辑自测（纯 Node，含填空判分与迁移）
tools/dedupe_photos.js  40 张学习通截图 ↔ 题库查重（照片 → 章/节/题号 → 答案比对）
tools/check_fix.js      复核填空第 6 题（分布律表 A/B）
tools/make_icons.py     生成图标
tools/build_precache.py 生成 precache.json
server.py               本地/局域网服务器（带二维码页）
启动刷题.command / 手机访问.command
制作方法.md             完整制作过程与踩坑
```

## 重新生成 / 校验

```bash
python3 tools/build_questions.py     # 校验 + 生成选择题 & 填空题题库
node tools/verify_data.js            # 题库自检
node tools/test_logic.js             # 交互逻辑自测（含填空）
python3 tools/make_icons.py          # 图标
python3 tools/build_precache.py      # 预取清单
node --check app.js && node --check sw.js && python3 -m py_compile server.py
```

## 说明

- 上线方式：GitHub Pages（`main` 分支根目录，靠 `.nojekyll` 跳过 Jekyll）。
- 文本里 `<u>…</u>` 表示**上划线**（对立事件），`<sup>/<sub>` 为上下标；`rich()` 只放行这几个标签，其余一律转义。
- 第五章第三节第 4 题（分位点关系）作业册原印的 C 项 `t_α(n) = 1 − t_{1−α}(n)` 应为 `−t_{1−α}(n)`，解析里已注明，答案取 B。
- localStorage 键仍是 `probability-quiz-v1`（值里 `version: 2`）。老版本的选择题进度会自动迁移到 `choice-*` 桶，不会丢。
- 2026-12-29：用户传的 40 张学习通截图（IMG_0628–0667）逐张查重后**全部与题库重复**（35 选择 + 5 填空），
  按“有重复就去重”未新增任何题目；顺带修正了填空第 6 题（分布律表 A/B）答案：**A = 0.4，B = 0.1**。
