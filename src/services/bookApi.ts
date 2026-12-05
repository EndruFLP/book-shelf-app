import type { Book, SearchResult } from '../types/book';

type SearchDoc = {
	key: string;
	title: string;
	author_name?: string[];
	cover_i: number;
	ratings_average: number;
	ratings_count: number;
};

type SearchResponse = {
	numFound: number;
	docs: SearchDoc[];
};

function toBook(doc: SearchDoc): Book {
	return {
		id: doc.key,
		title: doc.title,
		author: doc.author_name?.[0] ?? 'Unknown author',
		coverUrl: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : null,
		rating: doc.ratings_average ?? null,
		ratingsCount: doc.ratings_count ?? null,
	};
}

export async function searchBooks(query: string): Promise<SearchResult> {
	const response = await fetch(
		`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=5&fields=key,title,author_name,cover_i,ratings_average,ratings_count`,
	);
	if (!response.ok) {
		throw new Error('Search failed!');
	}

	const data: SearchResponse = await response.json();

	return {
		total: data.numFound,
		books: data.docs.map(toBook),
	};
}
