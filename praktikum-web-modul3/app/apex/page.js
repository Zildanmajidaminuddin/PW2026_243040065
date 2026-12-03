
import Link from "next/link";
import { daftarMobil } from "@/data/cars";

export default function ApexHomePage() {
  const mobilUnggulan = daftarMobil.slice(0, 3);

  return (
    <main className="min-h-screen bg-neutral-950 text-white">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[520px] items-center justify-center overflow-hidden bg-cover bg-center px-6 py-24 text-center"
        style={{
          backgroundImage: "url('/images/koenigsegg-hero.png')",
          backgroundPosition: "center 55%",
        }}
      >
        {/* Lapisan gelap agar tulisan terbaca */}
        <div className="absolute inset-0 bg-black/55"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/35 to-neutral-950"></div>

        {/* Konten Hero */}
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.4em] text-orange-500">
            Premium Automotive Showroom
          </p>

          <h1 className="text-5xl font-extrabold md:text-7xl">
            APEX <span className="text-orange-500">MOTOR</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-gray-300">
            Temukan koleksi mobil sport dan supercar eksklusif
            dengan performa serta desain terbaik.
          </p>

          <Link
            href="/apex/cars"
            className="mt-10 inline-block rounded-md bg-orange-600 px-8 py-4 font-semibold text-white transition hover:bg-orange-700"
          >
            Jelajahi Koleksi
          </Link>
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="mb-8 text-3xl font-bold">
          Featured <span className="text-orange-500">Collection</span>
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {mobilUnggulan.map((mobil) => (
            <div
              key={mobil.id}
              className="overflow-hidden rounded-xl border border-white/10 bg-white/5"
            >
              <img
                src={mobil.gambar}
                alt={mobil.nama}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <p className="text-sm text-orange-500">
                  {mobil.kategori}
                </p>

                <h3 className="mt-2 text-xl font-bold">
                  {mobil.nama}
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  {mobil.tahun} · {mobil.tenaga}
                </p>

                <div className="mt-5 flex items-center gap-4">
                  <Link
                    href="/apex/contact"
                    className="rounded-md bg-orange-600 px-4 py-2 text-sm font-semibold text-black hover:bg-orange-500"
                  >
                    Hubungi Kami
                  </Link>

                  <Link
                    href={`/apex/cars/${mobil.id}`}
                    className="text-sm font-semibold text-white hover:text-orange-500"
                  >
                    Lihat Detail →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/apex/cars"
            className="inline-block rounded-md border border-orange-500 px-7 py-3 font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-black"
          >
            Lihat Semua Koleksi
          </Link>
        </div>
      </section>

    </main>
  );
}
