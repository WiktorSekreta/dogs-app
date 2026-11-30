import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Dogs from './pages/Dogs';
import DogDetails from './pages/DogDetails';

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path='/' element={<Home />} />
				<Route path='/dogs' element={<Dogs />} />
				<Route path='/dogs/:id' element={<DogDetails />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
