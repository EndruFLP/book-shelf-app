import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import SearchBar from './components/SearchBar/SearchBar';
import HeroPanel from './components/HeroPanel/HeroPanel';
import GenreFilters from './components/GenreFilters/GenreFilters';
import { useEffect, useState } from 'react';
import { getPopularBooks } from './services/bookApi';
import type { Book } from './types/book';
import BookCard from './components/BookCard/BookCard';
import { Flame, Heart } from 'lucide-react';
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
	const { pathname } = useLocation();
	const page = pathname === '/favorites' ? 'favorites' : 'home';

	const pageBooks = page === 'favorites' ? books.filter((book) => favoriteIds.includes(book.id)) : books;
	const visibleBooks = selectedGenre === 'All' ? pageBooks : pageBooks.filter((book) => book.genre === selectedGenre);

	useEffect(() => {
		localStorage.setItem('favoriteIds', JSON.stringify(favoriteIds));
	}, [favoriteIds]);

	useEffect(() => {
		getPopularBooks()
			.then((popular) => {
				setBooks(popular);
			})
			.finally(() => {
				setIsLoading(false);
			});
	}, []);

	function toggleFavorites(id: string) {
		setFavoriteIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
	}

	function selectPage() {
		setSelectedGenre('All');
	}

	return (
		<div className="shell">
			<Sidebar onNavigate={selectPage} />
			<main className="content">
				<header className="topbar">
					<SearchBar />
				</header>
				<HeroPanel />
				<GenreFilters selectedGenre={selectedGenre} onSelect={setSelectedGenre} />
				<section className="book-list">
					<h2>
						{page === 'favorites' ? (
							<Heart size={20} color="var(--close)" fill="var(--close)" />
						) : (
							<Flame size={20} color="#ff8a3d" fill="var(--close)" />
						)}
						<span>{page === 'favorites' ? 'Favorites' : 'Popular Books'}</span>
					</h2>
					<div className="book-list-grid">
						{isLoading ? (
							<Spinner />
						) : visibleBooks.length === 0 ? (
							<p className="book-list-empty">
								{page === 'favorites' && selectedGenre === 'All'
									? 'No Favorite books here.'
									: `No ${selectedGenre} books here.`}
							</p>
						) : (
							visibleBooks.map((book) => (
								<BookCard
									key={book.id}
									book={book}
									onOpen={setOpenBook}
									onFavorite={toggleFavorites}
									isFavorite={favoriteIds.includes(book.id)}
								/>
							))
						)}
					</div>
				</section>
				{openBook && <BookModal book={openBook} onClose={() => setOpenBook(null)} />}
			</main>
		</div>
	);
}

export default App;
