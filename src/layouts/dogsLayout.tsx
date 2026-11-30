import { useState } from 'react';
import { Outlet } from 'react-router-dom';

export type DogsContextType = {
	favouriteDogs: number[];
	toggleFavouriteDog: (id: number) => void;
};

function DogsLayout() {
	const [favouriteDogs, setFavouriteDogs] = useState<number[]>([]);

	function toggleFavouriteDog(id: number) {
		setFavouriteDogs(prev => (prev.includes(id) ? prev.filter(dogId => dogId !== id) : [...prev, id]));
	}

	return (
		<div>
			<Outlet context={{ favouriteDogs, toggleFavouriteDog }} />
		</div>
	);
}

export default DogsLayout;
