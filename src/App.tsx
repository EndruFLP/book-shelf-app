import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import SearchBar from './components/SearchBar/SearchBar';
import HeroPanel from './components/HeroPanel/HeroPanel';

function App() {
	return (
		<div className="shell">
			<Sidebar />
			<main className="content">
				<header className="topbar">
					<SearchBar />
				</header>
				<HeroPanel />
			</main>
		</div>
	);
}

export default App;

