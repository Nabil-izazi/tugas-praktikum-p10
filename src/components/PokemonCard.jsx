import { capitalize, formatDexId, getTypeStyle } from '../utils/pokemonTypes';

export default function PokemonCard({ pokemon, onSelect }) {
  const primaryType = pokemon.types[0] || 'normal';
  const primaryStyle = getTypeStyle(primaryType);

  return (
    <button
      type="button"
      className="pokemon-card"
      onClick={() => onSelect(pokemon)}
      aria-label={`Lihat detail ${capitalize(pokemon.name)}`}
    >
      <div className="card-top">
        <span className="card-dex-id mono-num">{formatDexId(pokemon.id)}</span>
      </div>

      <div
        className="card-artwork-wrap"
        style={{ backgroundColor: primaryStyle.tint }}
      >
        <img
          src={pokemon.image}
          alt={capitalize(pokemon.name)}
          className="card-artwork"
          width="92"
          height="92"
          loading="lazy"
        />
      </div>

      <h2 className="card-name">{capitalize(pokemon.name)}</h2>

      <div className="type-list">
        {pokemon.types.map((type) => {
          const style = getTypeStyle(type);
          return (
            <span
              key={type}
              className="type-badge"
              style={{ backgroundColor: style.bg, color: style.text }}
            >
              {capitalize(type)}
            </span>
          );
        })}
      </div>
    </button>
  );
}
