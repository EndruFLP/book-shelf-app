import './GenresButton.css';
import { ChevronDown } from 'lucide-react';

function GenresButton() {
	return (
		<button className="genres-button" type="button">
			All Genres
			<ChevronDown size={16} />
		</button>
	);
}

export default GenresButton;
