import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import SearchBar from './components/SearchBar/SearchBar';
import HeroPanel from './components/HeroPanel/HeroPanel';
import GenreFilters from './components/GenreFilters/GenreFilters';
import { useEffect } from 'react';
import { searchBooks } from './services/bookApi';

function App() {
	useEffect(() => {
		searchBooks('harry potter').then((result) => {
			console.log(result.total, result.books);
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
			</main>
		</div>
	);
}

export default App;

