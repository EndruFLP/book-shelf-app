import './Sidebar.css';
import logo from '../../assets/logo.svg';

function Sidebar() {
	return (
		<aside className="sidebar">
			<img src={logo} alt="Book Shelf" className="sidebar-logo" />
		</aside>
	);
}

export default Sidebar;
