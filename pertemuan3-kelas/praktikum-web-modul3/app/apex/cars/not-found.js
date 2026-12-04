
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 px-6 text-center text-white">
      <p className="text-sm font-bold tracking-[0.4em] text-orange-500">
        APEX MOTOR
      </p>

      <h1 className="mt-6 text-8xl font-bold">404</h1>

      <h2 className="mt-4 text-2xl font-semibold">
        Mobil Tidak Ditemukan
      </h2>

      <p className="mt-3 max-w-md text-gray-400">
        Maaf, mobil yang Anda cari tidak tersedia dalam koleksi kami.
      </p>

      <Link
        href="/apex/cars"
        className="mt-8 rounded-md bg-orange-600 px-8 py-3 font-semibold transition hover:bg-orange-700"
      >
        Kembali ke Koleksi
      </Link>
    </div>
  );
}
