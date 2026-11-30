import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Dogs from './pages/Dogs';
import DogDetails from './pages/DogDetails';
import DogsLayout from './layouts/dogsLayout';

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path='/' element={<Home />} />
				<Route path='/dogs' element={<DogsLayout />}>
					<Route index element={<Dogs />} />
					<Route path=':id' element={<DogDetails />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
