import { NextResponse } from "next/server";
import { getWatchlist, setWatchlist } from "@/lib/watchlistStore";

function validId(id) {
  return /^\d+$/.test(id) && Number(id) > 0;
}
function findItem(id) {
  return getWatchlist().find((item) => item.id === Number(id));
}
const statuses = ["Belum Ditonton", "Sedang Ditonton", "Selesai"];

// GET /api/watchlist/:id: membaca satu data.
export async function GET(_request, { params }) {
  const { id } = await params; // Next.js 16: params wajib di-await.
  if (!validId(id))
    return NextResponse.json(
      { pesan: "ID harus berupa bilangan bulat positif." },
      { status: 400 },
    );
  const item = findItem(id);
  if (!item)
    return NextResponse.json(
      { pesan: `Data dengan ID ${id} tidak ditemukan.` },
      { status: 404 },
    );
  return NextResponse.json({ data: item }, { status: 200 });
}

// PATCH /api/watchlist/:id: memperbarui sebagian field.
export async function PATCH(request, { params }) {
  const { id } = await params;
  if (!validId(id))
    return NextResponse.json(
      { pesan: "ID harus berupa bilangan bulat positif." },
      { status: 400 },
    );
  const item = findItem(id);
  if (!item)
    return NextResponse.json(
      { pesan: `Data dengan ID ${id} tidak ditemukan.` },
      { status: 404 },
    );
  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body))
      return NextResponse.json(
        { pesan: "Body harus berupa objek JSON." },
        { status: 400 },
      );
    const allowed = ["title", "genre", "year", "status", "rating"];
    const keys = Object.keys(body);
    if (!keys.length || keys.some((key) => !allowed.includes(key)))
      return NextResponse.json(
        { pesan: "Field kosong atau terdapat field yang tidak diizinkan." },
        { status: 400 },
      );
    if (
      body.title !== undefined &&
      (typeof body.title !== "string" || !body.title.trim())
    )
      return NextResponse.json(
        { pesan: "Judul tidak boleh kosong." },
        { status: 400 },
      );
    if (
      body.genre !== undefined &&
      (typeof body.genre !== "string" || !body.genre.trim())
    )
      return NextResponse.json(
        { pesan: "Genre tidak boleh kosong." },
        { status: 400 },
      );
    const maxYear = new Date().getFullYear() + 5;
    if (
      body.year !== undefined &&
      (!Number.isInteger(Number(body.year)) ||
        Number(body.year) < 1888 ||
        Number(body.year) > maxYear)
    )
      return NextResponse.json(
        { pesan: "Tahun rilis tidak valid." },
        { status: 400 },
      );
    if (
      body.rating !== undefined &&
      body.rating !== null &&
      (!Number.isFinite(Number(body.rating)) ||
        Number(body.rating) < 0 ||
        Number(body.rating) > 10)
    )
      return NextResponse.json(
        { pesan: "Rating harus berada pada rentang 0 sampai 10." },
        { status: 400 },
      );
    if (body.status !== undefined && !statuses.includes(body.status))
      return NextResponse.json(
        { pesan: "Status watchlist tidak valid." },
        { status: 400 },
      );
    if (body.title !== undefined) item.title = body.title.trim();
    if (body.genre !== undefined) item.genre = body.genre.trim();
    if (body.year !== undefined) item.year = Number(body.year);
    if (body.status !== undefined) item.status = body.status;
    if (body.rating !== undefined)
      item.rating = body.rating === null ? null : Number(body.rating);
    return NextResponse.json(
      { pesan: "Data watchlist berhasil diperbarui.", data: item },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON tidak valid." },
      { status: 400 },
    );
  }
}

// DELETE /api/watchlist/:id: menghapus satu data.
export async function DELETE(_request, { params }) {
  const { id } = await params;
  if (!validId(id))
    return NextResponse.json(
      { pesan: "ID harus berupa bilangan bulat positif." },
      { status: 400 },
    );
  const list = getWatchlist();
  if (!list.some((item) => item.id === Number(id)))
    return NextResponse.json(
      { pesan: `Data dengan ID ${id} tidak ditemukan.` },
      { status: 404 },
    );
  setWatchlist(list.filter((item) => item.id !== Number(id)));
  return NextResponse.json(
    { pesan: `Data dengan ID ${id} berhasil dihapus.` },
    { status: 200 },
  );
}
