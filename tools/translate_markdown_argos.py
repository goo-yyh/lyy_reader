#!/usr/bin/env python3
from __future__ import annotations

import argparse
import re
from functools import lru_cache
from pathlib import Path

from argostranslate import translate


PROTECT_RE = re.compile(
    r"!\[[^\]]*\]\([^)]+\)"
    r"|\[[^\]]+\]\([^)]+\)"
    r"|\*\*[^*\n]+\*\*"
    r"|\*[^*\n]+\*"
    r"|`[^`\n]+`"
    r"|https?://[^\s)]+"
    r"|<[^>\n]+>"
    r"|\b(?:styled-components|styled component|styled components|React|JavaScript|TypeScript|JSX|CSS-in-JS|CSS Modules|PostCSS|Tailwind|Emotion|Linaria|Sass|Less|Flexbox|CSS Grid|Grid|HTML|CSS|JS|DOM|SVG|ARIA|SSR|Vite|Next\.js|Gatsby|Nuxt|SvelteKit|Node|NPM|GitHub|Github|CodeSandbox|CodePen|MDN|WAI-ARIA)\b"
)


@lru_cache(maxsize=10000)
def translate_plain(text: str) -> str:
    return translate.translate(text, "en", "zh")


def translate_segment(segment: str) -> str:
    if not re.search(r"[A-Za-z]", segment):
        return segment
    match = re.match(r"^(\s*)(.*?)(\s*)$", segment, flags=re.DOTALL)
    if not match:
        return translate_plain(segment)
    leading, core, trailing = match.groups()
    if not core:
        return segment
    return leading + translate_plain(core) + trailing


def translate_text(text: str) -> str:
    if not text.strip():
        return text
    parts: list[str] = []
    cursor = 0
    for match in PROTECT_RE.finditer(text):
        if match.start() > cursor:
            parts.append(translate_segment(text[cursor : match.start()]))
        parts.append(match.group(0))
        cursor = match.end()
    if cursor < len(text):
        parts.append(translate_segment(text[cursor:]))
    return "".join(parts)


def split_prefix(line: str) -> tuple[str, str]:
    match = re.match(r"^(\s*(?:>\s*)*)", line)
    prefix = match.group(1) if match else ""
    rest = line[len(prefix) :]

    heading = re.match(r"^(#{1,6}\s+)(.*)$", rest)
    if heading:
        return prefix + heading.group(1), heading.group(2)

    item = re.match(r"^((?:[-*+]\s+)|(?:\d+\.\s+))(.*)$", rest)
    if item:
        return prefix + item.group(1), item.group(2)

    return prefix, rest


def is_table_separator(line: str) -> bool:
    stripped = line.strip()
    return bool(stripped) and all(ch in "|:- " for ch in stripped) and "-" in stripped


def translate_table_row(line: str) -> str:
    if is_table_separator(line):
        return line
    leading = ""
    rest = line
    if line.startswith(">"):
        leading, rest = split_prefix(line)
    if not rest.strip().startswith("|") or "|" not in rest:
        return translate_line(line)
    parts = rest.split("|")
    translated = []
    for idx, part in enumerate(parts):
        if idx == 0 or idx == len(parts) - 1:
            translated.append(part)
        else:
            translated.append(translate_text(part))
    return leading + "|".join(translated)


def translate_line(line: str) -> str:
    if not line.strip():
        return line
    stripped = line.strip()
    if stripped.startswith("Source:"):
        return line
    if stripped.startswith("![") and "](" in stripped:
        return line
    if stripped in {"---", "***"}:
        return line
    if "|" in line and line.lstrip(" >").startswith("|"):
        return translate_table_row(line)

    prefix, rest = split_prefix(line)
    if not rest.strip():
        return line
    return prefix + translate_text(rest)


def translate_markdown(markdown: str) -> str:
    lines = markdown.splitlines()
    translated: list[str] = []
    in_fence = False

    for line in lines:
        fence_candidate = re.sub(r"^\s*(?:>\s*)*", "", line)
        if fence_candidate.startswith("```") or fence_candidate.startswith("````"):
            translated.append(line)
            in_fence = not in_fence
            continue
        if in_fence:
            translated.append(line)
            continue
        translated.append(translate_line(line))

    suffix = "\n" if markdown.endswith("\n") else ""
    return "\n".join(translated) + suffix


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--course-root", type=Path, default=Path("books/css-for-js"))
    parser.add_argument("--module", action="append", dest="modules", required=True)
    parser.add_argument("--overwrite", action="store_true")
    args = parser.parse_args()

    for module in args.modules:
        en_dir = args.course_root / "en" / module
        zh_dir = args.course_root / "zh" / module
        zh_dir.mkdir(parents=True, exist_ok=True)
        written = 0
        skipped = 0
        for en_path in sorted(en_dir.glob("*.md")):
            zh_path = zh_dir / en_path.name
            if zh_path.exists() and not args.overwrite:
                skipped += 1
                continue
            zh_path.write_text(
                translate_markdown(en_path.read_text(encoding="utf-8")),
                encoding="utf-8",
            )
            written += 1
        print(f"{module}: written={written} skipped={skipped}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
