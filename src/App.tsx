import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import SearchBar from './components/SearchBar/SearchBar';
import HeroPanel from './components/HeroPanel/HeroPanel';
import GenreFilters from './components/GenreFilters/GenreFilters';
import { useEffect, useState } from 'react';
import { getPopularBooks, searchBooks } from './services/bookApi';
import type { Book, ReadingStatus } from './types/book';
import BookCard from './components/BookCard/BookCard';
import { BookOpen, ChartColumn, Flame, Heart, Search } from 'lucide-react';
import Spinner from './components/Spinner/Spinner';
import BookModal from './components/BookModal/BookModal';
import { useLocation } from 'react-router-dom';

function App() {
	const [books, setBooks] = useState<Book[]>([]);
	const [selectedGenre, setSelectedGenre] = useState('All');
	const [isLoading, setIsLoading] = useState(true);
	const [openBook, setOpenBook] = useState<Book | null>(null);
	const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
		const saved = localStorage.getItem('favoriteIds');
		return saved ? JSON.parse(saved) : [];
	});
	const [savedFavorites, setSavedFavorites] = useState<Book[]>(() => {
		const saved = localStorage.getItem('savedFavorites');
		return saved ? JSON.parse(saved) : [];
	});
	const [readingStatus, setReadingStatus] = useState<Record<string, ReadingStatus>>(() => {
		const saved = localStorage.getItem('readingStatus');
		return saved ? JSON.parse(saved) : {};
	});
	const [query, setQuery] = useState('');
	const [searchResults, setSearchResults] = useState<Book[] | null>(null);

	const { pathname } = useLocation();
	const page =
		pathname === '/favorites'
			? 'favorites'
			: pathname === '/library'
				? 'library'
				: pathname === '/reading'
					? 'reading'
					: 'home';
	const trimmedQuery = query.trim();

	const favoriteBooks = savedFavorites.filter(matchesQuery);
	const libraryBooks = books.filter((book) => readingStatus[book.id]).filter(matchesQuery);
	const readingBooks = books.filter((book) => readingStatus[book.id] === 'reading').filter(matchesQuery);

	const pageBooks =
		page === 'favorites'
			? favoriteBooks
			: page === 'library'
				? libraryBooks
				: page === 'reading'
					? readingBooks
					: trimmedQuery
						? (searchResults ?? [])
						: books;
	const visibleBooks = selectedGenre === 'All' ? pageBooks : pageBooks.filter((book) => book.genre === selectedGenre);

	function matchesQuery(book: Book) {
		if (!trimmedQuery) {
			return true;
		}
		return `${book.title} ${book.author}`.toLowerCase().includes(trimmedQuery.toLowerCase());
	}

	function toggleFavorites(book: Book) {
		setSavedFavorites((current) =>
			current.some((item) => item.id === book.id)
				? current.filter((item) => item.id !== book.id)
				: [...current, book],
		);
	}

	function selectPage() {
		setSelectedGenre('All');
		setQuery('');
		setSearchResults(null);
		setIsLoading(false);
	}

	function handleSearch(value: string) {
		setQuery(value);

		if (page === 'favorites') {
			return;
		}

		if (!value.trim()) {
			setSearchResults(null);
			setIsLoading(false);
			return;
		}

		setIsLoading(true);
	}

	function handleDelete() {
		setQuery('');
		setIsLoading(false);
		setSearchResults(null);
	}

	function setBookStatus(id: string, status: ReadingStatus) {
		setReadingStatus((current) => {
			if (current[id] === status) {
				const next = { ...current };
				delete next[id];
				return next;
			}
			return { ...current, [id]: status };
		});
	}

	useEffect(() => {
		if (!trimmedQuery || page === 'favorites') {
			return;
		}

		const timeout = setTimeout(() => {
			searchBooks(trimmedQuery)
				.then((result) => setSearchResults(result.books))
				.finally(() => setIsLoading(false));
		}, 400);

		return () => clearTimeout(timeout);
	}, [trimmedQuery, page]);

	useEffect(() => {
		localStorage.setItem('savedFavorites', JSON.stringify(savedFavorites));
		localStorage.setItem('readingStatus', JSON.stringify(readingStatus));
	}, [savedFavorites, readingStatus]);

	useEffect(() => {
		getPopularBooks()
			.then((popular) => {
				setBooks(popular);
			})
			.finally(() => {
				setIsLoading(false);
			});
	}, []);

	let title = 'Popular Books';
	let icon = <Flame size={20} color="#ff8a3d" fill="var(--close)" />;
	let emptyMessage = `No ${selectedGenre} books here.`;

	if (page === 'favorites') {
		title = 'Favorites';
		icon = <Heart size={20} color="#ee4aa4" fill="#ee4aa4" />;
	} else if (page === 'library') {
		title = 'My Library';
		icon = <BookOpen size={20} color="var(--accent)" />;
	} else if (page === 'reading') {
		title = 'Reading List';
		icon = <ChartColumn size={20} color="var(--yellow)" />;
	} else if (trimmedQuery) {
		title = 'Search results';
		icon = <Search size={20} color="var(--light-yellow)" fill="var(--text-muted)" />;
	}

	if (trimmedQuery) {
		emptyMessage = 'No books found.';
	} else if (page === 'favorites' && selectedGenre === 'All') {
		emptyMessage = 'No Favorite books here.';
	} else if (page === 'library' && selectedGenre === 'All') {
		emptyMessage = 'No books in your library.';
	} else if (page === 'reading' && selectedGenre === 'All') {
		emptyMessage = 'No books in your reading list.';
	}

	return (
		<div className="shell">
			<Sidebar onNavigate={selectPage} />
			<main className="content">
				<header className="topbar">
					<SearchBar value={query} onChange={handleSearch} onDelete={handleDelete} />
				</header>
				<HeroPanel />
				<GenreFilters selectedGenre={selectedGenre} onSelect={setSelectedGenre} />
				<section className="book-list">
					<h2>
						{icon}
						<span>{title}</span>
					</h2>
					<div className="book-list-grid">
						{isLoading ? (
							<Spinner />
						) : visibleBooks.length === 0 ? (
							<p className="book-list-empty">{emptyMessage}</p>
						) : (
							visibleBooks.map((book) => (
								<BookCard
									key={book.id}
									book={book}
									onOpen={setOpenBook}
									onFavorite={toggleFavorites}
									isFavorite={savedFavorites.some((item) => item.id === book.id)}
								/>
							))
						)}
					</div>
				</section>
				{openBook && (
					<BookModal
						book={openBook}
						status={readingStatus[openBook.id] ?? null}
						onStatus={(status) => setBookStatus(openBook.id, status)}
						onClose={() => setOpenBook(null)}
					/>
				)}
			</main>
		</div>
	);
}

export default App;
