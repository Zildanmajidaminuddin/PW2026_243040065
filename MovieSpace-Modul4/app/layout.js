import "./globals.css";
import Link from "next/link";
export const metadata = {
  title: "MovieSpace | Katalog Film",
  description: "Katalog film dan watchlist pribadi menggunakan Next.js 16.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <header className="site-header">
          <nav className="nav container">
            <Link href="/" className="brand">
              <span className="brand-mark">M</span> MOVIESPACE
            </Link>
            <div className="nav-links">
              <Link href="/">Beranda</Link>
              <Link href="/catalog">Katalog</Link>
              <Link href="/watchlist">Watchlist</Link>
            </div>
          </nav>
        </header>
        {children}
        <footer className="footer">
          MovieSpace · Data dan gambar film dari{" "}
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noreferrer"
          >
            TMDB
          </a>
          . This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </footer>
      </body>
    </html>
  );
}
