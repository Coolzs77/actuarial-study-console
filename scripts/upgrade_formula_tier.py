# -*- coding: utf-8 -*-
"""
Idempotent upgrade script for actuarial-study-console handbook:
Replaces green .formula-card styling with Scheme 1 two-tier formulas:
  - .eq-plain: centered, transparent, borderless (ordinary/derivation equations)
  - .eq-key:   tight 1px solid hairline box, transparent background (core must-memorize formulas)

Strict invariants:
1. Preserve KaTeX 0.19.1 minified CSS (line 1 of handbook-section.css) byte-for-byte.
2. Preserve KaTeX 0.16.47 minified CSS (inside each HTML <style>) byte-for-byte.
3. Preserve all .katex / .katex-display spans, IDs, and <script> blocks byte-for-byte (pure regex/text edits, no HTML re-serialization).
4. Keep .hl-bg-green (#dcfce7) intact for inline 10-color semantic highlighting.
5. Idempotent: re-running yields identical output and exact counts (24 .eq-key + 20 .eq-plain in sections and in index.html).
"""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(r"e:\workspace\actuarial-study-console")
HB_DIR = ROOT / "public" / "handbook"
SECTIONS_DIR = HB_DIR / "sections"
CSS_PATH = HB_DIR / "handbook-section.css"
INDEX_PATH = HB_DIR / "index.html"

SECTION_ORDER = [
    ("ch1", 6),
    ("ch2", 7),
    ("ch3", 4),
    ("ch4", 8),
    ("ch5", 9),
    ("ch6", 9),
    ("formula-sheet", 1),
]

KEY_FORMULA_INDICES: dict[str, set[int]] = {
    "ch1": {2, 3, 4},          # (1.3) v/d/i, (1.4) nominal/effective/delta, (1.5) force of interest integral
    "ch2": {0, 1, 2, 4, 6},    # (2.1) due/imm, (2.2) 3 identities, (2.3) deferred, (2.5) m-thly, (2.7) varying
    "ch3": {1, 3},             # (3.2) deferred death prob, (3.4) mu/tpx/fx trio
    "ch4": {2, 5, 6, 7},       # (4.3) 2nd moment rule, (4.6) quantile reversal, (4.7) discrete term, (4.8) UDD
    "ch5": {0, 3, 5, 6, 8},    # (5.1) nEx, (5.4) cont annuity + var, (5.6) disc annuity + var, (5.7) due/imm, (5.9) UDD h-thly
    "ch6": {1, 2, 3, 7},       # (6.2) equivalence, (6.3) cont net prem, (6.4) Var(L), (6.8) gross prem
    "formula-sheet": {0},      # commutation definitions & differences
}

NEW_FORMULA_CSS = """/* 两级公式排版（Scheme 1：普通公式素颜居中 + 仅重要必背公式套紧贴 1px 细框，零绿底） */
.hl-eq-box-chip {
  display: inline-block;
  padding: 0 6px;
  border: 1px solid var(--hb-key-line);
  border-radius: 3px;
  font-weight: 600;
  line-height: 1.45;
  color: var(--hb-heading);
  background: transparent;
}
.eq-plain {
  margin: 16px 0;
  padding: 2px 0;
  background: transparent;
  border: none;
  color: inherit;
  text-align: center;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  page-break-inside: avoid;
  break-inside: avoid;
}
.eq-key {
  width: fit-content;
  max-width: 100%;
  margin: 18px auto;
  padding: 10px 22px;
  border: 1px solid var(--hb-key-line);
  border-radius: 3px;
  background: transparent;
  color: inherit;
  text-align: center;
  overflow-x: auto;
  overflow-y: hidden;
  page-break-inside: avoid;
  break-inside: avoid;
}
.eq-plain .katex-display,
.eq-key .katex-display {
  margin: 0.25em 0;
}
.eq-plain .katex,
.eq-key .katex {
  color: inherit;
}"""

OLD_EXTERNAL_FORMULA_BLOCK = """.formula-card {
  background-color: #dcfce7;
  color: #0f172a;
  border-left: 3pt solid #15803d;
  padding: 5pt 10pt;
  margin: 6pt 0;
  border-radius: 0 4pt 4pt 0;
  text-align: left;
  overflow-x: auto;
}
.formula-card .katex { color: #0f172a; }
html[data-dark="true"] .formula-card, html.dark .formula-card { background-color: #143222; color: #e2e8f0; border-left-color: #22c55e; }
html[data-dark="true"] .formula-card .katex, html.dark .formula-card .katex { color: #e2e8f0; }"""

