
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-neutral-950 px-6 pb-20 pt-36 text-white">
      <div className="mx-auto max-w-7xl">

        <p className="text-sm font-semibold uppercase tracking-[0.4em] text-orange-500">
          About APEX MOTOR
        </p>

        <h1 className="mt-5 text-4xl font-black md:text-6xl">
          MORE THAN JUST
          <span className="block text-orange-500">
            A CAR SHOWROOM.
          </span>
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:items-center">

          <div>
            <p className="leading-relaxed text-gray-300">
              APEX MOTOR merupakan showroom otomotif premium yang
              berfokus pada penjualan dan penyediaan kendaraan
              Supercar serta Hypercar dari berbagai merek ternama
              dunia.
            </p>

            <p className="mt-5 leading-relaxed text-gray-300">
              Kami menghadirkan koleksi kendaraan eksklusif dengan
              mengutamakan kualitas, performa, desain, dan pengalaman
              terbaik bagi para pecinta otomotif.
            </p>

            <p className="mt-5 leading-relaxed text-gray-300">
              Melalui APEX MOTOR, pelanggan dapat menemukan berbagai
              pilihan kendaraan premium sesuai dengan karakter dan
              kebutuhan mereka.
            </p>

            <Link
              href="/apex/cars"
              className="mt-8 inline-block rounded-md bg-orange-500 px-7 py-3 font-bold text-black transition hover:bg-orange-400"
            >
              EXPLORE OUR CARS
            </Link>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=90&w=1200"
              alt="Premium sports car collection"
              className="h-80 w-full object-cover md:h-96"
            />
          </div>

        </div>

        <div className="mt-20 grid gap-5 md:grid-cols-3">

          <div className="border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-bold text-orange-500">
              OUR VISION
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              Menjadi showroom pilihan bagi pecinta kendaraan
              premium dan eksklusif.
            </p>
          </div>

          <div className="border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-bold text-orange-500">
              OUR MISSION
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              Menyediakan koleksi kendaraan berkualitas dengan
              pelayanan profesional.
            </p>
          </div>

          <div className="border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-bold text-orange-500">
              OUR PASSION
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              Menghadirkan pengalaman otomotif premium bagi
              setiap pelanggan.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
