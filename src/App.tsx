import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  ChevronRight,
  LoaderCircle,
  Menu,
  Moon,
  Search,
  Sun,
  Type,
  X,
} from "lucide-react";
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Sidebar } from "./components/Sidebar";
import { bookFileUrl, humanizeSection, languageLabel } from "./lib/paths";
import type { LibraryDocument, LibraryIndex } from "./types";

const contentCache = new Map<string, string>();
const FONT_SCALES = [0.94, 1, 1.08];
const MarkdownReader = lazy(() =>
  import("./components/MarkdownReader").then((module) => ({
    default: module.MarkdownReader,
  })),
);

function getRequestedDocument() {
  return new URL(window.location.href).searchParams.get("doc");
}

function getInitialTheme(): "light" | "dark" {
  const savedTheme = localStorage.getItem("reader-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function estimateReadingTime(content: string, language: LibraryDocument["language"]) {
  const codeRemoved = content.replace(/```[\s\S]*?```/g, " ");
  if (language === "zh") {
    const chineseCharacters = codeRemoved.match(/[\u3400-\u9fff]/g)?.length ?? 0;
    const latinWords = codeRemoved.match(/[A-Za-z0-9]+/g)?.length ?? 0;
    return Math.max(1, Math.ceil(chineseCharacters / 420 + latinWords / 220));
  }
  const words = codeRemoved.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

function LoadingState() {
  return (
    <div className="loading-state" aria-live="polite">
      <LoaderCircle className="spin" size={24} />
      <span>正在整理书页…</span>
    </div>
  );
}

function App() {
  const [library, setLibrary] = useState<LibraryIndex | null>(null);
  const [libraryError, setLibraryError] = useState("");
  const [currentPath, setCurrentPath] = useState<string | null>(null);
  const [content, setContent] = useState("");
  const [contentError, setContentError] = useState("");
  const [contentLoading, setContentLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchSignal, setSearchSignal] = useState(0);
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);
  const [fontScaleIndex, setFontScaleIndex] = useState(() => {
    const stored = Number(localStorage.getItem("reader-font-scale"));
    return Number.isInteger(stored) && stored >= 0 && stored < FONT_SCALES.length
      ? stored
      : 1;
  });
  const [readingProgress, setReadingProgress] = useState(0);
  const [imagePreview, setImagePreview] = useState<{
    source: string;
    alt: string;
  } | null>(null);
  const contentScrollRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLibraryError("");
    fetch("/api/library", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`书库接口返回 ${response.status}`);
        return (await response.json()) as LibraryIndex;
      })
      .then((nextLibrary) => {
        setLibrary(nextLibrary);
        const requestedPath = getRequestedDocument();
        const storedPath = localStorage.getItem("reader-last-document");
        const initialDocument =
          nextLibrary.documents.find((document) => document.path === requestedPath) ??
          nextLibrary.documents.find((document) => document.path === storedPath) ??
          nextLibrary.documents[0];

        if (initialDocument) {
          setCurrentPath(initialDocument.path);
          const nextUrl = new URL(window.location.href);
          nextUrl.searchParams.set("doc", initialDocument.path);
          window.history.replaceState(null, "", nextUrl);
        }
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setLibraryError(error instanceof Error ? error.message : "无法加载书库");
      });
    return () => controller.abort();
  }, []);

  const currentDocument = useMemo(
    () =>
      library?.documents.find((document) => document.path === currentPath) ?? null,
    [currentPath, library],
  );

  const sameBookDocuments = useMemo(
    () =>
      currentDocument && library
        ? library.documents.filter(
            (document) =>
              document.book === currentDocument.book &&
              document.language === currentDocument.language,
          )
        : [],
    [currentDocument, library],
  );

  const currentDocumentIndex = currentDocument
    ? sameBookDocuments.findIndex((document) => document.path === currentDocument.path)
    : -1;
  const previousDocument =
    currentDocumentIndex > 0 ? sameBookDocuments[currentDocumentIndex - 1] : null;
  const nextDocument =
    currentDocumentIndex >= 0 && currentDocumentIndex < sameBookDocuments.length - 1
      ? sameBookDocuments[currentDocumentIndex + 1]
      : null;

  const scrollToHash = useCallback((hash: string) => {
    if (!hash) return;
    const decodedId = decodeURIComponent(hash.replace(/^#/, ""));
    window.requestAnimationFrame(() => {
      const element = document.getElementById(decodedId);
      element?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const navigateTo = useCallback(
    (path: string, hash = "", replace = false) => {
      if (!library?.documents.some((document) => document.path === path)) return;
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set("doc", path);
      nextUrl.hash = hash;
      window.history[replace ? "replaceState" : "pushState"](null, "", nextUrl);
      setCurrentPath(path);
      setSidebarOpen(false);
      if (path === currentPath && hash) scrollToHash(hash);
    },
    [currentPath, library, scrollToHash],
  );

  const loadCurrentContent = useCallback(
    async (signal?: AbortSignal) => {
      if (!currentDocument) return;
      setContentError("");
      const cached = contentCache.get(currentDocument.path);
      if (cached !== undefined) {
        setContent(cached);
        return;
      }

      setContentLoading(true);
      try {
        const response = await fetch(bookFileUrl(currentDocument.path), { signal });
        if (!response.ok) throw new Error(`章节文件返回 ${response.status}`);
        const markdown = await response.text();
        contentCache.set(currentDocument.path, markdown);
        setContent(markdown);
      } catch (error: unknown) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setContentError(error instanceof Error ? error.message : "章节读取失败");
      } finally {
        setContentLoading(false);
      }
    },
    [currentDocument],
  );

  useEffect(() => {
    if (!currentDocument) return;
    const controller = new AbortController();
    setContent("");
    contentScrollRef.current?.scrollTo({ top: 0 });
    localStorage.setItem("reader-last-document", currentDocument.path);
    document.title = `${currentDocument.title} · 墨读`;
    void loadCurrentContent(controller.signal);
    return () => controller.abort();
  }, [currentDocument, loadCurrentContent]);

  useEffect(() => {
    if (content && window.location.hash) {
      window.setTimeout(() => scrollToHash(window.location.hash), 40);
    }
  }, [content, scrollToHash]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("reader-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    metaTheme?.setAttribute("content", theme === "dark" ? "#171815" : "#f6f3ec");
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--reader-scale",
      String(FONT_SCALES[fontScaleIndex]),
    );
    localStorage.setItem("reader-font-scale", String(fontScaleIndex));
  }, [fontScaleIndex]);

  useEffect(() => {
    const handlePopState = () => {
      const requestedPath = getRequestedDocument();
      if (requestedPath && library?.documents.some((doc) => doc.path === requestedPath)) {
        setCurrentPath(requestedPath);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [library]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSidebarOpen(true);
        setSearchSignal((signal) => signal + 1);
      }
      if (event.key === "Escape") {
        setSidebarOpen(false);
        setImagePreview(null);
      }
      if (event.altKey && event.key === "ArrowLeft" && previousDocument) {
        navigateTo(previousDocument.path);
      }
      if (event.altKey && event.key === "ArrowRight" && nextDocument) {
        navigateTo(nextDocument.path);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigateTo, nextDocument, previousDocument]);

  const handleScroll = () => {
    const element = contentScrollRef.current;
    if (!element) return;
    const available = element.scrollHeight - element.clientHeight;
    setReadingProgress(available > 0 ? element.scrollTop / available : 0);
  };

  if (libraryError) {
    return (
      <main className="fatal-state">
        <AlertCircle size={28} />
        <h1>书库暂时打不开</h1>
        <p>{libraryError}</p>
        <button type="button" onClick={() => window.location.reload()}>
          重新加载
        </button>
      </main>
    );
  }

  if (!library || !currentDocument) {
    return <LoadingState />;
  }

  const readingMinutes = content
    ? estimateReadingTime(content, currentDocument.language)
    : 0;

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-primary">
          <button
            className="icon-button mobile-menu"
            type="button"
            aria-label="打开书籍目录"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="brand-mark" aria-hidden="true">
            <BookOpenText size={21} />
          </div>
          <div className="brand-copy">
            <strong>墨读</strong>
            <span>本地书库</span>
          </div>
          <div className="header-divider" />
          <div className="current-location">
            <span>{currentDocument.bookTitle}</span>
            <ChevronRight size={14} />
            <strong>{currentDocument.title}</strong>
          </div>
        </div>

        <div className="header-actions">
          <button
            className="search-trigger"
            type="button"
            aria-label="搜索章节"
            onClick={() => {
              setSidebarOpen(true);
              setSearchSignal((signal) => signal + 1);
            }}
          >
            <Search size={16} />
            <span>搜索章节</span>
            <kbd>⌘K</kbd>
          </button>
          <button
            className="icon-button"
            type="button"
            title="调整正文字号"
            aria-label="调整正文字号"
            onClick={() =>
              setFontScaleIndex((current) => (current + 1) % FONT_SCALES.length)
            }
          >
            <Type size={19} />
            <span className="font-scale-dot">{fontScaleIndex + 1}</span>
          </button>
          <button
            className="icon-button"
            type="button"
            title={theme === "dark" ? "切换为浅色" : "切换为深色"}
            aria-label={theme === "dark" ? "切换为浅色" : "切换为深色"}
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          >
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>
        <div
          className="reading-progress"
          style={{ transform: `scaleX(${readingProgress})` }}
        />
      </header>

      <div className="app-body">
        <Sidebar
          library={library}
          currentDocument={currentDocument}
          isOpen={sidebarOpen}
          searchSignal={searchSignal}
          onClose={() => setSidebarOpen(false)}
          onNavigate={navigateTo}
        />

        <main
          ref={contentScrollRef}
          className="content-scroll"
          onScroll={handleScroll}
        >
          <div className="reading-surface">
            <div className="article-meta">
              <div className="breadcrumbs">
                <span>{currentDocument.bookTitle}</span>
                <ChevronRight size={13} />
                <span>
                  {humanizeSection(currentDocument.section, currentDocument.language)}
                </span>
              </div>
              <div className="article-stats">
                <span>{languageLabel(currentDocument.language)}</span>
                {readingMinutes > 0 ? <span>约 {readingMinutes} 分钟</span> : null}
                <span>
                  {currentDocumentIndex + 1} / {sameBookDocuments.length}
                </span>
              </div>
            </div>

            {contentLoading ? <LoadingState /> : null}
            {contentError ? (
              <div className="inline-error">
                <AlertCircle size={21} />
                <div>
                  <strong>这一页读取失败</strong>
                  <p>{contentError}</p>
                </div>
                <button type="button" onClick={() => void loadCurrentContent()}>
                  重试
                </button>
              </div>
            ) : null}
            {content && !contentLoading ? (
              <Suspense fallback={<LoadingState />}>
                <MarkdownReader
                  content={content}
                  documentPath={currentDocument.path}
                  onNavigate={navigateTo}
                  onImageOpen={(source, alt) => setImagePreview({ source, alt })}
                />
              </Suspense>
            ) : null}

            <nav className="page-navigation" aria-label="前后章节">
              {previousDocument ? (
                <button type="button" onClick={() => navigateTo(previousDocument.path)}>
                  <ArrowLeft size={18} />
                  <span>
                    <small>上一篇</small>
                    <strong>{previousDocument.title}</strong>
                  </span>
                </button>
              ) : (
                <span />
              )}
              {nextDocument ? (
                <button
                  className="next-page"
                  type="button"
                  onClick={() => navigateTo(nextDocument.path)}
                >
                  <span>
                    <small>下一篇</small>
                    <strong>{nextDocument.title}</strong>
                  </span>
                  <ArrowRight size={18} />
                </button>
              ) : null}
            </nav>
          </div>
        </main>
      </div>

      {imagePreview ? (
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={imagePreview.alt || "图片预览"}
          onClick={() => setImagePreview(null)}
        >
          <button
            className="lightbox-close"
            type="button"
            aria-label="关闭图片预览"
            onClick={() => setImagePreview(null)}
          >
            <X size={22} />
          </button>
          <img
            src={imagePreview.source}
            alt={imagePreview.alt}
            onClick={(event) => event.stopPropagation()}
          />
          {imagePreview.alt ? <p>{imagePreview.alt}</p> : null}
        </div>
      ) : null}
    </div>
  );
}

export default App;
