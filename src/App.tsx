import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import SearchBar from './components/SearchBar/SearchBar';
import HeroPanel from './components/HeroPanel/HeroPanel';
import GenreFilters from './components/GenreFilters/GenreFilters';
import { useEffect, useState } from 'react';
import { searchBooks } from './services/bookApi';
import type { Book } from './types/book';
import BookCard from './components/BookCard/BookCard';
import { ArrowRight, Flame } from 'lucide-react';
import Spinner from './components/Spinner/Spinner';

function App() {
	const [books, setBooks] = useState<Book[]>([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		searchBooks('1984')
			.then((result) => {
				setBooks(result.books);
			})
			.finally(() => {
				setIsLoading(false);
			});
	}, []);

	return (
		<div className="shell">
			<Sidebar />
			<main className="content">
				<header className="topbar">
					<SearchBar />
				</header>
				<HeroPanel />
				<GenreFilters />
				<section className="book-list">
					<h2>
						<Flame size={22} fill="currentColor" />
						<span>Popular Books</span>
					</h2>
					<button className="book-list-see-all">
						See All
						<ArrowRight size={16} />
					</button>
					<div className="book-list-grid">
						{isLoading ? <Spinner /> : books.map((book) => <BookCard key={book.id} book={book} />)}
					</div>
				</section>
			</main>
		</div>
	);
}

export default App;
