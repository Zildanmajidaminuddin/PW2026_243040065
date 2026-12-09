import Link from "next/link";
export default function MovieNotFound() {
  return (
    <main className="container page-shell">
      <div className="error-panel">
        <span className="eyebrow">404 · NOT FOUND</span>
        <h1>Film tidak ditemukan.</h1>
        <p>ID film tidak tersedia pada API TMDB.</p>
        <Link className="btn btn-primary" href="/catalog">
          Kembali ke katalog
        </Link>
      </div>
    </main>
  );
}