OLD_INLINE_FORMULA_BLOCK = """/* 公式卡（柔绿左线） */
.formula-card {
  background: #f2fbf5;
  border-left: 3.5px solid #15803d;
  padding: 10px 16px;
  margin: 16px 0;
  border-radius: 0 6px 6px 0;
  max-width: 100%;
  overflow-x: auto;
  page-break-inside: avoid;
  break-inside: avoid;
}
html[data-dark="true"] .formula-card, html.dark .formula-card {
  background: rgba(21, 128, 61, 0.14);
  border-left-color: #4ade80;
}"""

FORMULA_DIV_RE = re.compile(r'<div class="(?:formula-card|eq-plain|eq-key)">')
NEW_LEGEND_INNER = '<span class="hl-eq-box-chip">细框公式</span> 核心必背公式（其余公式素颜居中）'
OLD_LEGEND_INNER = '<span class="hl-bg-green">柔绿底</span> 核心公式结论'


def add_key_line_vars(css: str) -> str:
    if "--hb-key-line:" in css:
        return css

    replacements = [
        (
            "  --hb-muted: #64748b;\n  --hb-border: #cbd5e1;",
            "  --hb-muted: #64748b;\n  --hb-key-line: #475569;\n  --hb-border: #cbd5e1;",
        ),
        (
            "  --hb-muted: #64748b; --hb-border: #d4d8de;",
            "  --hb-muted: #64748b; --hb-key-line: #475569; --hb-border: #d4d8de;",
        ),
        (
            "  --hb-muted: #64748b; --hb-border: #d8d5cc;",
            "  --hb-muted: #64748b; --hb-key-line: #475569; --hb-border: #d8d5cc;",
        ),
        (
            "  --hb-muted: #64748b; --hb-border: #cbd5e1;",
            "  --hb-muted: #64748b; --hb-key-line: #475569; --hb-border: #cbd5e1;",
        ),
        (
            "  --hb-muted: #94a3b8; --hb-border: #334155;",
            "  --hb-muted: #94a3b8; --hb-key-line: #64748b; --hb-border: #334155;",
        ),
    ]
    out = css
    for old, new in replacements:
        if old not in out:
            raise RuntimeError(f"Expected CSS var line not found: {old!r}")
        out = out.replace(old, new, 1)
    return out


def upgrade_external_css(path: Path) -> None:
    text = path.read_text(encoding="utf-8")
    first_line_before = text.splitlines()[0]
    assert 'content:"0.19.1"' in first_line_before, "KaTeX 0.19.1 CSS missing on line 1!"

    text = add_key_line_vars(text)

    if OLD_EXTERNAL_FORMULA_BLOCK in text:
        text = text.replace(OLD_EXTERNAL_FORMULA_BLOCK, NEW_FORMULA_CSS, 1)
    elif ".hl-eq-box-chip" not in text:
        raise RuntimeError("Could not locate external .formula-card CSS block")

    # Mobile responsive rule for .eq-key
    if ".eq-key { width: 100%; padding: 10px 12px; }" not in text:
        anchor = "  .formula-grid-2, .cover-toc-grid, .legend-grid { grid-template-columns: 1fr !important; }"
        if anchor not in text:
            raise RuntimeError("Could not locate mobile media query anchor in external CSS")
        text = text.replace(anchor, f"{anchor}\n  .eq-key {{ width: 100%; padding: 10px 12px; }}", 1)

    # Print media query
    text = text.replace(
        ".katex-display, .formula-center, .eviews-wrap, .formula-card { overflow: visible !important; }",
        ".katex-display, .formula-center, .eviews-wrap, .eq-plain, .eq-key { overflow: visible !important; }",
    )

    first_line_after = text.splitlines()[0]
    assert first_line_before == first_line_after, "KaTeX 0.19.1 line 1 mutated!"
    assert "#f2fbf5" not in text and "#15803d" not in text and ".formula-card" not in text, (
        "Leftover green formula style in external CSS!"
    )
    path.write_text(text, encoding="utf-8")
    print(f"[OK] CSS upgraded: {path}")


