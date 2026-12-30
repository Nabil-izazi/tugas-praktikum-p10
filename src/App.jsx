import { useCallback, useEffect, useMemo, useState } from 'react';
import PokemonCard from './components/PokemonCard';
import PokemonDetailModal from './components/PokemonDetailModal';
import SearchFilterBar from './components/SearchFilterBar';
import { EmptyState, ErrorState, LoadingState } from './components/StatusState';
import { formatDexId } from './utils/pokemonTypes';

const POKEAPI_LIST_URL = 'https://pokeapi.co/api/v2/pokemon?limit=36';

export default function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [fetchTrigger, setFetchTrigger] = useState(0);

  const handleRetry = useCallback(() => {
    setFetchTrigger((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPokemonData() {
      setIsLoading(true);
      setError(null);

      try {
        const listRes = await fetch(POKEAPI_LIST_URL, {
          signal: controller.signal,
        });
        if (!listRes.ok) {
          throw new Error(`HTTP ${listRes.status}: gagal mengambil daftar Pokémon.`);
        }

        const listData = await listRes.json();
        const details = await Promise.all(
          listData.results.map(async (item) => {
            const detailRes = await fetch(item.url, {
              signal: controller.signal,
            });
            if (!detailRes.ok) {
              throw new Error(`HTTP ${detailRes.status}: gagal mengambil detail ${item.name}.`);
            }
            const d = await detailRes.json();
            return {
              id: d.id,
              name: d.name,
              image:
                d.sprites?.other?.['official-artwork']?.front_default ||
                d.sprites?.front_default ||
                '',
              types: d.types.map((t) => t.type.name),
              height: d.height,
              weight: d.weight,
              stats: d.stats.map((s) => ({
                name: s.stat.name,
                value: s.base_stat,
              })),
            };
          }),
        );

        setPokemonList(details);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Terjadi kesalahan saat menghubungi PokéAPI.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchPokemonData();
    return () => controller.abort();
  }, [fetchTrigger]);

  const availableTypes = useMemo(() => {
    const typeSet = new Set();
    pokemonList.forEach((p) => p.types.forEach((t) => typeSet.add(t)));
    return Array.from(typeSet);
  }, [pokemonList]);

  const filteredPokemon = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pokemonList.filter((p) => {
      const matchesType =
        selectedType === 'all' || p.types.includes(selectedType);
      if (!matchesType) return false;
      if (!q) return true;
      const dex = formatDexId(p.id).toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        String(p.id).includes(q) ||
        dex.includes(q)
      );
    });
  }, [pokemonList, searchQuery, selectedType]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedType('all');
  };

  return (
    <div className="app-shell">
      <header className="top-navbar">
        <div className="navbar-inner">
          <div className="brand">
            <h1 className="brand-title">Modern Pokédex</h1>
            <p className="brand-sub">Collector&apos;s Index • PokéAPI v2</p>
          </div>
          <div className="navbar-actions">
            {isLoading && (
              <span className="nav-status-badge is-loading">Memuat...</span>
            )}
            {!isLoading && error && (
              <span className="nav-status-badge is-error">Error</span>
            )}
            <span className="count-pill mono-num">
              {isLoading || error ? '— Pokémon' : `${filteredPokemon.length} Pokémon`}
            </span>
          </div>
        </div>
      </header>

      <main className="main-container">
        {!isLoading && !error && (
          <SearchFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            availableTypes={availableTypes}
          />
        )}

        {isLoading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={handleRetry} />
        ) : filteredPokemon.length === 0 ? (
          <EmptyState
            query={searchQuery}
            onReset={handleResetFilters}
            onQuickSearch={(name) => {
              setSelectedType('all');
              setSearchQuery(name);
            }}
          />
        ) : (
          <section className="pokemon-grid" aria-label="Daftar Pokémon">
            {filteredPokemon.map((pokemon) => (
              <PokemonCard
                key={pokemon.id}
                pokemon={pokemon}
                onSelect={setSelectedPokemon}
              />
            ))}
          </section>
        )}
      </main>

      <footer className="app-footer">
        <div className="footer-inner">
          <span>PokéAPI v2 • Tugas Praktikum 10</span>
          <button
            type="button"
            className="test-error-btn"
            onClick={() =>
              setError('Simulasi request gagal untuk menguji tombol Retry.')
            }
          >
            Simulasikan Error
          </button>
        </div>
      </footer>

      <PokemonDetailModal
        pokemon={selectedPokemon}
        onClose={() => setSelectedPokemon(null)}
      />
    </div>
  );
}
