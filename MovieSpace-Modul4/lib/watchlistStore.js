const dataAwal = [
  {
    id: 1,
    title: "Interstellar",
    genre: "Sci-Fi, Drama",
    year: 2014,
    status: "Belum Ditonton",
    rating: 8.7,
  },
  {
    id: 2,
    title: "The Batman",
    genre: "Action, Crime",
    year: 2022,
    status: "Sedang Ditonton",
    rating: 7.8,
  },
  {
    id: 3,
    title: "Inception",
    genre: "Sci-Fi, Action",
    year: 2010,
    status: "Selesai",
    rating: 8.8,
  },
];

// Penyimpanan sementara di memori server untuk kebutuhan praktikum.
if (!globalThis.movieSpaceWatchlist)
  globalThis.movieSpaceWatchlist = [...dataAwal];
export function getWatchlist() {
  return globalThis.movieSpaceWatchlist;
}
export function setWatchlist(items) {
  globalThis.movieSpaceWatchlist = items;
}
