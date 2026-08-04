import {
  BookMarked,
  ChevronDown,
  FileText,
  Library,
  Search,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { humanizeSection, languageLabel } from "../lib/paths";
import type {
  Language,
  LibraryDocument,
  LibraryIndex,
} from "../types";

type SidebarProps = {
  library: LibraryIndex;
  currentDocument: LibraryDocument;
  isOpen: boolean;
  searchSignal: number;
  onClose: () => void;
  onNavigate: (path: string) => void;
};

export function Sidebar({
  library,
  currentDocument,
  isOpen,
  searchSignal,
  onClose,
  onNavigate,
}: SidebarProps) {
  const [query, setQuery] = useState("");
  const [openSections, setOpenSections] = useState<Set<string>>(
    () => new Set([currentDocument.section]),
  );
  const searchInputRef = useRef<HTMLInputElement>(null);

  const availableLanguages = useMemo(
    () =>
      Array.from(
        new Set(
          library.documents
            .filter((document) => document.book === currentDocument.book)
            .map((document) => document.language),
        ),
      ),
    [currentDocument.book, library.documents],
  );

  const visibleDocuments = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return library.documents.filter((document) => {
      if (
        document.book !== currentDocument.book ||
        document.language !== currentDocument.language
      ) {
        return false;
      }
      if (!normalizedQuery) return true;
      return `${document.title} ${document.fileName} ${document.section}`
        .toLocaleLowerCase()
        .includes(normalizedQuery);
    });
  }, [currentDocument.book, currentDocument.language, library.documents, query]);

  const groupedDocuments = useMemo(() => {
    const groups = new Map<string, LibraryDocument[]>();
    visibleDocuments.forEach((document) => {
      const group = groups.get(document.section) ?? [];
      group.push(document);
      groups.set(document.section, group);
    });
    return Array.from(groups.entries());
  }, [visibleDocuments]);

  useEffect(() => {
    setOpenSections((current) => {
      const next = new Set(current);
      next.add(currentDocument.section);
      return next;
    });
  }, [currentDocument.section]);

  useEffect(() => {
    if (searchSignal > 0) {
      window.setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [searchSignal]);

  const switchBook = (book: string) => {
    const sameLanguage = library.documents.find(
      (document) =>
        document.book === book && document.language === currentDocument.language,
    );
    const firstDocument =
      sameLanguage ?? library.documents.find((document) => document.book === book);
    if (firstDocument) onNavigate(firstDocument.path);
  };

  const switchLanguage = (language: Language) => {
    const currentSegments = currentDocument.path.split("/");
    if (currentSegments[1] === "en" || currentSegments[1] === "zh") {
      currentSegments[1] = language;
      const counterpart = library.documents.find(
        (document) => document.path === currentSegments.join("/"),
      );
      if (counterpart) {
        onNavigate(counterpart.path);
        return;
      }
    }

    const fallback = library.documents.find(
      (document) =>
        document.book === currentDocument.book && document.language === language,
    );
    if (fallback) onNavigate(fallback.path);
  };

  const toggleSection = (section: string, isOpenNow: boolean) => {
    setOpenSections((current) => {
      const next = new Set(current);
      if (isOpenNow) next.add(section);
      else next.delete(section);
      return next;
    });
  };

  return (
    <>
      <button
        className={`sidebar-scrim ${isOpen ? "is-visible" : ""}`}
        type="button"
        aria-label="关闭目录"
        onClick={onClose}
      />
      <aside className={`sidebar ${isOpen ? "is-open" : ""}`}>
        <div className="sidebar-heading">
          <div className="sidebar-heading-title">
            <span className="sidebar-icon-wrap" aria-hidden="true">
              <Library size={18} />
            </span>
            <div>
              <strong>我的书库</strong>
              <span>{library.total.toLocaleString()} 篇内容</span>
            </div>
          </div>
          <button
            className="icon-button sidebar-close"
            type="button"
            aria-label="关闭目录"
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </div>

        <div className="sidebar-controls">
          <label className="book-select-label" htmlFor="book-select">
            当前书籍
          </label>
          <div className="book-select-wrap">
            <BookMarked size={17} aria-hidden="true" />
            <select
              id="book-select"
              value={currentDocument.book}
              onChange={(event) => switchBook(event.target.value)}
            >
              {library.books.map((book) => (
                <option key={book.id} value={book.id}>
                  {book.title}
                </option>
              ))}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </div>

          {availableLanguages.length > 1 ? (
            <div className="language-switcher" aria-label="内容语言">
              {availableLanguages.map((language) => (
                <button
                  key={language}
                  type="button"
                  className={
                    language === currentDocument.language ? "is-active" : ""
                  }
                  onClick={() => switchLanguage(language)}
                >
                  {languageLabel(language)}
                </button>
              ))}
            </div>
          ) : (
            <div className="single-language">
              {languageLabel(currentDocument.language)}版本
            </div>
          )}

          <label className="chapter-search">
            <Search size={16} aria-hidden="true" />
            <input
              ref={searchInputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索本书章节"
              aria-label="搜索本书章节"
            />
            <kbd>⌘K</kbd>
          </label>
        </div>

        <nav className="chapter-nav" aria-label="书籍目录">
          {groupedDocuments.length > 0 ? (
            groupedDocuments.map(([section, documents]) => {
              const sectionOpen = query
                ? true
                : openSections.has(section) ||
                  documents.some((document) => document.path === currentDocument.path);
              return (
                <details
                  key={section}
                  open={sectionOpen}
                  onToggle={(event) => {
                    if (!query) toggleSection(section, event.currentTarget.open);
                  }}
                >
                  <summary>
                    <span>{humanizeSection(section, currentDocument.language)}</span>
                    <span className="section-count">{documents.length}</span>
                    <ChevronDown size={15} aria-hidden="true" />
                  </summary>
                  <ol>
                    {documents.map((document) => (
                      <li key={document.path}>
                        <button
                          type="button"
                          className={
                            document.path === currentDocument.path
                              ? "is-current"
                              : ""
                          }
                          aria-current={
                            document.path === currentDocument.path
                              ? "page"
                              : undefined
                          }
                          onClick={() => onNavigate(document.path)}
                        >
                          <FileText size={14} aria-hidden="true" />
                          <span>{document.title}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </details>
              );
            })
          ) : (
            <div className="empty-search">
              <Search size={20} aria-hidden="true" />
              <p>没有找到匹配的章节</p>
              <button type="button" onClick={() => setQuery("")}>
                清除搜索
              </button>
            </div>
          )}
        </nav>
      </aside>
    </>
  );
}
