
"use client";

import { useActionState } from "react";
import { createTugas, updateTugas } from "./actions";

const initialState = {
  success: false,
  message: "",
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white";

type TugasItem = {
  id: number;
  namaTugas: string;
  mataKuliah: string;
  deskripsi: string;
  deadline: string;
  selesai: boolean;
};

export function CreateTugasForm() {
  const [state, formAction, pending] = useActionState(
    createTugas,
    initialState
  );

  return (
    <form action={formAction} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-bold text-slate-700">
          Nama Tugas
        </label>
        <input
          name="namaTugas"
          required
          placeholder="Contoh: Laporan Praktikum"
          className={inputClass}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-slate-700">
          Mata Kuliah
        </label>
        <input
          name="mataKuliah"
          required
          placeholder="Contoh: Praktikum Web"
          className={inputClass}
        />
      </div>

      <div className="sm:col-span-2">
        <label className="mb-2 block text-sm font-bold text-slate-700">
          Deskripsi Tugas
        </label>
        <textarea
          name="deskripsi"
          required
          rows={4}
          placeholder="Tuliskan detail tugas yang perlu dikerjakan..."
          className={inputClass}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-slate-700">
          Deadline
        </label>
        <input
          type="date"
          name="deadline"
          required
          className={inputClass}
        />
      </div>

      <div className="flex items-end">
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-xl bg-[#172B4D] px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Menyimpan..." : "+ Tambahkan Tugas"}
        </button>
      </div>

      {state.message && (
        <p
          role="status"
          className={`rounded-xl p-3 text-sm font-medium sm:col-span-2 ${
            state.success
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}

export function UpdateTugasForm({
  item,
}: {
  item: TugasItem;
}) {
  const [state, formAction, pending] = useActionState(
    updateTugas,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="id" value={item.id} />

      <details className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">
          <span>✎ Edit Informasi Tugas</span>
          <span className="text-blue-600 transition group-open:rotate-180">
            ▾
          </span>
        </summary>

        <div className="mt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-bold text-slate-500">
                Nama Tugas
              </label>
              <input
                name="namaTugas"
                required
                defaultValue={item.namaTugas}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-slate-500">
                Mata Kuliah
              </label>
              <input
                name="mataKuliah"
                required
                defaultValue={item.mataKuliah}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold text-slate-500">
              Deskripsi
            </label>
            <textarea
              name="deskripsi"
              required
              defaultValue={item.deskripsi}
              rows={3}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-bold text-slate-500">
                Deadline
              </label>
              <input
                type="date"
                name="deadline"
                required
                defaultValue={item.deadline}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-slate-500">
                Status Tugas
              </label>
              <select
                name="selesai"
                defaultValue={String(item.selesai)}
                className={inputClass}
              >
                <option value="false">Belum Selesai</option>
                <option value="true">Selesai</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={pending}
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "Menyimpan..." : "Simpan Perubahan"}
          </button>

          {state.message && (
            <p
              role="status"
              className={`rounded-xl p-3 text-sm font-medium ${
                state.success
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {state.message}
            </p>
          )}
        </div>
      </details>
    </form>
  );
}
