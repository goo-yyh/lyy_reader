import { createReadStream } from "node:fs";
import { readdir, readFile, stat } from "node:fs/promises";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Connect, type Plugin } from "vite";

type Language = "en" | "zh" | "other";

type LibraryDocument = {
  path: string;
  title: string;
  book: string;
  bookTitle: string;
  language: Language;
  section: string;
  fileName: string;
};

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const BOOKS_DIR = path.join(ROOT_DIR, "books");

const BOOK_TITLES: Record<string, string> = {
  "css-for-js": "CSS for JavaScript Developers",
  "joy-of-react": "The Joy of React",
  pi: "Pi Agent 工程手册",
};

const MIME_TYPES: Record<string, string> = {
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

function humanizeIdentifier(value: string) {
  return value
    .replace(/^\d+[_-]?/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function cleanMarkdownTitle(value: string) {
  return value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .trim();
}

async function walkMarkdownFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const children = await Promise.all(
    entries
      .filter((entry) => !entry.name.startsWith("."))
      .map(async (entry) => {
        const absolutePath = path.join(directory, entry.name);
        if (entry.isDirectory()) return walkMarkdownFiles(absolutePath);
        return entry.isFile() && entry.name.endsWith(".md")
          ? [absolutePath]
          : [];
      }),
  );

  return children.flat();
}

async function buildLibraryIndex() {
  const files = await walkMarkdownFiles(BOOKS_DIR);
  const documents: LibraryDocument[] = await Promise.all(
    files.map(async (absolutePath) => {
      const relativePath = path
        .relative(BOOKS_DIR, absolutePath)
        .split(path.sep)
        .join("/");
      const segments = relativePath.split("/");
      const book = segments[0] ?? "book";
      const maybeLanguage = segments[1];
      const language: Language =
        maybeLanguage === "en" || maybeLanguage === "zh"
          ? maybeLanguage
          : "other";
      const sectionStart = language === "other" ? 1 : 2;
      const section = segments.slice(sectionStart, -1).join("/") || "root";
      const source = await readFile(absolutePath, "utf8");
      const heading = source.match(/^#\s+(.+?)\s*$/m)?.[1];
      const fileName = path.basename(relativePath, ".md");

      return {
        path: relativePath,
        title: heading
          ? cleanMarkdownTitle(heading)
          : humanizeIdentifier(fileName),
        book,
        bookTitle: BOOK_TITLES[book] ?? humanizeIdentifier(book),
        language,
        section,
        fileName,
      };
    }),
  );

  documents.sort((left, right) =>
    left.path.localeCompare(right.path, ["zh-CN", "en"], {
      numeric: true,
      sensitivity: "base",
    }),
  );

  const books = Array.from(new Set(documents.map((document) => document.book))).map(
    (book) => {
      const bookDocuments = documents.filter((document) => document.book === book);
      return {
        id: book,
        title: bookDocuments[0]?.bookTitle ?? humanizeIdentifier(book),
        languages: Array.from(
          new Set(bookDocuments.map((document) => document.language)),
        ),
        count: bookDocuments.length,
      };
    },
  );

  return {
    generatedAt: new Date().toISOString(),
    total: documents.length,
    books,
    documents,
  };
}

function resolveBookFile(relativePath: string) {
  const absolutePath = path.resolve(BOOKS_DIR, relativePath);
  const booksPrefix = `${path.resolve(BOOKS_DIR)}${path.sep}`;
  return absolutePath.startsWith(booksPrefix) ? absolutePath : null;
}

function sendJson(response: ServerResponse, statusCode: number, body: unknown) {
  response.statusCode = statusCode;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.end(JSON.stringify(body));
}

function libraryPlugin(): Plugin {
  let libraryCache: Promise<Awaited<ReturnType<typeof buildLibraryIndex>>> | null =
    null;

  const getLibrary = () => {
    libraryCache ??= buildLibraryIndex();
    return libraryCache;
  };

  const middleware: Connect.NextHandleFunction = (request, response, next) => {
    const requestUrl = new URL(request.url ?? "/", "http://reader.local");

    if (requestUrl.pathname === "/api/library") {
      void getLibrary()
        .then((library) => sendJson(response, 200, library))
        .catch((error: unknown) => {
          const message = error instanceof Error ? error.message : "书库扫描失败";
          sendJson(response, 500, { error: message });
        });
      return;
    }

    if (!requestUrl.pathname.startsWith("/books/")) {
      next();
      return;
    }

    let relativePath: string;
    try {
      relativePath = decodeURIComponent(requestUrl.pathname.slice("/books/".length));
    } catch {
      sendJson(response, 400, { error: "无效的文件路径" });
      return;
    }

    const absolutePath = resolveBookFile(relativePath);
    if (!absolutePath) {
      sendJson(response, 403, { error: "禁止访问书库外的文件" });
      return;
    }

    void stat(absolutePath)
      .then((fileStat) => {
        if (!fileStat.isFile()) {
          sendJson(response, 404, { error: "文件不存在" });
          return;
        }

        response.statusCode = 200;
        response.setHeader(
          "Content-Type",
          MIME_TYPES[path.extname(absolutePath).toLowerCase()] ??
            "application/octet-stream",
        );
        response.setHeader("X-Content-Type-Options", "nosniff");
        response.setHeader(
          "Cache-Control",
          path.extname(absolutePath) === ".md"
            ? "no-store"
            : "public, max-age=3600",
        );

        if ((request as IncomingMessage).method === "HEAD") {
          response.end();
          return;
        }

        const stream = createReadStream(absolutePath);
        stream.on("error", () => {
          if (!response.headersSent) {
            sendJson(response, 500, { error: "读取文件失败" });
          } else {
            response.destroy();
          }
        });
        stream.pipe(response);
      })
      .catch(() => sendJson(response, 404, { error: "文件不存在" }));
  };

  return {
    name: "local-book-library",
    configureServer(server) {
      server.watcher.on("all", (_eventName, changedPath) => {
        if (changedPath.startsWith(BOOKS_DIR) && changedPath.endsWith(".md")) {
          libraryCache = null;
        }
      });
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), libraryPlugin()],
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
  },
});
