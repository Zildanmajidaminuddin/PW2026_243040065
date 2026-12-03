import { daftarMobil } from "@/data/cars";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

async function DetailCarContent({ params }) {
  const { id } = await params;

  const mobil = daftarMobil.find((item) => item.id === id);

  if (!mobil) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-neutral-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/apex/cars"
          className="mb-10 inline-block text-sm text-orange-500 hover:text-orange-400"
        >
          ← Kembali ke Koleksi
        </Link>

        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <img
              src={mobil.gambar}
              alt={mobil.nama}
              className="h-[350px] w-full rounded-xl object-cover md:h-[500px]"
            />
          </div>

          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-orange-500">
              {mobil.kategori}
            </p>

            <h1 className="mb-4 text-4xl font-bold md:text-5xl">
              {mobil.nama}
            </h1>

            <p className="mb-8 leading-relaxed text-gray-400">
              {mobil.deskripsi}
            </p>

            <div className="grid grid-cols-2 gap-5 border-y border-white/10 py-8">
              <div>
                <p className="text-sm text-gray-500">Tahun</p>
                <p className="mt-1 font-semibold">{mobil.tahun}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Tenaga</p>
                <p className="mt-1 font-semibold">{mobil.tenaga}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Mesin</p>
                <p className="mt-1 font-semibold">{mobil.mesin}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Transmisi</p>
                <p className="mt-1 font-semibold">{mobil.transmisi}</p>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-sm text-gray-500">Harga</p>
              <p className="mt-2 text-2xl font-bold text-orange-500">
                {mobil.harga}
              </p>
            </div>

            <Link
              href="/apex/contact"
              className="mt-8 inline-block rounded-md bg-orange-600 px-8 py-4 font-semibold text-white transition hover:bg-orange-700"
            >
              Hubungi Showroom
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DetailCarPage({ params }) {
  return (
    <Suspense fallback={<p className="p-10 text-white">Memuat detail mobil...</p>}>
      <DetailCarContent params={params} />
    </Suspense>
  );
}
