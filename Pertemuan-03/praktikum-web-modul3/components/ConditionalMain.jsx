
'use client';

import { usePathname } from 'next/navigation';

export default function ConditionalMain({ children }) {
  const pathname = usePathname();

  const isApex = pathname.startsWith('/apex');

  return (
    <main
      className={
        isApex
          ? 'w-full flex-1 p-0'
          : 'mx-auto w-full max-w-4xl flex-1 px-6 py-8'
      }
    >
      {children}
    </main>
  );
}
