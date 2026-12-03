import './Sidebar.css';
import logo from '../../assets/logo.svg';
import books from '../../assets/books.svg';
import { BookOpen, ChartColumn, Heart, House, Settings } from 'lucide-react';

function Sidebar() {
	return (
		<aside className="sidebar">
			<img src={logo} alt="Book Shelf" className="sidebar-logo" />
			<nav className="sidebar-nav">
				<button type="button" className="sidebar-item is-active">
					<House size={20} />
					Home
				</button>
				<button type="button" className="sidebar-item">
					<Heart size={20} />
					Favorites
				</button>
				<button type="button" className="sidebar-item">
					<BookOpen size={20} />
					My Library
				</button>
				<button type="button" className="sidebar-item">
					<ChartColumn size={20} />
					Reading List
				</button>
				<button type="button" className="sidebar-item">
					<Settings size={20} />
					Settings
				</button>
			</nav>
			<div className="sidebar-footer">
				<img src={books} alt="" className="sidebar-books" />
				<p className="sidebar-tagline">
					Good books.
					<br />
					Better vibes.
				</p>
			</div>
		</aside>
	);
}

export default Sidebar;
