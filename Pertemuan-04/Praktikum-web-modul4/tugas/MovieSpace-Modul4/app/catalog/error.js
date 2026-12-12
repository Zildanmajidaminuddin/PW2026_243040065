  "use client";

  export default function CatalogError({ error, reset }) {
    return (
      <main className="container page-shell">
        <div className="error-panel">
          <span className="eyebrow">TERJADI KESALAHAN</span>
          <h1>Katalog film belum bisa dimuat.</h1>
          <p>{error.message || "Periksa koneksi internet, lalu coba kembali."}</p>
          <button className="btn btn-primary" onClick={() => reset()}>
            Coba Lagi
          </button>
        </div>
      </main>
    );
  }
