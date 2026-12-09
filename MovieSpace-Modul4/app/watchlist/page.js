import WatchlistClient from "@/app/components/WatchlistClient";
export default function WatchlistPage() {
  return (
    <main className="container page-shell">
      <div className="section-heading">
        <div>
          <span className="eyebrow">PERSONAL COLLECTION</span>
          <h1>Watchlist saya</h1>
          <p>
            Kelola daftar film yang ingin ditonton melalui Route Handler API
            milik aplikasi.
          </p>
        </div>
      </div>
      <WatchlistClient />
    </main>
  );
}
