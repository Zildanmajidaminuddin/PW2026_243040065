import Link from "next/link";

async function getMovies() {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token)
    throw new Error(
      "Token TMDB belum diatur. Buat file .env.local dan isi TMDB_READ_ACCESS_TOKEN.",
    );
  const res = await fetch(
    "https://api.themoviedb.org/3/movie/popular?language=id-ID&page=1",
    {
      headers: { Authorization: `Bearer ${token}`, accept: "application/json" },
      cache: "no-store",
    },
  );
  if (!res.ok)
    throw new Error(
      `Gagal mengambil katalog dari TMDB (HTTP ${res.status}). Periksa token dan koneksi internet.`,
    );
  const result = await res.json();
  return result.results || [];
}

// Server Component: data publik diambil di server menggunakan async/await.
export default async function CatalogPage() {
  const movies = await getMovies();
  return (
    <main className="container page-shell">
      <div className="section-heading">
        <div>
          <span className="eyebrow">PUBLIC API · TMDB</span>
          <h1>Jelajahi film</h1>
          <p>
            Daftar film populer diambil langsung dari API publik TMDB melalui
            Server Component.
          </p>
        </div>
        <span className="result-count">{movies.length} FILM</span>
      </div>
      <div className="movie-grid">
        {movies.map((movie) => (
          <Link
            href={`/catalog/${movie.id}`}
            className="movie-card"
            key={movie.id}
          >
            <div className="movie-poster">
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={`Poster ${movie.title}`}
                />
              ) : (
                <div className="poster-placeholder">
                  NO
                  <br />
                  POSTER
                </div>
              )}
              <span className="rating">
                ★ {Number(movie.vote_average || 0).toFixed(1)}
              </span>
            </div>
            <div className="movie-info">
              <h2>{movie.title}</h2>
              <p>
                {movie.release_date?.slice(0, 4) || "Tahun tidak tersedia"} ·
                Film populer
              </p>
            </div>
          </Link>
        ))}
      </div>
      <p className="api-credit">
        Data dan gambar film disediakan oleh{" "}
        <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer">
          TMDB
        </a>
        .
      </p>
    </main>
  );
}