def upgrade_inline_style(html: str, label: str) -> str:
    m = re.search(r"(<style>)([\s\S]*?)(</style>)", html)
    if not m:
        raise RuntimeError(f"{label}: missing <style> block")
    style = m.group(2)

    assert 'content:"0.16.47"' in style, f"{label}: KaTeX 0.16.47 CSS missing!"
    katex_line_before = [ln for ln in style.splitlines() if 'content:"0.16.47"' in ln][0]

    if OLD_INLINE_FORMULA_BLOCK in style:
        style = style.replace(OLD_INLINE_FORMULA_BLOCK, NEW_FORMULA_CSS, 1)
    elif ".hl-eq-box-chip" not in style:
        raise RuntimeError(f"{label}: could not locate inline .formula-card block")

    # Mobile responsive rule for .eq-key
    if ".eq-key { width: 100%; padding: 10px 12px; }" not in style:
        anchor = "  .formula-grid-2 { grid-template-columns: 1fr !important; }"
        if anchor not in style:
            raise RuntimeError(f"{label}: could not locate mobile media query anchor in inline style")
        style = style.replace(anchor, f"{anchor}\n  .eq-key {{ width: 100%; padding: 10px 12px; }}", 1)

    # Print media query
    style = style.replace(
        ".formula-card { break-inside: avoid; }",
        ".eq-plain, .eq-key { break-inside: avoid; }",
    )

    katex_line_after = [ln for ln in style.splitlines() if 'content:"0.16.47"' in ln][0]
    assert katex_line_before == katex_line_after, f"{label}: KaTeX 0.16.47 line mutated!"
    assert "#f2fbf5" not in style and "#15803d" not in style and ".formula-card" not in style, (
        f"{label}: leftover green formula style in inline <style>!"
    )

    return html[: m.start(2)] + style + html[m.end(2) :]


def upgrade_html_file(path: Path, key_indices: set[int], expected_total: int) -> tuple[int, int]:
    html = path.read_text(encoding="utf-8")
    katex_before = html.count('class="katex"')
    kdisp_before = html.count('class="katex-display"')

    html = upgrade_inline_style(html, path.name)
    html = html.replace(OLD_LEGEND_INNER, NEW_LEGEND_INNER)

    matches = list(FORMULA_DIV_RE.finditer(html))
    if len(matches) != expected_total:
        raise RuntimeError(
            f"{path.name}: expected {expected_total} formula divs, found {len(matches)}"
        )

    out_parts: list[str] = []
    cursor = 0
    key_cnt = 0
    plain_cnt = 0
    for idx, mat in enumerate(matches):
        out_parts.append(html[cursor : mat.start()])
        if idx in key_indices:
            out_parts.append('<div class="eq-key">')
            key_cnt += 1
        else:
            out_parts.append('<div class="eq-plain">')
            plain_cnt += 1
        cursor = mat.end()
    out_parts.append(html[cursor:])
    new_html = "".join(out_parts)

    assert new_html.count('class="katex"') == katex_before, f"{path.name}: katex count changed!"
    assert new_html.count('class="katex-display"') == kdisp_before, f"{path.name}: katex-display count changed!"
    assert 'class="formula-card"' not in new_html, f"{path.name}: leftover formula-card!"
    assert "#f2fbf5" not in new_html and "#15803d" not in new_html, f"{path.name}: leftover green hex!"
    assert "rgba(21, 128, 61" not in new_html, f"{path.name}: leftover green rgba!"
    assert OLD_LEGEND_INNER not in new_html, f"{path.name}: leftover green legend!"

    path.write_text(new_html, encoding="utf-8")
    return key_cnt, plain_cnt


def main() -> None:
    upgrade_external_css(CSS_PATH)

    total_key = 0
    total_plain = 0
    global_key_indices: set[int] = set()
    offset = 0

    for sec_id, expected_cnt in SECTION_ORDER:
        sec_path = SECTIONS_DIR / f"{sec_id}.html"
        keys = KEY_FORMULA_INDICES[sec_id]
        k_cnt, p_cnt = upgrade_html_file(sec_path, keys, expected_cnt)
        total_key += k_cnt
        total_plain += p_cnt
        for i in keys:
            global_key_indices.add(offset + i)
        offset += expected_cnt
        print(f"[OK] sections/{sec_id}.html: eq-key={k_cnt}, eq-plain={p_cnt}")

    idx_key, idx_plain = upgrade_html_file(INDEX_PATH, global_key_indices, offset)
    print(f"[OK] index.html: eq-key={idx_key}, eq-plain={idx_plain}")

    assert total_key == 24 and total_plain == 20, f"Unexpected section totals: {total_key}/{total_plain}"
    assert idx_key == 24 and idx_plain == 20, f"Unexpected index totals: {idx_key}/{idx_plain}"
    print(f"[DONE] Actuarial two-tier formula upgrade complete: {total_key} .eq-key + {total_plain} .eq-plain (0 green formula cards).")


if __name__ == "__main__":
    main()
