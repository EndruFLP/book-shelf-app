import { X } from 'lucide-react';
import type { Book, ReadingStatus } from '../../types/book';
import './BookModal.css';
import { useEffect, useState } from 'react';
import { getBookDescription } from '../../services/bookApi';
import Spinner from '../Spinner/Spinner';

type BookModalProps = {
	book: Book;
	onClose: () => void;
	status: ReadingStatus | null;
	onStatus: (status: ReadingStatus) => void;
};

function BookModal({ book, onClose, status, onStatus }: BookModalProps) {
	const [description, setDescription] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		getBookDescription(book.id)
			.then((desc) => {
				setDescription(desc);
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
				<div className="book-modal-status">
					<button
						type="button"
						className={
							status === 'to-read' ? 'book-modal-status-button is-active' : 'book-modal-status-button'
						}
						onClick={() => onStatus('to-read')}
					>
						To read
					</button>
					<button
						type="button"
						className={
							status === 'reading' ? 'book-modal-status-button is-active' : 'book-modal-status-button'
						}
						onClick={() => onStatus('reading')}
					>
						Reading
					</button>
					<button
						type="button"
						className={
							status === 'read' ? 'book-modal-status-button is-active' : 'book-modal-status-button'
						}
						onClick={() => onStatus('read')}
					>
						Read
					</button>
				</div>
				{isLoading ? <Spinner /> : <p>{description ?? 'No description for this book.'}</p>}
			</div>
		</div>
	);
}

export default BookModal;
