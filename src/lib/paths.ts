import type { Language } from "../types";

const SECTION_NAMES_ZH: Record<string, string> = {
  animations: "动画",
  appendices: "附录",
  architecture: "架构原理",
  bonus: "拓展内容",
  build_agent: "构建 Agent",
  component_design: "组件设计",
  customization: "定制与扩展",
  ecosystem: "生态系统",
  fundamentals_recap: "CSS 基础回顾",
  fundamentals: "基础知识",
  full_stack_react: "全栈 React",
  guide: "阅读指南",
  happy_practices: "最佳实践",
  hooks: "Hooks",
  introduction: "课程介绍",
  javascript_primer: "JavaScript 入门",
  little_big_details: "细节精讲",
  modern_component_architecture: "现代组件架构",
  overview: "认识 Pi",
  positioned_layout: "定位布局",
  production: "生产实践",
  project_blog: "博客项目",
  project_toast: "Toast 项目",
  rendering_logic_i: "渲染逻辑 I",
  rendering_logic_ii: "渲染逻辑 II",
  responsive_css: "响应式 CSS",
  sessions_context: "会话与上下文",
  source_practice: "源码与实践",
  state: "状态管理",
  tools_of_the_trade: "开发工具",
  typography_and_images: "排版与图像",
  typography_and_media: "排版与媒体",
};

const SECTION_NAMES_EN: Record<string, string> = {
  css_grid: "CSS Grid",
  full_stack_react: "Full-Stack React",
  javascript_primer: "JavaScript Primer",
  rendering_logic_i: "Rendering Logic I",
  rendering_logic_ii: "Rendering Logic II",
  responsive_css: "Responsive CSS",
};

export function humanizeSection(section: string, language: Language) {
  if (section === "root") return language === "zh" ? "正文" : "Contents";

  const leaf = section.split("/").at(-1) ?? section;
  const match = leaf.match(/^(\d+)[_-](.+)$/);
  const order = match?.[1];
  const identifier = match?.[2] ?? leaf;
  const translated =
    language === "zh"
      ? SECTION_NAMES_ZH[identifier]
      : language === "en"
        ? SECTION_NAMES_EN[identifier]
        : undefined;
  const name =
    translated ??
    identifier
      .replace(/[_-]+/g, " ")
      .replace(/\b\w/g, (character) => character.toUpperCase());

  return order ? `${Number(order)} · ${name}` : name;
}

export function languageLabel(language: Language) {
  if (language === "zh") return "中文";
  if (language === "en") return "English";
  return "原文";
}

export function encodeBookPath(bookPath: string) {
  return bookPath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

export function bookFileUrl(bookPath: string) {
  return `/books/${encodeBookPath(bookPath)}`;
}

function safeDecode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function resolveBookPath(currentDocument: string, target: string) {
  const withoutQuery = target.split("?")[0] ?? target;
  const decoded = safeDecode(withoutQuery);
  const currentDirectory = currentDocument.split("/").slice(0, -1);
  const targetSegments = decoded.startsWith("/books/")
    ? decoded.slice("/books/".length).split("/")
    : decoded.startsWith("/")
      ? decoded.slice(1).split("/")
      : [...currentDirectory, ...decoded.split("/")];
  const normalized: string[] = [];

  targetSegments.forEach((segment) => {
    if (!segment || segment === ".") return;
    if (segment === "..") {
      normalized.pop();
      return;
    }
    normalized.push(segment);
  });

  return normalized.join("/");
}

export function isExternalLink(href: string) {
  return /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href);
}

export function parseMarkdownLink(currentDocument: string, href: string) {
  if (!href || href.startsWith("#") || isExternalLink(href)) return null;
  const [target, hash = ""] = href.split("#", 2);
  if (!target.toLowerCase().endsWith(".md")) return null;

  return {
    path: resolveBookPath(currentDocument, target),
    hash: hash ? `#${safeDecode(hash)}` : "",
  };
}
