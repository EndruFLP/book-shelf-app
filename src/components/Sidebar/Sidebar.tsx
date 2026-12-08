import './Sidebar.css';
import logo from '../../assets/logo.svg';
import books from '../../assets/books.svg';
import { BookOpen, ChartColumn, Heart, House, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';

type SidebarProps = {
	onNavigate: () => void;
};

function Sidebar({ onNavigate }: SidebarProps) {
	return (
		<aside className="sidebar">
			<img src={logo} alt="Book Shelf" className="sidebar-logo" />
			<nav className="sidebar-nav">
				<NavLink
					to="/"
					end
					className={({ isActive }) => (isActive ? 'sidebar-item is-active' : 'sidebar-item')}
					onClick={onNavigate}
				>
					<House size={20} />
					Home
				</NavLink>
				<NavLink
					to="/favorites"
					className={({ isActive }) => (isActive ? 'sidebar-item is-active' : 'sidebar-item')}
					onClick={onNavigate}
				>
					<Heart size={20} />
					Favorites
				</NavLink>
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
