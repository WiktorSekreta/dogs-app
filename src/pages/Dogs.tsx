import { useState } from 'react';
import { Link } from 'react-router-dom';
import dogsData from '../data/dogs.json';
import type { Dog } from '../types/Dog';
import DogCard from '../components/DogCard';

const dogs: Dog[] = dogsData;

function searchDogs(list: Dog[], query: string): Dog[] {
	const normalizedQuery = query.trim().toLowerCase();
	return list.filter(dog => dog.name.toLowerCase().includes(normalizedQuery));
}

function Dogs() {
	const [query, setQuery] = useState('');

	const visibleDogs = searchDogs(dogs, query);

	return (
		<div>
			<h1>Lista Psow</h1>

			<input type='text' placeholder='Szukaj rasy...' value={query} onChange={e => setQuery(e.target.value)} />

			{visibleDogs.length === 0 ? (
				<p>Nie znaleziono żadnej rasy pasującej do wyszukiwania.</p>
			) : (
				visibleDogs.map(dog => (
					<div key={dog.id}>
						<DogCard dog={dog} />
						<Link to={`/dogs/${dog.id}`}>Zobacz szczegóły</Link>
					</div>
				))
			)}
		</div>
	);
}

export default Dogs;
