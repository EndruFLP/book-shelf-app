import { X } from 'lucide-react';
import type { Book } from '../../types/book';
import './BookModal.css';

type BookModalProps = {
	book: Book;
	onClose: () => void;
};

function BookModal({ book, onClose }: BookModalProps) {
	return (
		<div className="book-modal-drop" onClick={onClose}>
			<div className="book-modal" onClick={(event) => event.stopPropagation()}>
				<button className="book-modal-close" type="button" onClick={onClose} aria-label="Close">
					<X size={20} />
				</button>
				<h2>{book.title}</h2>
			</div>
		</div>
	);
}

export default BookModal;
