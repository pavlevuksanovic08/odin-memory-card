import { useState, useEffect } from "react"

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
                console.log(`Generated id: ${randomId}`);
                newPokemons.add(newPokemon);
                console.log(newPokemons)
            }
            setPokemons(newPokemons);
            console.log(newPokemons);
        }

        fetchPokemons();

    }, [])

    return (
        <main>
            <div>
            </div>
        </main>
    )
}