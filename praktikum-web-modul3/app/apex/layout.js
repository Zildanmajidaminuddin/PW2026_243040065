
import NavbarApex from '@/components/apex/NavbarApex';

export default function ApexLayout({ children }) {
  return (
    <div className="min-h-screen w-full bg-neutral-950 text-white">
      <NavbarApex />

      <main className="w-full">
        {children}
      </main>

      <footer className="w-full border-t border-white/10 bg-black px-6 py-8 text-center">
        <p className="text-sm text-gray-400">
          © 2026 APEX MOTORS. All Rights Reserved.
        </p>
        <p className="mt-1 text-xs text-gray-600">
          Supercar & Hypercar Collection
        </p>
      </footer>
    </div>
  );
}
