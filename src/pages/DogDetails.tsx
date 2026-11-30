import { useParams, Link, useOutletContext } from 'react-router-dom';
import dogsData from '../data/dogs.json';
import type { Dog } from '../types/Dog';
import type { DogsContextType } from '../layouts/dogsLayout';

const dogs: Dog[] = dogsData;

function DogDetails() {
	const { id } = useParams();
	const dog = dogs.find(dog => dog.id === Number(id));
	const { favouriteDogs, toggleFavouriteDog } = useOutletContext<DogsContextType>();

	if (!dog) {
		return (
			<div>
				<h1>Nie znaleziono psa</h1>
				<Link to='/dogs'>Wróć do listy psów</Link>
			</div>
		);
	}

	return (
		<div>
			<h1>{dog.name}</h1>

			<p>Waga: {dog.weight} kg</p>
			<p>Cena: {dog.price} zł</p>
			<p>Opis: {dog.description}</p>

			<button onClick={() => toggleFavouriteDog(dog.id)}>
				{favouriteDogs.includes(dog.id) ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
			</button>

			<Link to='/dogs'>Wróć do listy psów</Link>
		</div>
	);
}

export default DogDetails;
