import { Search, X } from 'lucide-react';
import './SearchBar.css';
import GenresButton from '../GenresButton/GenresButton';

type SearchBarProps = {
	value: string;
	onChange: (value: string) => void;
	onDelete: () => void;
};

function SearchBar({ value, onChange, onDelete }: SearchBarProps) {
	return (
		<div className="search-bar">
			<Search size={20} />
			<input
				type="text"
				placeholder="Search for books, authors..."
				value={value}
				onChange={(event) => onChange(event.target.value)}
			/>
			{value.length !== 0 ? (
				<button type="button" className="search-bar-delete" onClick={onDelete}>
					<X />
				</button>
			) : (
				''
			)}

			<GenresButton />
		</div>
	);
}

export default SearchBar;
