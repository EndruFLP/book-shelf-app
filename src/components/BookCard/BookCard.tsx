import { Star, Heart } from 'lucide-react';
import type { Book } from '../../types/book';
import './BookCard.css';

type BookCardProps = {
	book: Book;
	onOpen: (book: Book) => void;
	isFavorite: boolean;
	onFavorite: (id: string) => void;
};

function BookCard({ book, onOpen, isFavorite, onFavorite }: BookCardProps) {
	return (
		<article className="book-card" onClick={() => onOpen(book)}>
			<div className="book-card-cover-wrap">
				{book.coverUrl ? (
					<img className="book-card-cover" src={book.coverUrl} alt="" />
				) : (
					<div className="book-card-cover book-card-cover-empty" />
				)}
				<button
					type="button"
					className={isFavorite ? 'book-card-favorite is-active' : 'book-card-favorite'}
					aria-label="Add to favorites"
					onClick={(event) => {
						event.stopPropagation();
						onFavorite(book.id);
					}}
				>
					<Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
				</button>
			</div>
			<h3>{book.title}</h3>
			<p>{book.author}</p>
			<div className="book-card-meta">
				{book.rating != null && (
					<>
						<Star size={14} fill="currentColor" />
						<span>{book.rating.toFixed(1)}</span>
						{book.ratingsCount != null && <span className="book-card-count">({book.ratingsCount})</span>}
					</>
				)}
				{book.genre && (
					<span className={`book-card-genre book-card-genre-${book.genre.toLowerCase()}`}>{book.genre}</span>
				)}
			</div>
		</article>
	);
}

export default BookCard;
