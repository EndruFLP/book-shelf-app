import type { Book, SearchResult } from '../types/book';

type SearchDoc = {
	key: string;
	title: string;
	author_name?: string[];
	cover_i: number;
	ratings_average: number;
	ratings_count: number;
	subject?: string[];
};

type SearchResponse = {
	numFound: number;
	docs: SearchDoc[];
};

type WorkResponse = {
	description?: string | { value?: string };
};

const genreLabels = [
	{ match: 'science fiction', label: 'Sci-Fi' },
	{ match: 'fantasy', label: 'Fantasy' },
	{ match: 'mystery', label: 'Mystery' },
	{ match: 'romance', label: 'Romance' },
	{ match: 'thriller', label: 'Thriller' },
	{ match: 'dystop', label: 'Dystopian' },
	{ match: 'history', label: 'History' },
	{ match: 'fiction', label: 'Fiction' },
];
function toGenre(subjects?: string[]) {
	if (!subjects) {
		return null;
	}
	const names = subjects.map((subject) => subject.toLowerCase());
	const found = genreLabels.find(({ match }) => names.some((name) => name === match || name.startsWith(match)));
	return found ? found.label : null;
}

function toBook(doc: SearchDoc): Book {
	return {
		id: doc.key,
		title: doc.title,
		author: doc.author_name?.[0] ?? 'Unknown author',
		coverUrl: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : null,
		rating: doc.ratings_average ?? null,
		ratingsCount: doc.ratings_count ?? null,
		genre: toGenre(doc.subject),
	};
}

export async function searchBooks(query: string): Promise<SearchResult> {
	const response = await fetch(
		`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=5&fields=key,title,author_name,cover_i,ratings_average,ratings_count,subject`,
	);
	if (!response.ok) {
		throw new Error('Search failed!');
	}

	const data: SearchResponse = await response.json();
	console.log('ALL BOOKS=====', data);

	return {
		total: data.numFound,
		books: data.docs.map(toBook),
	};
}

export async function getPopularBooks(): Promise<Book[]> {
	const response = await fetch(
		`https://openlibrary.org/search.json?q=language:eng&sort=already_read&limit=50&fields=key,title,author_name,cover_i,ratings_average,ratings_count,subject`,
	);

	if (!response.ok) {
		throw new Error('Search failed!');
	}

	const data: SearchResponse = await response.json();
	console.log('POPULAR BOOKS=====', data);

	return data.docs
		.map(toBook)
		.filter((book) => book.rating >= 4)
		.slice(0, 30);
}

export async function getBookDescription(id: string): Promise<string | null> {
	const response = await fetch(`https://openlibrary.org${id}.json`);
	if (!response.ok) {
		throw new Error('Book failed!');
	}
	const data: WorkResponse = await response.json();
	console.log('DESCRIPTION=====', data);
	if (!data.description) {
		return null;
	}
	if (typeof data.description === 'string') {
		return data.description;
	}
	return data.description.value ?? null;
}
