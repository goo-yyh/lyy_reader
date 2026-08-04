import { AlertTriangle, Check, Copy, Workflow } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

type MermaidDiagramProps = {
  source: string;
};

type ReaderTheme = "light" | "dark";

function currentTheme(): ReaderTheme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function useReaderTheme() {
  const [theme, setTheme] = useState<ReaderTheme>(currentTheme);

  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(currentTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return theme;
}

export function MermaidDiagram({ source }: MermaidDiagramProps) {
  const componentId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const renderCountRef = useRef(0);
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const theme = useReaderTheme();

  useEffect(() => {
    let cancelled = false;
    setSvg("");
    setError("");

    void import("mermaid")
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif',
          flowchart: {
            htmlLabels: true,
            curve: "basis",
          },
          themeVariables:
            theme === "dark"
              ? {
                  background: "#232520",
                  primaryColor: "#472d25",
                  primaryTextColor: "#ecece5",
                  primaryBorderColor: "#e17b5f",
                  lineColor: "#a8ada2",
                  secondaryColor: "#29312d",
                  tertiaryColor: "#292b26",
                  noteBkgColor: "#292b26",
                  noteTextColor: "#ecece5",
                  actorBkg: "#292b26",
                  actorBorder: "#e17b5f",
                  actorTextColor: "#ecece5",
                  actorLineColor: "#6f746a",
                  signalColor: "#c8cbc2",
                  signalTextColor: "#ecece5",
                  labelBoxBkgColor: "#292b26",
                  labelBoxBorderColor: "#6f746a",
                  labelTextColor: "#ecece5",
                  loopTextColor: "#ecece5",
                }
              : {
                  background: "#ffffff",
                  primaryColor: "#f2ddd5",
                  primaryTextColor: "#252823",
                  primaryBorderColor: "#b64e36",
                  lineColor: "#776e65",
                  secondaryColor: "#e8efea",
                  tertiaryColor: "#f2efe7",
                  noteBkgColor: "#f2efe7",
                  noteTextColor: "#252823",
                  actorBkg: "#f2efe7",
                  actorBorder: "#b64e36",
                  actorTextColor: "#252823",
                  actorLineColor: "#aaa49a",
                  signalColor: "#504d47",
                  signalTextColor: "#252823",
                  labelBoxBkgColor: "#f2efe7",
                  labelBoxBorderColor: "#aaa49a",
                  labelTextColor: "#252823",
                  loopTextColor: "#252823",
                },
        });

        renderCountRef.current += 1;
        const renderId = `mermaid-${componentId}-${renderCountRef.current}`;
        const result = await mermaid.render(renderId, source);
        if (!cancelled) setSvg(result.svg);
      })
      .catch((renderError: unknown) => {
        if (cancelled) return;
        setError(
          renderError instanceof Error ? renderError.message : "图表语法解析失败",
        );
      });

    return () => {
      cancelled = true;
    };
  }, [componentId, source, theme]);

  const copySource = async () => {
    await navigator.clipboard.writeText(source);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <figure className="mermaid-diagram">
      <figcaption>
        <span>
          <Workflow size={15} aria-hidden="true" />
          图表
        </span>
        <button type="button" onClick={() => void copySource()}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "已复制" : "复制源码"}
        </button>
      </figcaption>

      {error ? (
        <div className="mermaid-error" role="alert">
          <div>
            <AlertTriangle size={18} aria-hidden="true" />
            <span>图表渲染失败，已保留原始内容</span>
          </div>
          <pre>
            <code>{source}</code>
          </pre>
          <small>{error}</small>
        </div>
      ) : svg ? (
        <div
          className="mermaid-canvas"
          // Mermaid 以严格安全模式从仓库内 Markdown 生成 SVG。
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div className="mermaid-loading" aria-label="正在绘制图表">
          <span />
          <span />
          <span />
        </div>
      )}
    </figure>
  );
}
