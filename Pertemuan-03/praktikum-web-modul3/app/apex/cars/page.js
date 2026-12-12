
import { daftarMobil } from '@/data/cars';
import FilterCars from '@/components/apex/FilterCars';

export default function CarsPage() {
  return (
    <div className="min-h-screen bg-neutral-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="mb-4 text-sm font-semibold tracking-[0.4em] text-orange-500">
            APEX MOTOR COLLECTION
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">
            OUR COLLECTION
          </h1>

          <p className="mt-5 max-w-2xl leading-relaxed text-gray-400">
            Discover our exclusive collection of premium supercars and
            hypercars, selected for exceptional performance and design.
          </p>
        </div>

        <FilterCars daftarMobil={daftarMobil} />
      </div>
    </div>
  );
}
