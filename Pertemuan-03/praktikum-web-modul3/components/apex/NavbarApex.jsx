
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const daftarLink = [
  { href: '/apex', label: 'Home' },
  { href: '/apex/about', label: 'About' },
  { href: '/apex/cars', label: 'Cars' },
  { href: '/apex/contact', label: 'Contact' },
];

export default function NavbarApex() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-neutral-950/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <Link
          href="/apex"
          className="text-2xl font-black italic tracking-wider text-white"
        >
          APEX<span className="text-orange-500">.</span>
          <span className="ml-1 text-xs font-medium tracking-[0.3em]">
            MOTOR
          </span>
        </Link>

        <ul className="flex items-center gap-7">
          {daftarLink.map((item) => {
            const aktif =
              item.href === '/apex'
                ? pathname === '/apex'
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`text-sm font-medium transition ${
                    aktif
                      ? 'text-orange-500'
                      : 'text-white hover:text-orange-500'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-500 text-orange-500">
            ☎
          </div>

          <div>
            <p className="text-xs text-gray-300">Hotline Service</p>
            <p className="text-sm font-semibold text-white">
              Contact Showroom
            </p>
          </div>
        </div>

      </nav>
    </header>
  );
}
