import Link from "next/link";
import { notFound } from "next/navigation";

async function getMovie(id) {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token)
    throw new Error(
      "Token TMDB belum diatur. Isi file .env.local terlebih dahulu.",
    );
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?language=id-ID`,
    {
      headers: { Authorization: `Bearer ${token}`, accept: "application/json" },
      cache: "no-store",
    },
  );
  if (res.status === 404) return null;
  if (!res.ok)
    throw new Error(
      `Gagal mengambil detail film dari TMDB (HTTP ${res.status}).`,
    );
  return res.json();
}

// Dynamic Server Component: mengambil satu film berdasarkan parameter URL.
export default async function CatalogDetailPage({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const movie = await getMovie(id);
  if (!movie || movie.success === false) notFound();
  return (
    <main className="container page-shell">
      <Link href="/catalog" className="back-link">
        ← Kembali ke katalog
      </Link>
      <section className="detail-layout">
        <div className="detail-poster">
          {movie.poster_path ? (
            <img
              src={`https://image.tmdb.org/t/p/w780${movie.poster_path}`}
              alt={`Poster ${movie.title}`}
            />
          ) : (
            <div className="poster-placeholder">NO POSTER</div>
          )}
        </div>
        <div className="detail-copy">
          <span className="eyebrow">DETAIL FILM · TMDB</span>
          <h1>{movie.title}</h1>
          <div className="detail-tags">
            <span>★ {Number(movie.vote_average || 0).toFixed(1)} / 10</span>
            <span>
              {movie.release_date?.slice(0, 4) || "Tahun tidak tersedia"}
            </span>
            <span>{movie.status || "Status tidak tersedia"}</span>
          </div>
          <p className="detail-summary">
            {movie.overview || "Sinopsis belum tersedia."}
          </p>
          <div className="detail-facts">
            <div>
              <small>GENRE</small>
              <strong>
                {movie.genres?.map((genre) => genre.name).join(", ") ||
                  "Tidak tersedia"}
              </strong>
            </div>
            <div>
              <small>BAHASA ASLI</small>
              <strong>
                {movie.original_language?.toUpperCase() || "Tidak tersedia"}
              </strong>
            </div>
            <div>
              <small>DURASI</small>
              <strong>
                {movie.runtime ? `${movie.runtime} menit` : "Tidak tersedia"}
              </strong>
            </div>
          </div>
          <a
            className="btn btn-primary"
            href={`https://www.themoviedb.org/movie/${movie.id}`}
            target="_blank"
            rel="noreferrer"
          >
            Lihat di TMDB ↗
          </a>
        </div>
      </section>
    </main>
  );
}
