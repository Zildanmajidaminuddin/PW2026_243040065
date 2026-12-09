import { NextResponse } from "next/server";
import { getWatchlist } from "@/lib/watchlistStore";

// GET /api/watchlist: membaca seluruh data watchlist.
export async function GET() {
  const data = getWatchlist();
  return NextResponse.json({ total: data.length, data }, { status: 200 });
}

// POST /api/watchlist: menambahkan judul baru.
export async function POST(request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { pesan: "Body harus berupa objek JSON." },
        { status: 400 },
      );
    }
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const genre = typeof body.genre === "string" ? body.genre.trim() : "";
    const year = Number(body.year);
    const rating =
      body.rating === undefined || body.rating === null || body.rating === ""
        ? null
        : Number(body.rating);
    const maxYear = new Date().getFullYear() + 5;
    if (
      !title ||
      !genre ||
      !Number.isInteger(year) ||
      year < 1888 ||
      year > maxYear ||
      (rating !== null &&
        (!Number.isFinite(rating) || rating < 0 || rating > 10))
    ) {
      return NextResponse.json(
        {
          pesan: `Input tidak valid. Judul dan genre wajib diisi, tahun harus 1888–${maxYear}, rating 0–10.`,
        },
        { status: 400 },
      );
    }
    const list = getWatchlist();
    const id = list.length ? Math.max(...list.map((item) => item.id)) + 1 : 1;
    const item = { id, title, genre, year, status: "Belum Ditonton", rating };
    list.push(item);
    return NextResponse.json(
      { pesan: "Judul berhasil ditambahkan ke watchlist.", data: item },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON tidak valid." },
      { status: 400 },
    );
  }
}
