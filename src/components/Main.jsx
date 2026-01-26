import { useState, useEffect } from "react"
import PokemonCard from "./PokemonCard";

export default function Main() {

    const maxID = 1025;
    const [pokemons, setPokemons] = useState(new Set());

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

    return (
        <main>
            <div className="main">
                {[...pokemons].map((pokemon, index) =>
                    <PokemonCard pokemon={pokemon} key={index} />
                )}
            </div>
        </main>
    )
}