#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import re
import shutil
import sys
import textwrap
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import dataclass
from pathlib import Path
from typing import Callable

from lxml import etree, html


VIDEO_EXTENSIONS = (".mp4", ".mov", ".webm")
IMAGE_EXTENSIONS = (".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".avif")
SKIP_TITLE_RE = re.compile(
    r"\b(exercises?|quiz|test|challenge|workshop)(?:\b|:)", re.IGNORECASE
)
UI_TEXT = {
    "Code Playground",
    "Reset Code",
    "Show line numbers",
    "Format code using Prettier",
    "Toggle fullscreen",
    "Refresh results pane",
    "Reveal",
    "Submit",
    "Submit project",
    "Enter URL:",
    "Result",
    "Console",
}


def slugify(value: str, fallback: str = "item") -> str:
    normalized = unicodedata.normalize("NFKD", value)
    ascii_text = normalized.encode("ascii", "ignore").decode("ascii")
    ascii_text = ascii_text.lower()
    ascii_text = re.sub(r"&", " and ", ascii_text)
    ascii_text = re.sub(r"[^a-z0-9]+", "_", ascii_text)
    ascii_text = re.sub(r"_+", "_", ascii_text).strip("_")
    return ascii_text or fallback


def clean_text(value: str) -> str:
    return re.sub(r"\s+", " ", value or "").strip()


def blank_join(parts: list[str]) -> str:
    return "\n\n".join(part.strip() for part in parts if part and part.strip())


def fence_code(code: str, lang: str = "") -> str:
    code = code.replace("\xa0", " ").strip("\n")
    fence = "```"
    if "```" in code:
        fence = "````"
    return f"{fence}{lang}\n{code}\n{fence}"


def infer_lang(code: str, explicit: str | None = None) -> str:
    if explicit:
        return explicit.lower()
    stripped = code.lstrip()
    if stripped.startswith("<"):
        return "html"
    if re.search(r"\b(import|export|const|let|function|class|console)\b", code):
        return "js"
    if "{" in code and re.search(r"\b(color|display|margin|padding|border|font|width|height)\s*:", code):
        return "css"
    return ""


def has_class(node: html.HtmlElement, needle: str) -> bool:
    return needle in (node.get("class") or "")


def local_name(node: etree._Element) -> str:
    if not isinstance(node.tag, str):
        return ""
    return etree.QName(node).localname.lower()


@dataclass
class ImageContext:
    course_root: Path
    module_dir: str
    article_number: int
    article_slug: str
    image_counter: int = 0

    @property
    def images_dir(self) -> Path:
        return self.course_root / "images"

    def save_image(
        self,
        src: str,
        alt: str,
        page_url: str,
        *,
        label_override: str | None = None,
        include_counter: bool = True,
    ) -> str | None:
        if not src:
            return None
        absolute = urllib.parse.urljoin(page_url, src)
        lowered = absolute.lower()
        if "avatars.githubusercontent.com" in lowered:
            return None
        if any(ext in lowered for ext in VIDEO_EXTENSIONS):
            return None

        parsed = urllib.parse.urlparse(absolute)
        suffix = Path(parsed.path).suffix.lower()
        if suffix not in IMAGE_EXTENSIONS:
            suffix = ".png"

        label = slugify(label_override or alt or Path(parsed.path).stem or self.article_slug, "image")
        if len(label) > 80:
            label = label[:80].rstrip("_")
        if include_counter:
            self.image_counter += 1
            filename = (
                f"{self.module_dir}_{self.article_number:02d}_"
                f"{self.image_counter:02d}_{label}{suffix}"
            )
        else:
            filename = f"{self.module_dir}_{self.article_number:02d}_{label}{suffix}"
        target = self.images_dir / filename
        target.parent.mkdir(parents=True, exist_ok=True)

        if not target.exists():
            request = urllib.request.Request(
                absolute,
                headers={"User-Agent": "Mozilla/5.0"},
            )
            for attempt in range(4):
                try:
                    with urllib.request.urlopen(request, timeout=45) as response:
                        target.write_bytes(response.read())
                    break
                except (OSError, urllib.error.URLError) as error:
                    if attempt == 3:
                        raise
                    time.sleep(1.5 * (attempt + 1))

        return f"../../images/{filename}"


class MarkdownConverter:
    def __init__(self, image_context: ImageContext, page_url: str):
        self.image_context = image_context
        self.page_url = page_url

    def convert_children(self, node: etree._Element) -> str:
        parts: list[str] = []
        if node.text and node.text.strip():
            parts.append(clean_text(node.text))
        for child in node:
            rendered = self.convert(child)
            if rendered:
                parts.append(rendered)
            if child.tail and child.tail.strip():
                parts.append(clean_text(child.tail))
        return blank_join(parts)

    def inline_children(self, node: etree._Element) -> str:
        pieces: list[str] = []
        if node.text:
            pieces.append(node.text)
        for child in node:
            pieces.append(self.inline(child))
            if child.tail:
                pieces.append(child.tail)
        return re.sub(r"[ \t\n\r]+", " ", "".join(pieces)).strip()

    def inline(self, node: etree._Element) -> str:
        tag = local_name(node)
        if not tag:
            return ""
        text = self.inline_children(node)
        if not text and tag != "img":
            return ""

        if tag in {"strong", "b"}:
            return f"**{text}**"
        if tag in {"em", "i"}:
            return f"*{text}*"
        if tag == "code":
            return f"`{text}`"
        if tag == "br":
            return "\n"
        if tag == "a":
            href = node.get("href")
            if href:
                return f"[{text}]({urllib.parse.urljoin(self.page_url, href)})"
            return text
        if tag == "img":
            src = node.get("src") or node.get("data-src")
            alt = node.get("alt") or ""
            local = self.image_context.save_image(src or "", alt, self.page_url)
            if local:
                return f"![{alt}]({local})"
            return ""
        if tag == "button":
            return text
        if tag == "span":
            if has_class(node, "VisuallyHidden"):
                return ""
            return text
        if tag == "svg":
            return ""
        return text

    def convert(self, node: etree._Element) -> str:
        tag = local_name(node)
        if not tag:
            return ""
        classes = node.get("class") or ""

        if "VisuallyHidden" in classes or tag in {"script", "style", "svg"}:
            return ""
        if "VideoPlayer__Wrapper" in classes or (
            tag == "iframe" and "vimeo" in (node.get("src") or "")
        ):
            return "> Video skipped."
        if tag == "iframe":
            return ""
        if "SandboxUnit__Result" in classes or "Preview__" in classes:
            return ""
        if (
            "PlayfulButton__" in classes
            or "InitialScreen__Actions" in classes
            or "PageWrapper__MobileFallback" in classes
        ):
            return ""
        if "MCStandalone__Wrapper" in classes:
            return "> Exercise content skipped."
        if "Revealable__Wrapper" in classes and "After answering" in node.text_content():
            return ""
        if "sp-wrapper" in classes:
            pre = node.xpath('.//pre[contains(@class, "sp-pre-placeholder")]')
            if pre:
                code = extract_code(pre[0])
                return fence_code(code, infer_lang(code, "html"))
            return ""
        if tag == "pre":
            code = extract_code(node)
            return fence_code(code, infer_lang(code, node.get("lang")))
        if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            level = int(tag[1])
            return f"{'#' * level} {self.inline_children(node)}"
        if tag == "p":
            return self.inline_children(node)
        if tag == "blockquote":
            return quote_block(self.convert_children(node))
        if tag == "aside":
            content = self.convert_children(node)
            return quote_block(content)
        if tag in {"ul", "ol"}:
            ordered = tag == "ol"
            items = []
            for idx, li in enumerate(node.xpath("./li"), start=1):
                body = self.convert_children(li)
                if not body:
                    continue
                marker = f"{idx}." if ordered else "-"
                body = indent_continuation(body)
                items.append(f"{marker} {body}")
            return "\n".join(items)
        if tag == "li":
            return self.convert_children(node)
        if tag == "img":
            return self.inline(node)
        if tag == "hr":
            return "---"
        if tag == "table":
            return table_to_markdown(node, self.inline_children)
        if tag in {"div", "section"}:
            child_text = self.convert_children(node)
            if not child_text or child_text in UI_TEXT:
                return ""
            return child_text
        if tag == "button":
            text = self.inline_children(node)
            return "" if text in UI_TEXT else text

        return self.convert_children(node)


def indent_continuation(text: str) -> str:
    return text.replace("\n", "\n  ")


def quote_block(text: str) -> str:
    lines = [line.rstrip() for line in text.strip().splitlines()]
    return "\n".join(f"> {line}" if line else ">" for line in lines)


def table_to_markdown(node: etree._Element, inline_fn: Callable[[etree._Element], str]) -> str:
    rows = []
    for tr in node.xpath(".//tr"):
        cells = [clean_text(inline_fn(cell)) for cell in tr.xpath("./th|./td")]
        if cells:
            rows.append(cells)
    if not rows:
        return ""
    width = max(len(row) for row in rows)
    rows = [row + [""] * (width - len(row)) for row in rows]
    header = rows[0]
    sep = ["---"] * width
    lines = [
        "| " + " | ".join(header) + " |",
        "| " + " | ".join(sep) + " |",
    ]
    for row in rows[1:]:
        lines.append("| " + " | ".join(row) + " |")
    return "\n".join(lines)


def extract_code(pre: etree._Element) -> str:
    token_lines = pre.xpath('.//*[contains(concat(" ", normalize-space(@class), " "), " token-line ")]')
    if token_lines:
        return "\n".join(line.text_content().rstrip() for line in token_lines)
    return pre.text_content().strip("\n")


def page_markdown(page: dict, args: argparse.Namespace, output_number: int) -> tuple[str, ImageContext]:
    title = page.get("title") or page.get("linkText") or f"Lesson {output_number}"
    article_slug = slugify(title, "lesson")
    image_context = ImageContext(
        course_root=args.course_root,
        module_dir=args.module_dir,
        article_number=output_number,
        article_slug=article_slug,
    )
    page_url = page["url"]
    parts = [f"# {title}", f"Source: {page_url}"]

    cover = page.get("cover")
    if cover and cover.get("src"):
        cover_alt = cover.get("alt") or f"{args.module_title} cover"
        local = image_context.save_image(
            cover["src"],
            cover_alt,
            page_url,
            label_override="cover",
            include_counter=False,
        )
        if local:
            parts.append(f"![{cover_alt}]({local})")

    fragment = html.fragment_fromstring(f"<div>{page.get('html') or ''}</div>", create_parent=False)
    converter = MarkdownConverter(image_context, page_url)
    body = converter.convert_children(fragment)
    body = cleanup_markdown(body)
    body = apply_lesson_specific_skips(title, body)
    if body:
        parts.append(body)
    return blank_join(parts).strip() + "\n", image_context


def cleanup_markdown(markdown: str) -> str:
    markdown = re.sub(r"\n{3,}", "\n\n", markdown)
    markdown = re.sub(r"(?m)^> \s+\n", ">\n", markdown)
    markdown = markdown.replace("\xa0", " ")
    markdown = re.sub(r"https?://[^\s\"')]+(?:\.mp4|\.mov|\.webm)", "[video omitted]", markdown)
    markdown = re.sub(r"(?<=src=\")[^\"]*(?:\.mp4|\.mov|\.webm)", "[video omitted]", markdown)
    markdown = re.sub(r"(?<=src=')[^']*(?:\.mp4|\.mov|\.webm)", "[video omitted]", markdown)
    markdown = re.sub(r"(?m)^>?\s*Show (?:more|less)\s*$", "", markdown)
    for ui in UI_TEXT:
        markdown = re.sub(rf"(?m)^{re.escape(ui)}$", "", markdown)
    return re.sub(r"\n{3,}", "\n\n", markdown).strip()


def apply_lesson_specific_skips(title: str, body: str) -> str:
    body = re.sub(rf"^#\s+{re.escape(title)}\s*\n+", "", body, count=1)

    if re.search(r"\bWorkshop\b", title, re.IGNORECASE) and not re.search(
        r"\bWorkshop Solution\b", title, re.IGNORECASE
    ):
        for marker in ("\n## Your mission", "\n## Getting started", "\n## Submit workshop"):
            if marker in body:
                body = body.split(marker, 1)[0].rstrip()
                break
        return blank_join([body, "> Workshop task content skipped."])

    if title.lower() == "will it collapse?":
        return blank_join([body, "> Interactive quiz content skipped."])

    if re.search(r"\b(Puzzle|Interactive Review)\b", title, re.IGNORECASE):
        return blank_join([body, "> Interactive content skipped."])

    if re.search(r"\bSubmit Your Project\b", title, re.IGNORECASE):
        body = re.sub(r"(?m)^## Submit project\s*$", "", body)
        body = re.sub(r"(?m)^Enter URL:\s*$", "", body).strip()
        return blank_join([body, "> Project submission form skipped."])

    if re.search(r"\bActivity\b", body, re.IGNORECASE) and re.search(
        r"\b(Start Drawing|Start|Begin)\b", body, re.IGNORECASE
    ):
        body = re.sub(r"(?m)^Start Drawing!?\s*$", "", body)
        body = re.sub(
            r"(?ms)^### This activity is meant to be completed on a larger screen.*?(?:\n---\s*)?$",
            "",
            body,
        ).strip()
        return blank_join([body, "> Activity content skipped."])

    return body


def should_skip(page: dict) -> tuple[bool, str]:
    title = page.get("title") or page.get("linkText") or ""
    text = clean_text(page.get("text") or "")
    if SKIP_TITLE_RE.search(title):
        # Keep an exercise/workshop only if it has enough explanatory prose to read
        # independently. Pure task shells tend to be short or UI-heavy.
        prose_words = len(re.findall(r"[A-Za-z]{3,}", text))
        if prose_words < 180:
            return True, "exercise/workshop-only lesson"
    return False, ""


def copy_to_zh(en_path: Path, zh_path: Path) -> None:
    # Placeholder mirror; the main agent translates these files after generation.
    zh_path.parent.mkdir(parents=True, exist_ok=True)
    if not zh_path.exists():
        shutil.copyfile(en_path, zh_path)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("export_json", type=Path)
    parser.add_argument("--course-root", type=Path, default=Path("books/css-for-js"))
    parser.add_argument("--module-dir", required=True)
    parser.add_argument("--module-title", required=True)
    parser.add_argument("--translate-placeholders", action="store_true")
    args = parser.parse_args()

    data = json.loads(args.export_json.read_text())
    args.course_root.mkdir(parents=True, exist_ok=True)
    (args.course_root / "en" / args.module_dir).mkdir(parents=True, exist_ok=True)
    (args.course_root / "zh" / args.module_dir).mkdir(parents=True, exist_ok=True)
    (args.course_root / "images").mkdir(parents=True, exist_ok=True)

    written = []
    skipped = []
    for page in data.get("pages", []):
        number = int(page.get("index") or len(written) + len(skipped) + 1)
        skip, reason = should_skip(page)
        if skip:
            skipped.append((number, page.get("title") or page.get("linkText"), reason))
            continue
        markdown, _ = page_markdown(page, args, number)
        if len(markdown.split()) < 20:
            skipped.append((number, page.get("title") or page.get("linkText"), "no standalone reading content"))
            continue
        filename = f"{number:02d}_{slugify(page.get('title') or page.get('linkText') or str(number))}.md"
        en_path = args.course_root / "en" / args.module_dir / filename
        en_path.write_text(markdown, encoding="utf-8")
        written.append(en_path)
        if args.translate_placeholders:
            copy_to_zh(en_path, args.course_root / "zh" / args.module_dir / filename)

    print(f"module={args.module_dir}")
    print(f"written={len(written)}")
    for path in written:
        print(path)
    print(f"skipped={len(skipped)}")
    for number, title, reason in skipped:
        print(f"{number:02d} {title}: {reason}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
