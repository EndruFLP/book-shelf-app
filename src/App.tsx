import './App.css';
import Sidebar from './components/Sidebar/Sidebar';

function App() {
	console.log('App');

	return (
		<div className="shell">
			<Sidebar />
			<main>
				<h1>Book Shelf</h1>
				<p>Discover your next great read.</p>
			</main>
		</div>
	);
}

export default App;

