
"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export type ActionState = {
  success: boolean;
  message: string;
};

export async function getTugas(keyword: string = "") {
  const search = keyword.trim();

  return await prisma.tugas.findMany({
    where: search
      ? {
          OR: [
            {
              namaTugas: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              mataKuliah: {
                contains: search,
                mode: "insensitive",
              },
            },
          ],
        }
      : undefined,
    orderBy: {
      deadline: "asc",
    },
  });
}

export async function createTugas(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const namaTugas = String(formData.get("namaTugas") ?? "").trim();
  const mataKuliah = String(formData.get("mataKuliah") ?? "").trim();
  const deskripsi = String(formData.get("deskripsi") ?? "").trim();
  const deadline = String(formData.get("deadline") ?? "");

  if (!namaTugas) {
    return { success: false, message: "Nama tugas wajib diisi." };
  }

  if (!mataKuliah) {
    return { success: false, message: "Mata kuliah wajib diisi." };
  }

  if (!deskripsi) {
    return { success: false, message: "Deskripsi tugas wajib diisi." };
  }

  if (!deadline) {
    return { success: false, message: "Deadline wajib diisi." };
  }

  const tanggal = new Date(deadline);

  if (Number.isNaN(tanggal.getTime())) {
    return { success: false, message: "Tanggal deadline tidak valid." };
  }

  try {
    await prisma.tugas.create({
      data: {
        namaTugas,
        mataKuliah,
        deskripsi,
        deadline: tanggal,
      },
    });

    revalidatePath("/");

    return { success: true, message: "Tugas berhasil ditambahkan." };
  } catch {
    return {
      success: false,
      message: "Tugas gagal disimpan. Silakan coba kembali.",
    };
  }
}

export async function updateTugas(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const id = Number(formData.get("id"));
  const namaTugas = String(formData.get("namaTugas") ?? "").trim();
  const mataKuliah = String(formData.get("mataKuliah") ?? "").trim();
  const deskripsi = String(formData.get("deskripsi") ?? "").trim();
  const deadline = String(formData.get("deadline") ?? "");
  const selesai = formData.get("selesai") === "true";

  if (!Number.isInteger(id) || id <= 0) {
    return { success: false, message: "ID tugas tidak valid." };
  }

  if (!namaTugas || !mataKuliah || !deskripsi || !deadline) {
    return {
      success: false,
      message: "Semua kolom wajib diisi.",
    };
  }

  const tanggal = new Date(deadline);

  if (Number.isNaN(tanggal.getTime())) {
    return { success: false, message: "Tanggal deadline tidak valid." };
  }

  try {
    await prisma.tugas.update({
      where: { id },
      data: {
        namaTugas,
        mataKuliah,
        deskripsi,
        deadline: tanggal,
        selesai,
      },
    });

    revalidatePath("/");

    return { success: true, message: "Perubahan tugas berhasil disimpan." };
  } catch {
    return {
      success: false,
      message: "Perubahan gagal disimpan. Silakan coba kembali.",
    };
  }
}

export async function deleteTugas(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("ID tugas tidak valid.");
  }

  await prisma.tugas.delete({
    where: { id },
  });

  revalidatePath("/");
}
