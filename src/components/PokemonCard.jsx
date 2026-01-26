import "../styles/pokemonCard.css";

export default function PokemonCard({ pokemon, handleClick }) {

    const pokemonImage = pokemon ? pokemon.sprites.other["official-artwork"].front_default : null;
    const pokemonName = pokemon ? pokemon.name : null;
    
    return (
        <div className="pokemon-card" onClick={() => handleClick(pokemon)}>
            <img src={pokemonImage} alt={pokemonName + " card"} className="pokemon-img"/>
            <div>
                <p className="pokemon-name">{pokemonName}</p>
            </div>
        </div>
    )
}