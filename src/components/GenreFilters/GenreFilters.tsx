import { BookOpen, CloudLightning, Heart, Landmark, Rocket, Search, Square, Wand } from 'lucide-react';
import './GenreFilters.css';

const genres = [
	{ id: 'all', label: 'All', subject: '', Icon: Square },
	{ id: 'fiction', label: 'Fiction', subject: 'fiction', Icon: BookOpen },
	{ id: 'fantasy', label: 'Fantasy', subject: 'fantasy', Icon: Wand },
	{ id: 'scifi', label: 'Sci-Fi', subject: 'science_fiction', Icon: Rocket },
	{ id: 'mystery', label: 'Mystery', subject: 'mystery', Icon: Search },
	{ id: 'romance', label: 'Romance', subject: 'romance', Icon: Heart },
	{ id: 'thriller', label: 'Thriller', subject: 'thriller', Icon: CloudLightning },
	{ id: 'history', label: 'History', subject: 'history', Icon: Landmark },
];

function GenreFilters() {
	return (
		<div className="genre-filters">
			{genres.map(({ id, label, Icon }) => (
				<button type="button" key={id} className={id === 'all' ? 'genre-chip is-active' : 'genre-chip'}>
					<Icon size={16} />
					{label}
				</button>
			))}
		</div>
	);
}

export default GenreFilters;
