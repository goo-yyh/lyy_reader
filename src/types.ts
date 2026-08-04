export type Language = "en" | "zh" | "other";

export type LibraryDocument = {
  path: string;
  title: string;
  book: string;
  bookTitle: string;
  language: Language;
  section: string;
  fileName: string;
};

export type LibraryBook = {
  id: string;
  title: string;
  languages: Language[];
  count: number;
};

export type LibraryIndex = {
  generatedAt: string;
  total: number;
  books: LibraryBook[];
  documents: LibraryDocument[];
};

export type Heading = {
  depth: number;
  title: string;
  id: string;
};
