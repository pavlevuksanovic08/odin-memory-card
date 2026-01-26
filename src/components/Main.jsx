import { useState, useEffect } from "react"
import PokemonCard from "./PokemonCard";

export default function Main({ handlers }) {
    const { setScore, setHighScore } = handlers;

    const maxID = 1025;
    const [pokemons, setPokemons] = useState(new Set());
    const [pickedPokemons, setPickedPokemons] = useState(new Set());

    useEffect(() => {
        async function fetchPokemons() {

            let newPokemons = new Set();
            while (newPokemons.size < 12) {

                const randomId = Math.floor(Math.random() * maxID) + 1;
                const newPokemon = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
                    .then(response => response.json())
                    .then(data => data);
                newPokemons.add(newPokemon);
            }
            setPokemons(newPokemons);
        }

        fetchPokemons();

    }, [])

    function shufflePokemons() {
        let shuffledPokemons = new Set([...pokemons].sort(() => Math.random() - 0.5));
        setPokemons(shuffledPokemons);
    }

    function handleClick(pokemon) {
        if (pickedPokemons.has(pokemon)) {
            // Pokemon already picked, reset score
            setScore(0);
            setPickedPokemons(new Set());
        } else {
            // New pokemon picked, increase score
            const newPickedPokemons = new Set(pickedPokemons);
            newPickedPokemons.add(pokemon);
            setPickedPokemons(newPickedPokemons);
            setScore(prevScore => {
                const newScore = prevScore + 1;
                setHighScore(prevHighScore => Math.max(prevHighScore, newScore));
                return newScore;
            });
        }
        shufflePokemons();
    }

    return (
        <main>
            <div className="main">
                {[...pokemons].map((pokemon, index) =>
                    <PokemonCard pokemon={pokemon} key={index} handleClick={handleClick} />
                )}
            </div>
        </main>
    )
}