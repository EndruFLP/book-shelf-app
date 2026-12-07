import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import SearchBar from './components/SearchBar/SearchBar';
import HeroPanel from './components/HeroPanel/HeroPanel';
import GenreFilters from './components/GenreFilters/GenreFilters';
import { useEffect, useState } from 'react';
import { getPopularBooks } from './services/bookApi';
import type { Book } from './types/book';
import BookCard from './components/BookCard/BookCard';
import { Flame } from 'lucide-react';
import Spinner from './components/Spinner/Spinner';
import BookModal from './components/BookModal/BookModal';

function App() {
	const [books, setBooks] = useState<Book[]>([]);
	const [selectedGenre, setSelectedGenre] = useState('All');
	const [isLoading, setIsLoading] = useState(true);
	const [openBook, setOpenBook] = useState<Book | null>(null);

	useEffect(() => {
		getPopularBooks()
			.then((popular) => {
				setBooks(popular);
			})
			.finally(() => {
				setIsLoading(false);
			});
	}, []);

	const visibleBooks = selectedGenre === 'All' ? books : books.filter((book) => book.genre === selectedGenre);

	return (
		<div className="shell">
			<Sidebar />
			<main className="content">
				<header className="topbar">
					<SearchBar />
				</header>
				<HeroPanel />
				<GenreFilters selectedGenre={selectedGenre} onSelect={setSelectedGenre} />
				<section className="book-list">
					<h2>
						<Flame size={28} fill="currentColor" />
						<span>Popular Books</span>
					</h2>
					<div className="book-list-grid">
						{isLoading ? (
							<Spinner />
						) : visibleBooks.length === 0 ? (
							<p className="book-list-empty">No {selectedGenre} books here.</p>
						) : (
							visibleBooks.map((book) => <BookCard key={book.id} book={book} onOpen={setOpenBook} />)
						)}
					</div>
				</section>
				{openBook && <BookModal book={openBook} onClose={() => setOpenBook(null)} />}
			</main>
		</div>
	);
}

export default App;
