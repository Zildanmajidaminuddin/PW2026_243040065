"use client";
import { useState } from "react";
import Link from "next/link";
export default function FilterCars({ daftarMobil }) {
  const [kategoriAktif, setKategoriAktif] = useState("ALL CARS");

  const mobilTerfilter = daftarMobil.filter((mobil) => {
    if (kategoriAktif === "ALL CARS") return true;
    return mobil.kategori.toUpperCase() === kategoriAktif;
  });

  const kategori = ["ALL CARS", "SUPERCAR", "HYPERCAR"];

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-3">
        {kategori.map((item) => (
          <button
            key={item}
            onClick={() => setKategoriAktif(item)}
            className={`rounded-full border px-6 py-2 text-sm font-semibold transition ${
              kategoriAktif === item
                ? "border-orange-500 bg-orange-600 text-white"
                : "border-white/20 text-gray-400 hover:border-orange-500 hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {mobilTerfilter.map((mobil) => (
          <div
            key={mobil.id}
            className="overflow-hidden rounded-xl border border-white/10 bg-neutral-900"
          >
            <img
              src={mobil.gambar}
              alt={mobil.nama}
              className="h-56 w-full object-cover"
            />

            <div className="p-6">
              <p className="text-xs uppercase tracking-widest text-orange-500">
                {mobil.kategori}
              </p>

              <h3 className="mt-2 text-xl font-bold text-white">
                {mobil.nama}
              </h3>

              <p className="mt-3 text-sm text-gray-400">
                {mobil.tahun} · {mobil.tenaga}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  href="/apex/contact"
                  className="inline-block rounded-md bg-orange-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-orange-400"
                >
                  Hubungi Kami
                </Link>

                <Link
                  href={`/apex/cars/${mobil.id}`}
                  className="inline-block text-sm font-semibold text-white transition hover:text-orange-500"
                >
                  Lihat Detail →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {mobilTerfilter.length === 0 && (
        <p className="py-12 text-center text-gray-400">
          Belum ada mobil dalam kategori ini.
        </p>
      )}
    </div>
  );
}
