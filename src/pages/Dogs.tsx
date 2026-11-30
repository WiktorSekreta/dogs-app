import { useState } from 'react';
import { Link, useSearchParams, useOutletContext } from 'react-router-dom';
import dogsData from '../data/dogs.json';
import type { Dog } from '../types/Dog';
import DogCard from '../components/DogCard';
import type { DogsContextType } from '../layouts/dogsLayout';

const dogs: Dog[] = dogsData;

const SortOrderType = {
	DEFAULT: '',
	NAME: 'name',
	PRICE_ASC: 'price-asc',
	PRICE_DESC: 'price-desc',
} as const;

type SortOrderType = (typeof SortOrderType)[keyof typeof SortOrderType];

const SizeType = {
	ALL: 'all',
	SMALL: 'small',
	MEDIUM: 'medium',
	LARGE: 'large',
} as const;

type SizeType = (typeof SizeType)[keyof typeof SizeType];
function searchDogs(list: Dog[], query: string): Dog[] {
	const normalizedQuery = query.trim().toLowerCase();
	return list.filter(dog => dog.name.toLowerCase().includes(normalizedQuery));
}

function filterDogsBySize(list: Dog[], size: SizeType): Dog[] {
	switch (size) {
		case SizeType.SMALL:
			return list.filter(dog => dog.weight <= 5);
		case SizeType.MEDIUM:
			return list.filter(dog => dog.weight > 5 && dog.weight <= 10);
		case SizeType.LARGE:
			return list.filter(dog => dog.weight > 10);
		default:
			return list;
	}
}

function sortDogs(list: Dog[], sortOrder: SortOrderType): Dog[] {
	const sortedDogs = [...list];
	switch (sortOrder) {
		case SortOrderType.NAME:
			return sortedDogs.sort((a, b) => a.name.localeCompare(b.name));
		case SortOrderType.PRICE_ASC:
			return sortedDogs.sort((a, b) => a.price - b.price);
		case SortOrderType.PRICE_DESC:
			return sortedDogs.sort((a, b) => b.price - a.price);
		default:
			return sortedDogs;
	}
}

function Dogs() {
	const [query, setQuery] = useState('');
	const [searchParams, setSearchParams] = useSearchParams();
	const size = (searchParams.get('size') || 'all') as SizeType;
	const sortOrder = (searchParams.get('sort') || '') as SortOrderType;
	const searchedDogs = searchDogs(dogs, query);
	const filteredDogs = filterDogsBySize(searchedDogs, size);
	const sortedDogs = sortDogs(filteredDogs, sortOrder);
	const { favouriteDogs, toggleFavouriteDog } = useOutletContext<DogsContextType>();

	function updateSortOrder(value: SortOrderType) {
		const newParams = new URLSearchParams(searchParams);
		if (value) {
			newParams.set('sort', value);
		} else {
			newParams.delete('sort');
		}
		setSearchParams(newParams);
	}

	function updateSize(value: SizeType) {
		const newParams = new URLSearchParams(searchParams);
		if (value === 'all') {
			newParams.delete('size');
		} else {
			newParams.set('size', value);
		}
		setSearchParams(newParams);
	}

	return (
		<div>
			<h1>Lista psów</h1>
			<p>Ulubione psy: {favouriteDogs.length}</p>
			<input type='text' placeholder='Szukaj rasy...' value={query} onChange={event => setQuery(event.target.value)} />
			<select value={sortOrder} onChange={event => updateSortOrder(event.target.value as SortOrderType)}>
				<option value=''>Domyślnie</option>
				<option value='name'>Nazwa A-Z</option>
				<option value='price-asc'>Cena rosnąco</option>
				<option value='price-desc'>Cena malejąco</option>
			</select>

			<select value={size} onChange={event => updateSize(event.target.value as SizeType)}>
				<option value='all'>Wszystkie psy</option>
				<option value='small'>Małe (do 5 kg)</option>
				<option value='medium'>Średnie (5-10 kg)</option>
				<option value='large'>Duże (powyżej 10 kg)</option>
			</select>
			{sortedDogs.length === 0 ? (
				<p>Nie znaleziono żadnej rasy.</p>
			) : (
				sortedDogs.map(dog => (
					<div key={dog.id}>
						<DogCard dog={dog} />
						<Link to={`/dogs/${dog.id}`}>Zobacz szczegóły</Link>

						<button onClick={() => toggleFavouriteDog(dog.id)}>
							{favouriteDogs.includes(dog.id) ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
						</button>
					</div>
				))
			)}
		</div>
	);
}

export default Dogs;
