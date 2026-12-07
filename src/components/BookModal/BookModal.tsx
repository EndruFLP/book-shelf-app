import { X } from 'lucide-react';
import type { Book } from '../../types/book';
import './BookModal.css';
import { useEffect, useState } from 'react';
import { getBookDescription } from '../../services/bookApi';
import Spinner from '../Spinner/Spinner';

type BookModalProps = {
	book: Book;
	onClose: () => void;
};

function BookModal({ book, onClose }: BookModalProps) {
	const [description, setDescription] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		getBookDescription(book.id)
			.then((text) => {
				setDescription(text);
			})
			.finally(() => setIsLoading(false));
	}, [book.id]);

	return (
		<div className="book-modal-drop" onClick={onClose}>
			<div className="book-modal" onClick={(event) => event.stopPropagation()}>
				<button className="book-modal-close" type="button" onClick={onClose} aria-label="Close">
					<X size={20} />
				</button>
				<h2>{book.title}</h2>
				{isLoading ? <Spinner /> : <p>{description ?? 'No description for this book.'}</p>}
			</div>
		</div>
	);
}

export default BookModal;
