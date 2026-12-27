# -*- coding: utf-8 -*-
"""校验 questions_data.py 并生成 data/questions.js"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
BASE = HERE.parent
sys.path.insert(0, str(HERE))

from questions_data import QUESTIONS  # noqa: E402
from fill_data import FILLS  # noqa: E402

OUT = BASE / "data"
OUT.mkdir(parents=True, exist_ok=True)


def validate():
    errors = []
    ids = set()
    for i, q in enumerate(QUESTIONS, start=1):
        tag = f"#{i} {q.get('chapter','?')}/{q.get('section','?')} 第{q.get('no','?')}题"
        for key in ("chapter", "section", "no", "page", "type", "stem", "options", "answer", "explain"):
            if key not in q:
                errors.append(f"{tag}: 缺字段 {key}")
        opts = q.get("options", {})
        if sorted(opts.keys()) != ["A", "B", "C", "D"]:
            errors.append(f"{tag}: 选项必须是 A/B/C/D，当前 {sorted(opts.keys())}")
        ans = q.get("answer", "")
        if not ans or any(ch not in "ABCD" for ch in ans):
            errors.append(f"{tag}: 答案 {ans!r} 非法")
        if q.get("type") == "single" and len(ans) != 1:
            errors.append(f"{tag}: 单选题答案应为 1 个字母，当前 {ans!r}")
        if q.get("type") == "multi" and len(ans) < 2:
            errors.append(f"{tag}: 多选题答案应 ≥2 个字母，当前 {ans!r}")
        if q.get("type") not in ("single", "multi"):
            errors.append(f"{tag}: type 只能是 single/multi")
        if not q.get("explain"):
            errors.append(f"{tag}: 缺解析")
        key = (q.get("chapter"), q.get("section"), q.get("no"))
        if key in ids:
            errors.append(f"{tag}: (章节,节,题号) 重复 {key}")
        ids.add(key)
    return errors


def _norm(s):
    """与 app.js 的 norm() 同规则：全角转半角、去空白、转小写。"""
    out = []
    for ch in str(s):
        code = ord(ch)
        if code == 0x3000:
            code = 0x20
        elif 0xFF01 <= code <= 0xFF5E:
            code -= 0xFEE0
        out.append(chr(code))
    return "".join(out).replace(" ", "").lower()


def validate_fills():
    errors = []
    seen = set()
    for i, q in enumerate(FILLS, start=1):
        tag = f"[填空 #{i}] {q.get('chapter','?')}/{q.get('section','?')} 第{q.get('no','?')}题"
        for key in ("chapter", "section", "no", "page", "stem", "blanks", "explain"):
            if key not in q:
                errors.append(f"{tag}: 缺字段 {key}")
        blanks = q.get("blanks", [])
        if not blanks:
            errors.append(f"{tag}: 没有空")
        # 占位符数量与 blanks 数一致
        ph = sorted(int(m) for m in re.findall(r"\[\[(\d+)\]\]", q.get("stem", "")))
        if ph != list(range(1, len(blanks) + 1)):
            errors.append(f"{tag}: 占位符 {ph} 与空数 {len(blanks)} 不匹配")
        for j, b in enumerate(blanks, start=1):
            if not b.get("accept"):
                errors.append(f"{tag}: 第 {j} 空没有 accept")
            if not b.get("display"):
                errors.append(f"{tag}: 第 {j} 空没有 display")
            acc = {_norm(x) for x in b.get("accept", [])}
            if b.get("display") and _norm(b["display"]) not in acc:
                errors.append(f"{tag}: 第 {j} 空 display 归一化后不在 accept 里")
        key = (q.get("chapter"), q.get("section"), q.get("no"))
        if key in seen:
            errors.append(f"{tag}: (章,节,题号) 重复 {key}")
        seen.add(key)
    return errors


def build():
    errors = validate() + validate_fills()
    if errors:
        print("校验失败：")
        for e in errors:
            print("  -", e)
        return 1

    items = []
    for idx, q in enumerate(QUESTIONS, start=1):
        items.append({
            "id": idx,
            "chapter": q["chapter"],
            "section": q["section"],
            "no": q["no"],
            "page": q["page"],
            "type": q["type"],
            "stem": q["stem"],
            "options": [{"key": k, "text": q["options"][k]} for k in "ABCD"],
            "answer": q["answer"],
            "explain": q["explain"],
        })

    chapters = []
    for q in items:
        if q["chapter"] not in chapters:
            chapters.append(q["chapter"])
    sections = []
    for q in items:
        s = f'{q["chapter"]}|{q["section"]}'
        if s not in sections:
            sections.append(s)

    meta = {
        "title": "概率论与数理统计 · 随身刷题",
        "shortTitle": "概率刷题",
        "count": len(items),
        "sources": "概率B作业册.pdf",
        "chapters": chapters,
        "sections": [{"chapter": s.split("|")[0], "section": s.split("|")[1]} for s in sections],
    }

    payload = "/* 由 tools/build_questions.py 自动生成，勿手改；改题库请改 tools/questions_data.py */\n"
    payload += "window.QUIZ_META = " + json.dumps(meta, ensure_ascii=False, indent=2) + ";\n"
    payload += "window.QUESTIONS = " + json.dumps(items, ensure_ascii=False, indent=2) + ";\n"
    (OUT / "questions.js").write_text(payload, encoding="utf-8")

    singles = sum(1 for q in items if q["type"] == "single")
    multis = len(items) - singles
    print(f"题目总数 {len(items)}（单选 {singles} / 多选 {multis}）")
    print("章节分布：")
    for ch in chapters:
        n = sum(1 for q in items if q["chapter"] == ch)
        print(f"  {ch}: {n} 题")
    print(f"写入 {OUT / 'questions.js'}")

    build_fills()
    return 0


def build_fills():
    fitems = []
    for idx, q in enumerate(FILLS, start=1):
        fitems.append({
            "id": idx,
            "chapter": q["chapter"],
            "section": q["section"],
            "no": q["no"],
            "page": q["page"],
            "type": "fill",
            "stem": q["stem"],
            "blanks": [{"accept": b["accept"], "display": b["display"]} for b in q["blanks"]],
            "explain": q["explain"],
        })
    fmeta = {
        "count": len(fitems),
        "blanks": sum(len(q["blanks"]) for q in fitems),
        "sections": [{"chapter": q["chapter"], "section": q["section"]} for q in fitems],
    }
    out = "/* 由 tools/build_questions.py 自动生成，勿手改；改题库请改 tools/fill_data.py */\n"
    out += "window.FILL_META = " + json.dumps(fmeta, ensure_ascii=False, indent=2) + ";\n"
    out += "window.FILLS = " + json.dumps(fitems, ensure_ascii=False, indent=2) + ";\n"
    (OUT / "fills.js").write_text(out, encoding="utf-8")
    print(f"填空题 {len(fitems)} 道 / 共 {fmeta['blanks']} 个空 → {OUT / 'fills.js'}")


if __name__ == "__main__":
    raise SystemExit(build())
