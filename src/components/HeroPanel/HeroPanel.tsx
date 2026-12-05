import { ArrowRight } from 'lucide-react';
import './HeroPanel.css';

function HeroPanel() {
	return (
		<section className="hero-panel">
			<h1>
				Discover Your
				<br /> Next <span>Great</span> Read
			</h1>
			<p>Explore thousands of books, save your favorites and build your personal library.</p>
			<button type="button" className="hero-panel-button">
				Start Exploring
				<ArrowRight size={16} />
			</button>
		</section>
	);
}

export default HeroPanel;
