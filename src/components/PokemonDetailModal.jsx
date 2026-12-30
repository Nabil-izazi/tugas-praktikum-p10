import { useEffect, useRef } from 'react';
import {
  STAT_META,
  capitalize,
  formatDexId,
  getTypeStyle,
} from '../utils/pokemonTypes';

export default function PokemonDetailModal({ pokemon, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!pokemon) return undefined;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus();
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [pokemon, onClose]);

  if (!pokemon) return null;

  const primaryStyle = getTypeStyle(pokemon.types[0] || 'normal');

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-pokemon-name"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-sheet-handle" aria-hidden="true" />

        <div className="modal-header">
          <span className="modal-dex-id mono-num">{formatDexId(pokemon.id)}</span>
          <button
            type="button"
            className="modal-close-btn"
            ref={closeRef}
            onClick={onClose}
            aria-label="Tutup detail Pokémon"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div
            className="modal-artwork-box"
            style={{ backgroundColor: primaryStyle.tint }}
          >
            <img
              src={pokemon.image}
              alt={capitalize(pokemon.name)}
              className="modal-artwork"
              width="152"
              height="152"
            />
          </div>

          <div>
            <h2 id="modal-pokemon-name" className="modal-name">
              {capitalize(pokemon.name)}
            </h2>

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

            <div className="modal-meta">
              <div className="meta-cell">
                <span className="meta-label">Height</span>
                <span className="meta-value mono-num">{(pokemon.height / 10).toFixed(1)} m</span>
              </div>
              <div className="meta-cell">
                <span className="meta-label">Weight</span>
                <span className="meta-value mono-num">{(pokemon.weight / 10).toFixed(1)} kg</span>
              </div>
            </div>

            <h3 className="stats-heading">Base Stats</h3>
            <div className="stats-list">
              {pokemon.stats.map((item) => {
                const meta = STAT_META[item.name] || {
                  label: item.name.toUpperCase(),
                  color: '#475569',
                };
                const pct = Math.min(100, Math.round((item.value / 150) * 100));
                return (
                  <div key={item.name} className="stat-row">
                    <span className="stat-label mono-num">{meta.label}</span>
                    <span className="stat-value mono-num">
                      {String(item.value).padStart(3, '0')}
                    </span>
                    <div className="stat-track">
                      <div
                        className="stat-fill"
                        style={{ width: `${pct}%`, backgroundColor: meta.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
