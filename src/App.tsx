import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import SearchBar from './components/SearchBar/SearchBar';
import HeroPanel from './components/HeroPanel/HeroPanel';
import GenreFilters from './components/GenreFilters/GenreFilters';
import { useEffect, useRef, useState } from 'react';
import { getBooks, searchBooks } from './services/bookApi';
import type { Book, ReadingStatus, SavedReading } from './types/book';
import BookCard from './components/BookCard/BookCard';
import { ArrowUp, BookOpen, ChartColumn, Heart, Library, Search } from 'lucide-react';
import Spinner from './components/Spinner/Spinner';
import BookModal from './components/BookModal/BookModal';
import { useLocation } from 'react-router-dom';

function App() {
	const [books, setBooks] = useState<Book[]>([]);
	const [selectedGenre, setSelectedGenre] = useState('All');
	const [isLoading, setIsLoading] = useState(true);
	const [openBook, setOpenBook] = useState<Book | null>(null);
	const [savedFavorites, setSavedFavorites] = useState<Book[]>(() => {
		const saved = localStorage.getItem('savedFavorites');
		return saved ? JSON.parse(saved) : [];
	});
	const [savedReading, setSavedReading] = useState<Record<string, SavedReading>>(() => {
		const saved = localStorage.getItem('savedReading');
		return saved ? JSON.parse(saved) : {};
	});
	const [query, setQuery] = useState('');
	const [searchResults, setSearchResults] = useState<Book[] | null>(null);
	const [bookPage, setBookPage] = useState(1);
	const [totalBooks, setTotalBooks] = useState(0);
	const [isLoadingMore, setIsLoadingMore] = useState(false);
	const [showScrollTop, setShowScrollTop] = useState(false);
	const contentRef = useRef<HTMLElement>(null);
	const topbarRef = useRef<HTMLElement>(null);
	const bookListRef = useRef<HTMLElement>(null);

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
	const libraryBooks = Object.values(savedReading)
		.map((entry) => entry.book)
		.filter(matchesQuery);
	const readingBooks = Object.values(savedReading)
		.filter((entry) => entry.status === 'reading')
		.map((entry) => entry.book)
		.filter(matchesQuery);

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

		if (page !== 'home') {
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

	function setBookStatus(book: Book, status: ReadingStatus) {
		setSavedReading((current) => {
			if (current[book.id]?.status === status) {
				const next = { ...current };
				delete next[book.id];
				return next;
			}
			return { ...current, [book.id]: { book, status } };
		});
	}

	function scrollTo(element: HTMLElement | null) {
		element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}

	useEffect(() => {
		if (!trimmedQuery || page !== 'home') {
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
		localStorage.setItem('savedReading', JSON.stringify(savedReading));
	}, [savedFavorites, savedReading]);

	useEffect(() => {
		const content = contentRef.current;
		const topbar = topbarRef.current;
		if (!content || !topbar) {
			return;
		}

		const onScroll = () => {
			const contentTop = content.getBoundingClientRect().top;
			const topbarBottom = topbar.getBoundingClientRect().bottom;
			setShowScrollTop(topbarBottom < contentTop);
		};

		content.addEventListener('scroll', onScroll);
		return () => content.removeEventListener('scroll', onScroll);
	}, []);

	function scrollToTop() {
		contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
	}

	useEffect(() => {
		getBooks(1)
			.then((result) => {
				setBooks(result.books);
				setTotalBooks(result.total);
			})
			.finally(() => {
				setIsLoading(false);
			});
	}, []);

	function loadMore() {
		const nextPage = bookPage + 1;
		setIsLoadingMore(true);
		getBooks(nextPage)
			.then((result) => {
				setBooks((current) => {
					const ids = new Set(current.map((book) => book.id));
					return [...current, ...result.books.filter((book) => !ids.has(book.id))];
				});
				setTotalBooks(result.total);
				setBookPage(nextPage);
			})
			.finally(() => {
				setIsLoadingMore(false);
			});
	}

	let title = 'All Books';
	let icon = <Library size={20} color="var(--accent)" />;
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
			<main className={showScrollTop ? 'content has-scroll-top' : 'content'} ref={contentRef}>
				<header className="topbar" ref={topbarRef}>
					<SearchBar value={query} onChange={handleSearch} onDelete={handleDelete} />
				</header>
				<HeroPanel onExplore={() => scrollTo(bookListRef.current)} />
				<GenreFilters selectedGenre={selectedGenre} onSelect={setSelectedGenre} />
				<section className="book-list" ref={bookListRef}>
					<h2>
						{icon}
						<span>{title}</span>
					</h2>
					<div className="book-list-grid">
						{page === 'home' && isLoading ? (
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
					{page === 'home' && !trimmedQuery && !isLoading && books.length < totalBooks && (
						<button type="button" className="load-more" onClick={loadMore} disabled={isLoadingMore}>
							{isLoadingMore ? 'Loading...' : 'Load more'}
						</button>
					)}
				</section>
				{showScrollTop && (
					<button type="button" className="scroll-top" onClick={scrollToTop} aria-label="Back to top">
						<ArrowUp size={20} />
					</button>
				)}
				{openBook && (
					<BookModal
						book={openBook}
						status={savedReading[openBook.id]?.status ?? null}
						onStatus={(status) => setBookStatus(openBook, status)}
						onClose={() => setOpenBook(null)}
					/>
				)}
			</main>
		</div>
	);
}

export default App;
