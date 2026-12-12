
import { deleteTugas, getTugas } from "./actions";
import {
  CreateTugasForm,
  UpdateTugasForm,
} from "./TugasForms";

export const instant = false;

type TugasData = {
  id: number;
  namaTugas: string;
  mataKuliah: string;
  deskripsi: string;
  deadline: Date;
  selesai: boolean;
};

type HomePageProps = {
  searchParams: Promise<{ q?: string }>;
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function getDaysLeft(date: Date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const deadline = new Date(date);
  deadline.setHours(0, 0, 0, 0);

  return Math.ceil(
    (deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
}

function DeadlineLabel({ date }: { date: Date }) {
  const days = getDaysLeft(date);

  if (days < 0) {
    return <span className="font-semibold text-rose-600">Terlambat {Math.abs(days)} hari</span>;
  }

  if (days === 0) {
    return <span className="font-semibold text-amber-600">Deadline hari ini</span>;
  }

  if (days === 1) {
    return <span className="font-semibold text-amber-600">1 hari lagi</span>;
  }

  return <span className="text-slate-500">{days} hari lagi</span>;
}

export default async function HomePage({
  searchParams,
}: HomePageProps) {
  const params = await searchParams;
  const keyword = params.q ?? "";

  const tugas: TugasData[] = await getTugas(keyword);

  const totalTugas = tugas.length;
  const tugasSelesai = tugas.filter((item) => item.selesai).length;
  const tugasBelumSelesai = totalTugas - tugasSelesai;

  const progress =
    totalTugas === 0
      ? 0
      : Math.round((tugasSelesai / totalTugas) * 100);

  const tugasBelum = tugas
    .filter((item) => !item.selesai)
    .sort(
      (a, b) =>
        new Date(a.deadline).getTime() -
        new Date(b.deadline).getTime()
    );

  const upcomingTasks = tugasBelum.slice(0, 4);

  const overdueTasks = tugasBelum.filter(
    (item) => getDaysLeft(item.deadline) < 0
  );

  const mustDoTasks = tugasBelum.filter((item) => {
    const days = getDaysLeft(item.deadline);
    return days >= 0 && days <= 7;
  });

  const shouldDoTasks = tugasBelum.filter(
    (item) => getDaysLeft(item.deadline) > 7
  );

  const completedTasks = tugas.filter((item) => item.selesai);

  const maxCount = Math.max(
    tugasBelumSelesai,
    tugasSelesai,
    1
  );

  return (
    <main className="min-h-screen bg-[#F3F6FC] text-slate-800">
      <div className="min-h-screen lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">

        {/* SIDEBAR */}
        <aside className="border-b border-slate-200 bg-white lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-900 to-cyan-500 text-xl font-black text-white shadow-md">
                D
              </div>
              <div>
                <h1 className="font-extrabold tracking-tight text-[#14265C]">
                  Daftar Tugas
                </h1>
                <p className="text-[10px] font-bold tracking-[0.16em] text-slate-400">
                  STUDENT SPACE
                </p>
              </div>
            </div>

            <div className="px-4 py-5">
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.2em] text-slate-400">
                WORKSPACE
              </p>

              <nav className="space-y-1">
                <a
                  href="#dashboard"
                  className="flex items-center gap-3 rounded-xl bg-blue-50 px-3 py-3 text-sm font-bold text-blue-800"
                >
                  <span>▦</span>
                  Dashboard
                </a>

                <a
                  href="#daftar-tugas"
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-800"
                >
                  <span>▤</span>
                  Daftar Tugas
                </a>

                <a
                  href="#deadline"
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-800"
                >
                  <span>▣</span>
                  Deadline
                </a>

                <a
                  href="#prioritas"
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-800"
                >
                  <span>☷</span>
                  Prioritas Tugas
                </a>

                <a
                  href="#tambah-tugas"
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-800"
                >
                  <span>＋</span>
                  Tambah Tugas
                </a>
              </nav>
            </div>

            <div className="mx-4 mt-2 rounded-2xl bg-[#14265C] p-4 text-white">
              <p className="text-xs font-bold text-blue-200">
                ACADEMIC PROGRESS
              </p>
              <p className="mt-3 text-3xl font-black">{progress}%</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-cyan-400"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] text-blue-100">
                Penyelesaian tugas
              </p>
            </div>

            <div className="mt-auto hidden border-t border-slate-100 px-6 py-5 lg:block">
              <p className="text-xs font-semibold text-slate-500">
                Daftar Tugas Mahasiswa
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Next.js · Prisma · Supabase
              </p>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="min-w-0 px-4 py-7 sm:px-7 lg:px-9">

          {/* DASHBOARD HEADER */}
          <section id="dashboard" className="mb-7 scroll-mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-blue-600">
                  STUDENT WORKSPACE
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-tight text-[#14265C] sm:text-4xl">
                  Dashboard
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Pantau perkembangan dan tanggung jawab akademikmu.
                </p>
              </div>

              <a
                href="#tambah-tugas"
                className="rounded-xl bg-[#14265C] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-900"
              >
                + Tambah Tugas
              </a>
            </div>
          </section>

          {/* STATISTICS */}
          <section className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl bg-[#171A8F] p-5 text-white shadow-lg shadow-indigo-900/10">
              <p className="text-sm font-medium text-indigo-100">
                Overall Completion
              </p>
              <p className="mt-3 text-4xl font-black">{progress}%</p>
              <p className="mt-1 text-xs text-indigo-200">
                Persentase tugas selesai
              </p>
            </div>

            <div className="rounded-2xl bg-[#0875BD] p-5 text-white shadow-lg shadow-blue-900/10">
              <p className="text-sm font-medium text-blue-100">
                Total Completed
              </p>
              <p className="mt-3 text-4xl font-black">
                {tugasSelesai}
              </p>
              <p className="mt-1 text-xs text-blue-100">
                Tugas telah diselesaikan
              </p>
            </div>

            <div className="rounded-2xl bg-[#08BBD8] p-5 text-white shadow-lg shadow-cyan-900/10">
              <p className="text-sm font-medium text-cyan-50">
                Upcoming Deadlines
              </p>
              <p className="mt-3 text-4xl font-black">
                {tugasBelumSelesai}
              </p>
              <p className="mt-1 text-xs text-cyan-50">
                Tugas belum selesai
              </p>
            </div>

            <div className="rounded-2xl bg-[#C5D0FA] p-5 text-[#17265C] shadow-lg shadow-indigo-900/5">
              <p className="text-sm font-medium text-indigo-900">
                Total Tasks
              </p>
              <p className="mt-3 text-4xl font-black">
                {totalTugas}
              </p>
              <p className="mt-1 text-xs text-indigo-800">
                Seluruh tugas terdaftar
              </p>
            </div>
          </section>

          {/* UPCOMING + PRODUCTIVITY */}
          <section className="mb-7 grid gap-5 xl:grid-cols-2">

            {/* UPCOMING DEADLINES */}
            <div
              id="deadline"
              className="scroll-mt-6 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-[#14265C]">
                    <span className="mr-2 text-blue-700">◷</span>
                    Upcoming Deadlines
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Tugas terdekat yang perlu diperhatikan
                  </p>
                </div>
                <a
                  href="#daftar-tugas"
                  className="text-xs font-bold text-blue-700 hover:underline"
                >
                  Lihat semua
                </a>
              </div>

              <div className="space-y-3">
                {upcomingTasks.length === 0 ? (
                  <div className="rounded-xl bg-emerald-50 p-5 text-center">
                    <p className="font-semibold text-emerald-700">
                      Tidak ada tugas yang menunggu.
                    </p>
                    <p className="mt-1 text-xs text-emerald-600">
                      Semua tugas sudah selesai.
                    </p>
                  </div>
                ) : (
                  upcomingTasks.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/40"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#14265C]">
                            {item.namaTugas}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {item.mataKuliah}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold text-blue-700">
                          {formatDate(item.deadline)}
                        </span>
                      </div>
                      <p className="mt-2 text-xs">
                        <DeadlineLabel date={item.deadline} />
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* PRODUCTIVITY SUMMARY */}
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-6">
                <h3 className="text-lg font-extrabold text-[#14265C]">
                  <span className="mr-2 text-blue-700">▣</span>
                  Productivity Overview
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Ringkasan status seluruh tugas
                </p>
              </div>

              <div className="mb-7 flex items-center justify-center">
                <div
                  className="flex h-40 w-40 items-center justify-center rounded-full"
                  style={{
                    background: `conic-gradient(#0875BD ${progress}%, #E8EDF5 ${progress}% 100%)`,
                  }}
                >
                  <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                    <p className="text-3xl font-black text-[#14265C]">
                      {progress}%
                    </p>
                    <p className="text-[10px] font-semibold text-slate-400">
                      COMPLETED
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="font-semibold text-slate-600">
                      Tugas selesai
                    </span>
                    <span className="font-bold text-blue-700">
                      {tugasSelesai}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{
                        width: `${(tugasSelesai / maxCount) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="font-semibold text-slate-600">
                      Belum selesai
                    </span>
                    <span className="font-bold text-cyan-600">
                      {tugasBelumSelesai}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-cyan-500"
                      style={{
                        width: `${(tugasBelumSelesai / maxCount) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <p className="mt-5 rounded-lg bg-blue-50 p-3 text-xs leading-5 text-blue-800">
                Progress dihitung dari perbandingan tugas selesai terhadap
                seluruh tugas yang terdaftar.
              </p>
            </div>
          </section>

          {/* PRIORITIZE YOUR WEEK */}
          <section
            id="prioritas"
            className="mb-7 scroll-mt-6 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-5">
              <h3 className="text-lg font-extrabold text-[#14265C]">
                <span className="mr-2 text-blue-700">☷</span>
                Prioritize Your Week
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Kelompokkan tugas berdasarkan kedekatan deadline.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: "Overdue",
                  subtitle: "Melewati deadline",
                  items: overdueTasks,
                  color: "border-rose-400",
                  badge: "bg-rose-50 text-rose-700",
                },
                {
                  title: "Must-Do",
                  subtitle: "Deadline 7 hari ke depan",
                  items: mustDoTasks,
                  color: "border-amber-400",
                  badge: "bg-amber-50 text-amber-700",
                },
                {
                  title: "Should-Do",
                  subtitle: "Deadline lebih dari 7 hari",
                  items: shouldDoTasks,
                  color: "border-blue-500",
                  badge: "bg-blue-50 text-blue-700",
                },
                {
                  title: "Completed",
                  subtitle: "Tugas sudah selesai",
                  items: completedTasks,
                  color: "border-emerald-500",
                  badge: "bg-emerald-50 text-emerald-700",
                },
              ].map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className={`mb-3 border-b-2 pb-3 ${group.color}`}>
                    <h4 className="text-sm font-extrabold text-[#14265C]">
                      {group.title}
                    </h4>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {group.subtitle}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {group.items.length === 0 ? (
                      <p className="py-4 text-center text-xs text-slate-400">
                        Tidak ada tugas
                      </p>
                    ) : (
                      group.items.map((item) => (
                        <div
                          key={item.id}
                          className={`rounded-lg border-l-4 bg-white p-3 shadow-sm ${group.color}`}
                        >
                          <p className="text-xs font-bold text-slate-700">
                            {item.namaTugas}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            {formatDate(item.deadline)}
                          </p>
                          <span
                            className={`mt-2 inline-block rounded-full px-2 py-1 text-[9px] font-bold ${group.badge}`}
                          >
                            {item.selesai ? "Selesai" : "Belum selesai"}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ADD TASK */}
          <section
            id="tambah-tugas"
            className="mb-7 scroll-mt-6 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-5">
              <p className="text-[10px] font-bold tracking-[0.2em] text-blue-600">
                CREATE NEW TASK
              </p>
              <h3 className="mt-2 text-lg font-extrabold text-[#14265C]">
                Tambah Tugas Baru
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Masukkan detail tugas perkuliahanmu.
              </p>
            </div>

            <CreateTugasForm />
          </section>

          {/* TASK MANAGEMENT */}
          <section
            id="daftar-tugas"
            className="scroll-mt-6 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-blue-600">
                  TASK MANAGEMENT
                </p>
                <h3 className="mt-2 text-lg font-extrabold text-[#14265C]">
                  Daftar Tugas
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Kelola, perbarui, dan hapus tugas.
                </p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
                {totalTugas} tugas ditemukan
              </span>
            </div>

            <form method="GET" className="mb-6 flex flex-col gap-2 sm:flex-row">
              <input
                type="search"
                name="q"
                defaultValue={keyword}
                placeholder="Cari nama tugas atau mata kuliah..."
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
              />

              <button
                type="submit"
                className="rounded-xl bg-[#14265C] px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-900"
              >
                Cari Tugas
              </button>

              {keyword && (
                <a
                  href="/#daftar-tugas"
                  className="rounded-xl border border-slate-200 px-5 py-3 text-center text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Reset
                </a>
              )}
            </form>

            <div className="space-y-4">
              {tugas.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
                  <p className="font-bold text-slate-600">
                    Belum ada tugas ditemukan.
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Tambahkan tugas baru atau ubah kata kunci pencarian.
                  </p>
                </div>
              ) : (
                tugas.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:shadow-sm sm:p-5"
                  >
                    <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-bold tracking-wider text-slate-400">
                          TASK #{String(item.id).padStart(3, "0")}
                        </p>
                        <h4 className="mt-1 font-extrabold text-[#14265C]">
                          {item.namaTugas}
                        </h4>
                        <p className="mt-1 text-xs font-medium text-blue-700">
                          {item.mataKuliah}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${
                          item.selesai
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {item.selesai ? "✓ Selesai" : "◷ Belum Selesai"}
                      </span>
                    </div>

                    <p className="mb-3 text-sm leading-6 text-slate-500">
                      {item.deskripsi}
                    </p>

                    <p className="mb-4 text-xs text-slate-500">
                      Deadline: {formatDate(item.deadline)}
                    </p>

                    <div className="border-t border-slate-100 pt-4">
                      <UpdateTugasForm
                        item={{
                          id: item.id,
                          namaTugas: item.namaTugas,
                          mataKuliah: item.mataKuliah,
                          deskripsi: item.deskripsi,
                          deadline: item.deadline.toISOString().slice(0, 10),
                          selesai: item.selesai,
                        }}
                      />

                      <form action={deleteTugas} className="mt-3">
                        <input
                          type="hidden"
                          name="id"
                          value={item.id}
                        />
                        <button
                          type="submit"
                          className="rounded-lg border border-rose-200 px-4 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-50"
                        >
                          Hapus Tugas
                        </button>
                      </form>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>

          <footer className="py-8 text-center text-[11px] text-slate-400">
            DAFTAR TUGAS MAHASISWA · NEXT.JS · PRISMA ORM · SUPABASE
          </footer>
        </div>
      </div>
    </main>
  );
}
