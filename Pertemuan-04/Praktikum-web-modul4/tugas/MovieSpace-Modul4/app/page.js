import Link from "next/link";
export default function HomePage() {
  return (
    <main>
      <section className="hero container">
        <div className="hero-copy">
          <span className="eyebrow">YOUR PERSONAL SCREEN GUIDE</span>
          <h1>
            Temukan cerita.
            <br />
            <span>Simpan favoritmu.</span>
          </h1>
          <p>
            Jelajahi katalog film, lihat informasi lengkap, lalu susun daftar
            tontonan pribadi dalam satu tempat.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/catalog">
              Jelajahi Katalog <span>→</span>
            </Link>
            <Link className="btn btn-secondary" href="/watchlist">
              Buka Watchlist
            </Link>
          </div>
          <div className="hero-note">
            <span className="live-dot" /> Katalog terhubung dengan API publik
            TMDB
          </div>
        </div>
        <div className="hero-art" aria-label="Ilustrasi bioskop">
          <div className="poster poster-back">
            <span>
              THE
              <br />
              UNKNOWN
            </span>
            <small>A STORY BEYOND</small>
          </div>
          <div className="poster poster-front">
            <span>
              THE
              <br />
              LAST
              <br />
              FRAME
            </span>
            <small>EVERY STORY MATTERS</small>
          </div>
          <div className="art-orbit" />
        </div>
      </section>
      <section className="feature-strip container">
        <div>
          <strong>01</strong>
          <span>Jelajahi katalog</span>
          <p>Temukan film dan genre pilihan.</p>
        </div>
        <div>
          <strong>02</strong>
          <span>Lihat detail</span>
          <p>Baca sinopsis dan informasi film.</p>
        </div>
        <div>
          <strong>03</strong>
          <span>Kelola watchlist</span>
          <p>Tambah, ubah, dan hapus koleksi.</p>
        </div>
      </section>
    </main>
  );
}
