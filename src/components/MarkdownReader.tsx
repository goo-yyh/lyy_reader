import GithubSlugger from "github-slugger";
import { Check, Copy, ExternalLink, ImageIcon } from "lucide-react";
import {
  Children,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactNode,
  useMemo,
  useState,
} from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import {
  bookFileUrl,
  isExternalLink,
  parseMarkdownLink,
  resolveBookPath,
} from "../lib/paths";
import type { Heading } from "../types";
import { MermaidDiagram } from "./MermaidDiagram";

type MarkdownReaderProps = {
  content: string;
  documentPath: string;
  onNavigate: (path: string, hash?: string) => void;
  onImageOpen: (source: string, alt: string) => void;
};

function nodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return nodeText(node.props.children);
  }
  return "";
}

function stripInlineMarkdown(value: string) {
  return value
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[*_`~]/g, "")
    .trim();
}

export function extractHeadings(content: string): Heading[] {
  const headings: Heading[] = [];
  const slugger = new GithubSlugger();
  let insideFence = false;

  content.split(/\r?\n/).forEach((line) => {
    if (/^\s*```/.test(line)) {
      insideFence = !insideFence;
      return;
    }
    if (insideFence) return;

    const match = line.match(/^(#{2,4})\s+(.+?)\s*#*\s*$/);
    if (!match) return;
    const title = stripInlineMarkdown(match[2]);
    if (!title) return;
    headings.push({
      depth: match[1].length,
      title,
      id: slugger.slug(title),
    });
  });

  return headings;
}

function CodeBlock({ children, ...props }: ComponentPropsWithoutRef<"pre">) {
  const [copied, setCopied] = useState(false);
  const copyCode = async () => {
    await navigator.clipboard.writeText(nodeText(children));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="code-block">
      <button type="button" onClick={() => void copyCode()}>
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? "已复制" : "复制"}
      </button>
      <pre {...props}>{children}</pre>
    </div>
  );
}

function mermaidSource(children: ReactNode) {
  const codeElement = Children.toArray(children)[0];
  if (
    !isValidElement<{
      className?: string;
      children?: ReactNode;
    }>(codeElement)
  ) {
    return null;
  }

  const classes = codeElement.props.className?.split(/\s+/) ?? [];
  return classes.includes("language-mermaid")
    ? nodeText(codeElement.props.children).trim()
    : null;
}

function headingComponent(Tag: "h2" | "h3" | "h4") {
  return function HeadingElement({
    children,
    id,
    ...props
  }: ComponentPropsWithoutRef<typeof Tag>) {
    return (
      <Tag id={id} {...props}>
        {children}
        {id ? (
          <a className="heading-link" href={`#${id}`} aria-label="链接到本节">
            #
          </a>
        ) : null}
      </Tag>
    );
  };
}

export function MarkdownReader({
  content,
  documentPath,
  onNavigate,
  onImageOpen,
}: MarkdownReaderProps) {
  const headings = useMemo(() => extractHeadings(content), [content]);

  const components = useMemo<Components>(
    () => ({
      pre({ node: _node, children, ...props }) {
        const diagramSource = mermaidSource(children);
        return diagramSource ? (
          <MermaidDiagram source={diagramSource} />
        ) : (
          <CodeBlock {...props}>{children}</CodeBlock>
        );
      },
      a({ node: _node, href = "", children, ...props }) {
        const markdownLink = parseMarkdownLink(documentPath, href);
        if (markdownLink) {
          return (
            <a
              {...props}
              href={`?doc=${encodeURIComponent(markdownLink.path)}${markdownLink.hash}`}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(markdownLink.path, markdownLink.hash);
              }}
            >
              {children}
            </a>
          );
        }

        if (isExternalLink(href)) {
          return (
            <a {...props} href={href} target="_blank" rel="noreferrer">
              {children}
              <ExternalLink className="external-link-icon" size={12} />
            </a>
          );
        }

        if (href && !href.startsWith("#")) {
          const resolvedPath = resolveBookPath(documentPath, href);
          return (
            <a {...props} href={bookFileUrl(resolvedPath)}>
              {children}
            </a>
          );
        }

        return (
          <a {...props} href={href}>
            {children}
          </a>
        );
      },
      img({ node: _node, src = "", alt = "", ...props }) {
        const source = isExternalLink(src)
          ? src
          : bookFileUrl(resolveBookPath(documentPath, src));
        return (
          <button
            className="markdown-image-button"
            type="button"
            onClick={() => onImageOpen(source, alt)}
            aria-label={`放大图片：${alt || "书中图片"}`}
          >
            <img {...props} src={source} alt={alt} loading="lazy" />
            <span className="image-zoom-hint" aria-hidden="true">
              <ImageIcon size={14} /> 点击查看大图
            </span>
          </button>
        );
      },
      h2: headingComponent("h2"),
      h3: headingComponent("h3"),
      h4: headingComponent("h4"),
    }),
    [documentPath, onImageOpen, onNavigate],
  );

  return (
    <div className="reader-grid">
      <article className="markdown-body">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeSlug, [rehypeHighlight, { detect: false }]]}
          components={components}
        >
          {content}
        </ReactMarkdown>
      </article>

      {headings.length > 0 ? (
        <aside className="page-toc" aria-label="本页目录">
          <div>
            <span>本页目录</span>
            <ol>
              {headings.map((heading) => (
                <li key={`${heading.id}-${heading.depth}`} data-depth={heading.depth}>
                  <a href={`#${heading.id}`}>{heading.title}</a>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
