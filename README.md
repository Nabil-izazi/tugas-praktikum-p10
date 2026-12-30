# Modern Pokédex — Tugas Praktikum 13 (Tekweb P10)

Aplikasi React yang mengambil dan menampilkan data Pokémon secara langsung dari **PokéAPI v2** (`https://pokeapi.co/api/v2/pokemon?limit=36`) dengan pendekatan *Technical Editorial / Collector's Index*.

## Fitur Utama
- **Data Fetching (`useEffect` & `useState`)** dengan `AbortController` untuk mencegah race condition.
- **Loading Spinner** saat request ke PokéAPI sedang berlangsung.
- **Error Handling + Tombol Retry** (`Coba Lagi`) jika request gagal, termasuk tombol `Test Error` di header untuk simulasi.
- **Search & Filter Instan** berdasarkan nama, nomor `#001`, dan tipe Pokémon.
- **Detail Modal / Bottom Sheet** menampilkan official artwork, tipe, tinggi/berat, dan base stats bar.
- **Komponen Terpisah:** `SearchFilterBar`, `PokemonCard`, `PokemonDetailModal`, dan `StatusState`.

## Cara Menjalankan
```bash
npm install
npm run dev
```

## Screenshot Hasil

![Modern Pokédex Desktop](./docs/screenshot-desktop.png)
