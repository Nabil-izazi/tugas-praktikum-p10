export function LoadingState() {
  return (
    <div className="status-wrapper" role="status" aria-live="polite">
      <div className="status-card">
        <div className="spinner" aria-hidden="true" />
        <h2 className="status-title">Memuat data Pokémon dari PokéAPI...</h2>
        <p className="status-desc">
          Mengambil 36 entri Pokédex beserta tipe dan base stats.
        </p>
      </div>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="status-wrapper" role="alert">
      <div className="status-card is-error">
        <h2 className="status-title">Gagal memuat data PokéAPI</h2>
        <p className="status-desc">
          {message || 'Request gagal atau koneksi terputus. Tekan tombol di bawah untuk mengulang.'}
        </p>
        <button type="button" className="retry-btn" onClick={onRetry}>
          Coba Lagi (Retry)
        </button>
      </div>
    </div>
  );
}

const QUICK_SUGGESTIONS = ['Bulbasaur', 'Charmander', 'Pikachu'];

export function EmptyState({ query, onReset, onQuickSearch }) {
  return (
    <div className="status-wrapper">
      <div className="status-card">
        <h2 className="status-title">Pokémon tidak ditemukan</h2>
        <p className="status-desc">
          {query
            ? `Tidak ada hasil untuk "${query}". Coba kata kunci atau pilih saran di bawah:`
            : 'Tidak ada Pokémon yang cocok dengan filter yang dipilih.'}
        </p>
        {onQuickSearch && (
          <div className="empty-suggestions" aria-label="Saran pencarian cepat">
            {QUICK_SUGGESTIONS.map((name) => (
              <button
                key={name}
                type="button"
                className="suggestion-chip"
                onClick={() => onQuickSearch(name.toLowerCase())}
              >
                {name}
              </button>
            ))}
          </div>
        )}
        <button type="button" className="retry-btn" onClick={onReset}>
          Reset Pencarian
        </button>
      </div>
    </div>
  );
}
