#!/usr/bin/env python3
"""
Export single-source-of-truth JS data (data/*.js) into:
  - 12 standalone high-contrast SVG diagrams in book/diagrams/ch00.svg .. ch11.svg
  - 4-language (HU / EN / ZH / DE) GitHub-ready Markdown textbook chapters in book/{lang}/
"""

import html
import json
import os
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOOK = ROOT / "book"
DIAGRAMS = BOOK / "diagrams"
LANGS = ["hu", "en", "zh", "de"]
LANG_LABELS = {"hu": "Magyar (HU)", "en": "English (EN)", "zh": "中文 (ZH)", "de": "Deutsch (DE)"}


def load_qt_data():
    node_script = r"""
    global.window = {};
    const fs = require('fs');
    const path = require('path');
    const root = process.argv[1];
    for (const rel of [
      'data/i18n.js',
      'data/glossary_theorems.js',
      'data/chapters_0_3.js',
      'data/chapters_4_7.js',
      'data/chapters_8_11.js'
    ]) {
      const code = fs.readFileSync(path.join(root, rel), 'utf8');
      eval(code);
    }
    process.stdout.write(JSON.stringify(global.window.QT));
    """
    env = os.environ.copy()
    env["PATH"] = "/opt/homebrew/bin:/usr/local/bin:" + env.get("PATH", "")
    res = subprocess.run(["node", "-e", node_script, str(ROOT)], capture_output=True, text=True, check=True, env=env)
    return json.loads(res.stdout)


def L(obj, lang):
    if obj is None:
        return ""
    if isinstance(obj, str):
        return obj
    return obj.get(lang) or obj.get("en") or obj.get("hu") or ""


def html_to_md(s):
    if not s:
        return ""
    s = re.sub(r"</p>\s*<p>", "\n\n", s)
    s = re.sub(r"<p>|</p>", "", s)
    s = re.sub(r"<strong>(.*?)</strong>", r"**\1**", s, flags=re.S)
    s = re.sub(r"<b>(.*?)</b>", r"**\1**", s, flags=re.S)
    s = re.sub(r"<em>(.*?)</em>", r"*\1*", s, flags=re.S)
    s = re.sub(r"<code>(.*?)</code>", r"`\1`", s, flags=re.S)
    s = re.sub(r"<br\s*/?>", "\n", s)
    s = re.sub(r"<[^>]+>", "", s)
    return html.unescape(s).strip()


def wrap_standalone_svg(raw_svg):
    svg = raw_svg.strip()
    if 'xmlns="http://www.w3.org/2000/svg"' not in svg:
        svg = svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ', 1)
    # Replace currentColor with crisp light text color and add dark card background rect
    svg = svg.replace("currentColor", "#e2e8f0")
    m = re.search(r'viewBox="0 0 (\d+) (\d+)"', svg)
    w, h = (m.group(1), m.group(2)) if m else ("760", "240")
    bg = f'\n  <rect x="0" y="0" width="{w}" height="{h}" rx="14" fill="#0d1624"/>\n'
    # Insert right after opening <svg ...>
    svg = re.sub(r"(<svg[^>]*>)", r"\1" + bg, svg, count=1)
    # Remove inline style="max-width:..." so standalone viewer scales cleanly
    svg = re.sub(r'\s*style="[^"]*"', "", svg, count=1)
    if 'font-family=' not in svg[:220]:
        svg = svg.replace("<svg ", '<svg font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" ', 1)
    return svg + "\n"


def lang_nav_bar(filename, current_lang):
    links = []
    for lg in LANGS:
        lbl = {"hu": "HU", "en": "EN", "zh": "中文", "de": "DE"}[lg]
        if lg == current_lang:
            links.append(f"**{lbl}**")
        else:
            links.append(f"[{lbl}](../{lg}/{filename})")
    return " | ".join(links)


