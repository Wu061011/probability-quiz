# 概率论与数理统计 · 随身刷题

概率论（B）作业册**全部选择题**的网页刷题应用：58 题（57 单选 + 1 多选），每题附公式解析。

- 在线版：https://wu061011.github.io/probability-quiz/
- 本机双击 `启动刷题.command`；手机同 Wi-Fi 扫码用 `手机访问.command`

## 功能

- 三种模式：**顺序刷题**（按作业册章节）、**随机刷题**（58 题打乱）、**错题练习**
- 选中即提交判定，答错自动进错题本，答对自动移出
- 每题判定后展示「公式与思路」——先列公式，再讲为什么
- 错题本、按章进度统计、进度自动保存（localStorage）
- 键盘：`A/B/C/D` 或 `1–4` 选项，`Enter` 提交 / 下一题
- PWA：可「添加到主屏幕」，离线可用

## 题库来源

`~/Downloads/概率B作业册.pdf`（46 页，第一章～第六章，逐节含选择题）。
作业册没有答案页，**答案由 Agent 逐题解出**，并用 Python 复算了数值型考点（方差/切比雪夫/分位点/无偏性系数和等）。

各章题量：第一章 13 · 第二章 18 · 第三章 11 · 第四章 1 · 第五章 6 · 第六章 9。

## 目录

```
index.html              入口
app.js                  应用逻辑（路由 / 会话 / 判分 / 错题本 / 统计）
styles.css              样式（移动优先）
data/questions.js       题库（由 tools/build_questions.py 生成，勿手改）
data/precache.json      sw.js 预取清单
sw.js  manifest.webmanifest  PWA
assets/icons/           图标（180/192/512/512maskable/64）
tools/questions_data.py 题库源文件（改题改这里）
tools/build_questions.py 校验 + 生成 data/questions.js
tools/verify_data.js    题库结构与标记白名单校验
tools/test_logic.js     app.js 逻辑自测（无浏览器，纯 Node）
tools/make_icons.py     生成图标
tools/build_precache.py 生成 precache.json
server.py               本地/局域网服务器（带二维码页）
启动刷题.command / 手机访问.command
制作方法.md             完整制作过程与踩坑
```

## 重新生成 / 校验

```bash
python3 tools/build_questions.py     # 校验 + 生成题库
node tools/verify_data.js            # 题库自检
node tools/test_logic.js             # 交互逻辑自测
python3 tools/make_icons.py          # 图标
python3 tools/build_precache.py      # 预取清单
node --check app.js && node --check sw.js && python3 -m py_compile server.py
```

## 说明

- 上线方式：GitHub Pages（`main` 分支根目录，靠 `.nojekyll` 跳过 Jekyll）。
- 题目文本里 `<u>…</u>` 表示**上划线**（对立事件），`<sup>/<sub>` 为上下标；`rich()` 只放行这几个标签，其余一律转义。
- 第五章第三节第 4 题（分位点关系）作业册原印的 C 项 `t_α(n) = 1 − t_{1−α}(n)` 应为 `−t_{1−α}(n)`，解析里已注明，答案取 B。
