
{/* KODE LAMA BACAKAMPUS DINONAKTIFKAN SEMENTARA

import Link from "next/link";
import { daftarBuku } from "@/data/buku";

export default function HomePage() {
  const bukuPilihan = daftarBuku.slice(0, 3);

  return (
    <div className="space-y-10">
      ... kode BacaKampus sebelumnya ...
    </div>
  );
}

*/}

import { redirect } from "next/navigation";

export default function Home() {
  redirect("/apex");
}
