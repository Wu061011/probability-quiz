# -*- coding: utf-8 -*-
"""校验 questions_data.py 并生成 data/questions.js"""
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
BASE = HERE.parent
sys.path.insert(0, str(HERE))

from questions_data import QUESTIONS  # noqa: E402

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


def build():
    errors = validate()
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
    return 0


if __name__ == "__main__":
    raise SystemExit(build())
