import dogsData from '../data/dogs.json';
import type { Dog } from '../types/Dog';
import DogCard from '../components/DogCard';

const dogs: Dog[] = dogsData;

function Dogs() {
	return (
		<div>
			<h1>Lista Psow</h1>
			{dogs.map(dog => (
				<DogCard key={dog.id} dog={dog} />
			))}
		</div>
	);
}

export default Dogs;