def export_all():
    qt = load_qt_data()
    chapters = qt["chapters"]
    glossary = qt["glossary"]
    theorems = qt["theorems"]
    myths = qt["myths"]
    pioneers = qt["pioneers"]
    quizzes = qt["quizzes"]
    parts = qt["parts"]
    i18n = qt["i18n"]

    DIAGRAMS.mkdir(parents=True, exist_ok=True)
    for lg in LANGS:
        (BOOK / lg).mkdir(parents=True, exist_ok=True)

    # 1. Extract 12 standalone SVGs
    svg_count = 0
    for ch in chapters:
        for sec in ch["sections"]:
            for blk in sec["blocks"]:
                if blk.get("type") == "svg":
                    out_svg = DIAGRAMS / f"ch{ch['num']}.svg"
                    out_svg.write_text(wrap_standalone_svg(blk["svg"]), encoding="utf-8")
                    svg_count += 1
                    break

    # 2. Export 4 languages x 12 chapters + appendices + README
    callout_map = {
        "beginner": "TIP",
        "concept": "NOTE",
        "case": "IMPORTANT",
        "defense": "IMPORTANT",
        "warning": "WARNING",
    }

    for lg in LANGS:
        tr = i18n[lg]
        toc_lines = [
            f"# {tr['brandTitle']} — {LANG_LABELS[lg]}",
            "",
            f"> {tr['heroLead']}",
            "",
            f"{lang_nav_bar('README.md', lg)} | [Interactive Web App](../../index.html) | [Book Hub](../README.md)",
            "",
            f"## {tr['roadmapTitle']}",
            "",
        ]

        for part in parts:
            part_chs = [c for c in chapters if c["part"] == part["id"]]
            toc_lines.append(f"### {L(part['title'], lg)}")
            toc_lines.append("")
            for ch in part_chs:
                toc_lines.append(f"- **[{L(ch['title'], lg)}](ch{ch['num']}.md)** — {L(ch['lead'], lg)}")
            toc_lines.append("")

        toc_lines += [
            f"## {tr['mdAppendicesTitle']}",
            "",
            f"- [{tr['glossaryViewTitle']} & {tr['theoremsViewTitle']}](glossary_theorems.md)",
            f"- [{tr['quizTitle']}](mastery_quiz.md)",
            "",
        ]
        (BOOK / lg / "README.md").write_text("\n".join(toc_lines), encoding="utf-8")

        # Chapters
        for idx, ch in enumerate(chapters):
            fname = f"ch{ch['num']}.md"
            lines = [
                f"# {L(ch['title'], lg)}",
                "",
                f"*{L(ch.get('sourceBadge', ''), lg)}*",
                "",
                f"{lang_nav_bar(fname, lg)} | [TOC](README.md)",
                "",
                f"> {L(ch['lead'], lg)}",
                "",
            ]

            for sec in ch["sections"]:
                lines.append(f"## {sec['num']} {L(sec['title'], lg)}")
                lines.append("")
                for blk in sec["blocks"]:
                    btype = blk["type"]
                    if btype == "html":
                        lines.append(html_to_md(L(blk["content"], lg)))
                        lines.append("")
                    elif btype == "quote":
                        lines.append(f"> *\"{L(blk['text'], lg)}\"*")
                        lines.append(f"> — **{L(blk['author'], lg)}**")
                        lines.append("")
                    elif btype == "formula":
                        lines.append("```text")
                        lines.append(blk["formula"] if isinstance(blk["formula"], str) else L(blk["formula"], lg))
                        lines.append("```")
                        if blk.get("caption"):
                            lines.append(f"*{L(blk['caption'], lg)}*")
                        lines.append("")
                    elif btype == "code":
                        if blk.get("title"):
                            lines.append(f"**{L(blk['title'], lg)}**")
                            lines.append("")
                        lines.append(f"```{blk.get('lang', 'python')}")
                        lines.append(blk["code"])
                        lines.append("```")
                        lines.append("")
                    elif btype == "svg":
                        cap = L(blk.get("caption", ""), lg)
                        lines.append(f"![{cap}](../diagrams/ch{ch['num']}.svg)")
                        if cap:
                            lines.append(f"\n*{cap}*")
                        lines.append("")
                    elif btype == "callout":
                        tag = callout_map.get(blk.get("variant", "beginner"), "NOTE")
                        body = html_to_md(L(blk["content"], lg))
                        lines.append(f"> [!{tag}]")
                        for ln in body.splitlines():
                            lines.append(f"> {ln}")
                        lines.append("")
                    elif btype == "table":
                        hdrs = L(blk["headers"], lg)
                        rows = L(blk["rows"], lg)
                        lines.append("| " + " | ".join(html_to_md(h) for h in hdrs) + " |")
                        lines.append("| " + " | ".join("---" for _ in hdrs) + " |")
                        for r in rows:
                            lines.append("| " + " | ".join(html_to_md(c) for c in r) + " |")
                        lines.append("")
                    elif btype == "simulator":
                        lines.append(f"> [!TIP]")
                        lines.append(f"> **{tr['interactiveLabTag']} (`{blk['simId']}`):** [Open in Interactive Web Academy](../../index.html)")
                        lines.append("")

            # Chapter review questions
            ch_qs = [q for q in quizzes if q["chapter"] == ch["id"]]
            if ch_qs:
                lines.append(f"## {tr['quizTag']}")
                lines.append("")
                for qi, q in enumerate(ch_qs, 1):
                    opts = L(q["options"], lg)
                    ans_letter = chr(65 + q["correct"])
                    lines.append(f"**{qi}. {L(q['q'], lg)}**")
                    lines.append("")
                    for oi, o in enumerate(opts):
                        lines.append(f"- {chr(65 + oi)}. {o}")
                    lines.append("")
                    lines.append("<details>")
                    lines.append(f"<summary>Answer / {tr['quizScore']}</summary>")
                    lines.append("")
                    lines.append(f"**{ans_letter}. {opts[q['correct']]}** — {L(q['exp'], lg)}")
                    lines.append("")
                    lines.append("</details>")
                    lines.append("")

            # Prev / Next footer
            nav = []
            if idx > 0:
                prev_ch = chapters[idx - 1]
                nav.append(f"← [{tr['prevChapter']}: {L(prev_ch['shortTitle'], lg)}](ch{prev_ch['num']}.md)")
            nav.append(f"[TOC](README.md)")
            if idx < len(chapters) - 1:
                next_ch = chapters[idx + 1]
                nav.append(f"[{tr['nextChapter']}: {L(next_ch['shortTitle'], lg)}](ch{next_ch['num']}.md) →")
            lines.append("---")
            lines.append(" | ".join(nav))
            lines.append("")
            (BOOK / lg / fname).write_text("\n".join(lines), encoding="utf-8")

        # Glossary + Theorems + Myths + Pioneers appendix
        g_lines = [
            f"# {tr['glossaryViewTitle']} & {tr['theoremsViewTitle']}",
            "",
            f"{lang_nav_bar('glossary_theorems.md', lg)} | [TOC](README.md)",
            "",
            f"## {tr['glossaryViewTitle']}",
            "",
            f"| Term | Formula | Definition | {tr['commonTrapLabel']} | Chapter |",
            "| --- | --- | --- | --- | --- |",
        ]
        for g in glossary:
            g_lines.append(
                f"| **{L(g['term'], lg)}** | `{g['math']}` | {L(g['def'], lg)} | {L(g['trap'], lg)} | [{g['ref']}](ch{g['ch'].replace('ch','').zfill(2)}.md) |"
            )
        g_lines += ["", f"## {tr['twelveTheoremsHeading']}", ""]
        for th in theorems:
            g_lines.append(f"### {th['code']} ({th['pillar']} • {th['chRef']})")
            g_lines.append(f"**{L(th['statement'], lg)}**")
            g_lines.append("")
            g_lines.append(f"> {L(th['intuition'], lg)}")
            g_lines.append("")
        g_lines += [f"## {tr['mythsHeading']}", ""]
        for m in myths:
            g_lines.append(f"### {m['tag']}: {L(m['q'], lg)}")
            g_lines.append(html_to_md(L(m["a"], lg)))
            g_lines.append("")
        g_lines += [
            f"## {tr['pioneersHeading']}",
            "",
            f"| {tr['colPioneer']} | {tr['colArea']} | {tr['colMilestone']} | {tr['colImpact']} |",
            "| --- | --- | --- | --- |",
        ]
        for p in pioneers:
            g_lines.append(f"| **{p['name']}** | {p['area']} | *{p['milestone']}* | {L(p['impact'], lg)} |")
        g_lines.append("")
        (BOOK / lg / "glossary_theorems.md").write_text("\n".join(g_lines), encoding="utf-8")

        # Full Quiz appendix
        q_lines = [
            f"# {tr['quizTitle']}",
            "",
            f"{lang_nav_bar('mastery_quiz.md', lg)} | [TOC](README.md)",
            "",
            f"> {tr['quizLead']}",
            "",
        ]
        for qi, q in enumerate(quizzes, 1):
            opts = L(q["options"], lg)
            ans_letter = chr(65 + q["correct"])
            q_lines.append(f"### Q{qi} ({q['chapter'].upper()}) — {L(q['q'], lg)}")
            q_lines.append("")
            for oi, o in enumerate(opts):
                q_lines.append(f"- {chr(65 + oi)}. {o}")
            q_lines.append("")
            q_lines.append("<details><summary>Solution</summary>")
            q_lines.append("")
            q_lines.append(f"**{ans_letter}. {opts[q['correct']]}** — {L(q['exp'], lg)}")
            q_lines.append("")
            q_lines.append("</details>")
            q_lines.append("")
        (BOOK / lg / "mastery_quiz.md").write_text("\n".join(q_lines), encoding="utf-8")

    # 3. Master book/README.md
    hub = [
        "# Quant Trading Academy — 4-Language Markdown Textbook",
        "",
        "Complete GitHub-readable Markdown edition of the 12-chapter quantitative trading textbook adapted from [ngdgabi/quant-trading](https://github.com/ngdgabi/quant-trading), with **12 standalone SVG diagrams**.",
        "",
        "| Language | Table of Contents | Glossary & Theorems | Mastery Quiz |",
        "| --- | --- | --- | --- |",
        "| **Magyar (HU)** | [book/hu/README.md](hu/README.md) | [glossary_theorems.md](hu/glossary_theorems.md) | [mastery_quiz.md](hu/mastery_quiz.md) |",
        "| **English (EN)** | [book/en/README.md](en/README.md) | [glossary_theorems.md](en/glossary_theorems.md) | [mastery_quiz.md](en/mastery_quiz.md) |",
        "| **中文 (ZH)** | [book/zh/README.md](zh/README.md) | [glossary_theorems.md](zh/glossary_theorems.md) | [mastery_quiz.md](zh/mastery_quiz.md) |",
        "| **Deutsch (DE)** | [book/de/README.md](de/README.md) | [glossary_theorems.md](de/glossary_theorems.md) | [mastery_quiz.md](de/mastery_quiz.md) |",
        "",
        "## Standalone SVG Diagrams (`book/diagrams/`)",
        "",
    ]
    for ch in chapters:
        hub.append(f"- [`ch{ch['num']}.svg`](diagrams/ch{ch['num']}.svg) — {L(ch['shortTitle'], 'en')}")
    hub.append("")
    (BOOK / "README.md").write_text("\n".join(hub), encoding="utf-8")

    print(
        f"Exported {len(chapters)} chapters x 4 languages ({len(chapters)*4} md files), "
        f"{svg_count} standalone SVGs, 4 glossary/theorem appendices, 4 quiz appendices, and 5 TOCs."
    )


if __name__ == "__main__":
    export_all()
