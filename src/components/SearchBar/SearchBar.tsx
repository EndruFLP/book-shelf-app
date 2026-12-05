import { Search } from 'lucide-react';
import './SearchBar.css';
import GenresButton from '../GenresButton/GenresButton';

function SearchBar() {
	return (
		<div className="search-bar">
			<Search size={20} />
			<input type="text" placeholder="Search for books, authors..." />
			<GenresButton />
		</div>
	);
}

export default SearchBar;
