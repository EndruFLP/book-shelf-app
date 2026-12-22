export type Book = {
	id: string;
	title: string;
	author: string;
	coverUrl: string | null;
	rating: number;
	ratingsCount: number | null;
	genre: string | null;
};

export type SearchResult = {
	total: number;
	books: Book[];
};

export type ReadingStatus = 'to-read' | 'reading' | 'read';

export type SavedReading = {
	book: Book;
	status: ReadingStatus;
};
