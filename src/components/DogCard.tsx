import type { Dog } from '../types/Dog';

type DogCardProps = {
	dog: Dog;
};

function DogCard({ dog }: DogCardProps) {
	return (
		<div>
			<h2>{dog.name}</h2>
			<p> {dog.weight} kg</p>
			<p> {dog.price} zł</p>
		</div>
	);
}

export default DogCard;