
import { useParams, Link } from 'react-router-dom';
import dogsData from '../data/dogs.json';
import type { Dog } from '../types/Dog';

const dogs: Dog[] = dogsData;

function DogDetails() {
    const { id } = useParams();

    const dog = dogs.find((dog) => dog.id === Number(id));

    if (!dog) {
        return (
            <div>
                <h1>Nie znaleziono psa</h1>
                <Link to="/dogs">Wróć do listy psów</Link>
            </div>
        );
    }

    return (
        <div>
            <h1>{dog.name}</h1>

            <p>Waga: {dog.weight} kg</p>
            <p>Cena: {dog.price} zł</p>
            <p>Opis: {dog.description}</p>

            <Link to="/dogs">Wróć do listy psów</Link>
        </div>
    );
}

export default DogDetails;
