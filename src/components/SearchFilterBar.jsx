import { useState } from 'react';
import { capitalize } from '../utils/pokemonTypes';

const PRIMARY_TYPES = ['grass', 'fire', 'water', 'electric', 'poison', 'normal'];

export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  availableTypes,
}) {
  const [showAllTypes, setShowAllTypes] = useState(false);

  const primaryList = availableTypes.filter((t) => PRIMARY_TYPES.includes(t));
  const extraList = availableTypes.filter((t) => !PRIMARY_TYPES.includes(t));

  const visibleTypes = showAllTypes
    ? availableTypes
    : [
        ...primaryList,
        ...(selectedType !== 'all' && !PRIMARY_TYPES.includes(selectedType)
          ? [selectedType]
          : []),
      ];

  const hiddenCount = extraList.filter((t) => !visibleTypes.includes(t)).length;

  return (
    <section className="search-filter-bar" aria-label="Pencarian dan filter Pokémon">
      <div className="search-input-wrap">
        <span className="search-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </span>
        <input
          type="text"
          inputMode="search"
          className="search-input"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari nama Pokémon atau #nomor..."
          aria-label="Cari nama Pokémon atau nomor"
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => onSearchChange('')}
            aria-label="Hapus pencarian"
          >
            ✕
          </button>
        )}
      </div>

      <div className="filter-pills" role="tablist" aria-label="Filter tipe Pokémon">
        <button
          type="button"
          role="tab"
          aria-selected={selectedType === 'all'}
          className={`filter-pill ${selectedType === 'all' ? 'is-active' : ''}`}
          onClick={() => onTypeChange('all')}
        >
          All
        </button>

        {visibleTypes.map((type) => (
          <button
            key={type}
            type="button"
            role="tab"
            aria-selected={selectedType === type}
            className={`filter-pill ${selectedType === type ? 'is-active' : ''}`}
            onClick={() => onTypeChange(type)}
          >
            {capitalize(type)}
          </button>
        ))}

        {extraList.length > 0 && (
          <button
            type="button"
            className="filter-pill is-toggle"
            onClick={() => setShowAllTypes((prev) => !prev)}
            aria-expanded={showAllTypes}
          >
            {showAllTypes ? 'Ringkas' : `+${hiddenCount} Lainnya`}
          </button>
        )}
      </div>
    </section>
  );
}
