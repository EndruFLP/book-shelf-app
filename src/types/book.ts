export type Book = {
	id: string;
	title: string;
	author: string;
	coverUrl: string | null;
	rating: number;
	ratingsCount: number | null;
};

export type SearchResult = {
	total: number;
	books: Book[];
};
