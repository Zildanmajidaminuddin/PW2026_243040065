
import Link from 'next/link';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-neutral-950 px-6 pb-20 pt-36 text-white">
      <div className="mx-auto max-w-7xl">

        <p className="text-sm font-semibold uppercase tracking-[0.4em] text-orange-500">
          Get In Touch
        </p>

        <h1 className="mt-5 text-4xl font-black md:text-6xl">
          CONTACT
          <span className="block text-orange-500">
            APEX MOTOR.
          </span>
        </h1>

        <p className="mt-5 max-w-xl leading-relaxed text-gray-400">
          Interested in our exclusive car collection?
          Contact our team to get more information about
          our Supercar and Hypercar collection.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">

          <div className="space-y-6">

            <div className="border border-white/10 bg-white/5 p-6">
              <h2 className="text-lg font-bold text-orange-500">
                SHOWROOM ADDRESS
              </h2>
              <p className="mt-3 text-gray-300">
                Bandung, Jawa Barat, Indonesia
              </p>
            </div>

            <div className="border border-white/10 bg-white/5 p-6">
              <h2 className="text-lg font-bold text-orange-500">
                CONTACT INFORMATION
              </h2>
              <p className="mt-3 text-gray-300">
                Phone: +62 812 3456 7890
              </p>
              <p className="mt-2 text-gray-300">
                Email: info@apexmotor.example
              </p>
            </div>

            <div className="border border-white/10 bg-white/5 p-6">
              <h2 className="text-lg font-bold text-orange-500">
                OPERATING HOURS
              </h2>
              <p className="mt-3 text-gray-300">
                Monday - Saturday: 09.00 - 18.00 WIB
              </p>
              <p className="mt-2 text-gray-300">
                Sunday: By Appointment
              </p>
            </div>

          </div>

          <div className="flex flex-col justify-center border border-white/10 bg-white/5 p-8">

            <h2 className="text-2xl font-bold">
              EXPERIENCE THE
              <span className="block text-orange-500">
                EXTRAORDINARY.
              </span>
            </h2>

            <p className="mt-5 leading-relaxed text-gray-400">
              Discover our exclusive collection of premium
              vehicles and find the car that matches your
              passion.
            </p>

            <Link
              href="/apex/cars"
              className="mt-8 inline-block w-fit rounded-md bg-orange-500 px-7 py-3 font-bold text-black transition hover:bg-orange-400"
            >
              VIEW OUR COLLECTION
            </Link>

          </div>

        </div>

      </div>
    </div>
  );
}
