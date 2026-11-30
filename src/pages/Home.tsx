import { Link } from 'react-router-dom';

function Home() {
	return (
		<div>
			<h1>Dogs App</h1>
			<p>Aplikacja do przegladania ras psow.</p>

			<Link to='/dogs'>Zobacz psy</Link>
		</div>
	);
}

export default Home;
