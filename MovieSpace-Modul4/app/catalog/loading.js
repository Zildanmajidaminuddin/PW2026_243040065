export default function LoadingCatalog() {
  return (
    <main className="container page-shell">
      <div className="section-heading">
        <div>
          <span className="eyebrow">PUBLIC API · TMDB</span>
          <h1>Memuat katalog film...</h1>
          <p>Sedang mengambil daftar film dari API publik.</p>
        </div>
      </div>
      <div className="movie-grid">
        {Array.from({ length: 12 }, (_, i) => (
          <div className="skeleton-card" key={i}>
            <div className="skeleton-poster" />
            <div className="skeleton-line" />
            <div className="skeleton-line short" />
          </div>
        ))}
      </div>
    </main>
  );
}
