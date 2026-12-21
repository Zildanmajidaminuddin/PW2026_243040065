import { useEffect, useMemo, useState } from "react";
import "./App.css";

const STORAGE_KEY = "dompetku-transactions";

const categories = {
  income: ["Uang Saku", "Gaji", "Beasiswa", "Hadiah", "Usaha", "Lainnya"],
  expense: [
    "Makanan",
    "Transportasi",
    "Pendidikan",
    "Belanja",
    "Tagihan",
    "Hiburan",
    "Kesehatan",
    "Lainnya",
  ],
};

const months = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const formatRupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

const getToday = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const createInitialForm = () => ({
  type: "income",
  description: "",
  category: "",
  amount: "",
  date: getToday(),
});

const isValidDate = (dateString) => {
  if (
    typeof dateString !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(dateString)
  ) {
    return false;
  }

  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
};

const validateTransaction = (item) => {
  if (!item || typeof item !== "object" || Array.isArray(item)) {
    return false;
  }

  if (typeof item.id !== "string" || item.id.trim() === "") {
    return false;
  }

  if (!["income", "expense"].includes(item.type)) {
    return false;
  }

  if (
    typeof item.description !== "string" ||
    item.description.trim().length < 3 ||
    item.description.trim().length > 60
  ) {
    return false;
  }

  if (!categories[item.type].includes(item.category)) {
    return false;
  }

  if (
    typeof item.amount !== "number" ||
    !Number.isFinite(item.amount) ||
    item.amount <= 0 ||
    item.amount > 1000000000
  ) {
    return false;
  }

  return isValidDate(item.date);
};

const loadTransactions = () => {
  const MIGRATION_KEY = "dompetku-legacy-migration-v1";

  try {
    // Baca data DompetKu yang sudah menggunakan format terbaru.
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed) && parsed.length > 0) {
        const validTransactions = parsed.filter(validateTransaction);
        const uniqueTransactions = [];
        const usedIds = new Set();

        validTransactions.forEach((item) => {
          if (!usedIds.has(item.id)) {
            usedIds.add(item.id);
            uniqueTransactions.push(item);
          }
        });

        return uniqueTransactions;
      }
    }

    // Jangan migrasikan ulang setelah proses migrasi pernah diselesaikan.
    const migrationCompleted = localStorage.getItem(MIGRATION_KEY) === "true";

    if (migrationCompleted) return [];

    // Ambil data dari aplikasi pencatatan keuangan versi sebelumnya.
    const oldData = localStorage.getItem("catatan-keuangan");

    if (!oldData) {
      localStorage.setItem(MIGRATION_KEY, "true");
      return [];
    }

    const oldTransactions = JSON.parse(oldData);

    if (!Array.isArray(oldTransactions)) {
      console.warn("Format data lama tidak valid; migrasi dibatalkan.");
      return [];
    }

    const migratedTransactions = oldTransactions
      .map((item) => {
        if (!item || typeof item !== "object") return null;

        const type =
          item.jenis === "pemasukan"
            ? "income"
            : item.jenis === "pengeluaran"
              ? "expense"
              : null;

        if (!type) return null;

        const rawDate = new Date(item.tanggal);
        if (Number.isNaN(rawDate.getTime())) return null;

        // Gunakan tanggal lokal agar tanggal transaksi tidak bergeser.
        const year = rawDate.getFullYear();
        const month = String(rawDate.getMonth() + 1).padStart(2, "0");
        const day = String(rawDate.getDate()).padStart(2, "0");
        const date = `${year}-${month}-${day}`;

        const description = String(item.keterangan ?? "").trim();
        const amount = Number(item.nominal);
        const categoryList = categories[type];
        const category = categoryList.includes(item.kategori)
          ? item.kategori
          : "Lainnya";

        const transaction = {
          id: `tx-${String(item.id ?? createTransactionId())}`,
          type,
          description,
          category,
          amount,
          date,
        };

        return validateTransaction(transaction) ? transaction : null;
      })
      .filter(Boolean);

    // Simpan hasil migrasi tanpa menghapus data lama.
    localStorage.setItem(STORAGE_KEY, JSON.stringify(migratedTransactions));
    localStorage.setItem(MIGRATION_KEY, "true");

    return migratedTransactions;
  } catch (error) {
    console.error("Gagal membaca atau memigrasikan transaksi:", error);
    return [];
  }
};

const createTransactionId = () => {
  if (globalThis.crypto?.randomUUID) {
    return `tx-${globalThis.crypto.randomUUID()}`;
  }

  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
};

const validateForm = (form) => {
  const description = form.description.trim();
  const amount = Number(form.amount);

  if (description.length < 3 || description.length > 60) {
    return "Deskripsi harus terdiri dari 3 sampai 60 karakter.";
  }

  if (!["income", "expense"].includes(form.type)) {
    return "Jenis transaksi tidak valid.";
  }

  if (!categories[form.type].includes(form.category)) {
    return "Kategori tidak sesuai dengan jenis transaksi.";
  }

  if (
    form.amount === "" ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    amount > 1000000000
  ) {
    return "Nominal harus lebih dari 0 dan maksimal Rp1.000.000.000.";
  }

  if (!isValidDate(form.date)) {
    return "Tanggal transaksi tidak valid.";
  }

  return null;
};

function App() {
  const [transactions, setTransactions] = useState(loadTransactions);

  const [form, setForm] = useState(createInitialForm);
  const [editingId, setEditingId] = useState(null);
  const [storageError, setStorageError] = useState("");

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterMonth, setFilterMonth] = useState("all");
  const [filterYear, setFilterYear] = useState("all");

  const today = new Date();

  const [reportMonth, setReportMonth] = useState(String(today.getMonth() + 1));

  const [reportYear, setReportYear] = useState(String(today.getFullYear()));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));

      setStorageError("");
    } catch (error) {
      console.error("Gagal menyimpan transaksi:", error);
      setStorageError(
        "Data gagal disimpan. Periksa kapasitas penyimpanan browser.",
      );
    }
  }, [transactions]);

  const totalIncome = useMemo(
    () =>
      transactions
        .filter((item) => item.type === "income")
        .reduce((total, item) => total + item.amount, 0),
    [transactions],
  );

  const totalExpense = useMemo(
    () =>
      transactions
        .filter((item) => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0),
    [transactions],
  );

  const balance = totalIncome - totalExpense;

  const availableYears = useMemo(
    () =>
      [...new Set(transactions.map((item) => item.date.slice(0, 4)))].sort(
        (a, b) => Number(b) - Number(a),
      ),
    [transactions],
  );

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const keyword = search.trim().toLowerCase();

      const matchesSearch =
        item.description.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword);

      const matchesType = filterType === "all" || item.type === filterType;

      const matchesCategory =
        filterCategory === "all" || item.category === filterCategory;

      const matchesMonth =
        filterMonth === "all" ||
        Number(item.date.slice(5, 7)) === Number(filterMonth);

      const matchesYear =
        filterYear === "all" || item.date.slice(0, 4) === filterYear;

      return (
        matchesSearch &&
        matchesType &&
        matchesCategory &&
        matchesMonth &&
        matchesYear
      );
    });
  }, [
    transactions,
    search,
    filterType,
    filterCategory,
    filterMonth,
    filterYear,
  ]);

  const filteredIncome = filteredTransactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const filteredExpense = filteredTransactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const filteredBalance = filteredIncome - filteredExpense;

  const reportTransactions = useMemo(
    () =>
      transactions.filter(
        (item) =>
          Number(item.date.slice(5, 7)) === Number(reportMonth) &&
          item.date.slice(0, 4) === reportYear,
      ),
    [transactions, reportMonth, reportYear],
  );

  const reportIncome = reportTransactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const reportExpense = reportTransactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const reportBalance = reportIncome - reportExpense;

  const handleExportCSV = () => {
    if (reportTransactions.length === 0) {
      alert("Tidak ada transaksi pada periode ini untuk diekspor.");
      return;
    }

    const headers = [
      "Tanggal",
      "Jenis Transaksi",
      "Deskripsi",
      "Kategori",
      "Nominal (Rp)",
    ];

    const escapeCSV = (value) => {
      let safeValue = String(value ?? "");

      // Mencegah teks yang diawali karakter formula diperlakukan sebagai rumus Excel.
      if (/^[=+\-@]/.test(safeValue)) {
        safeValue = `'${safeValue}`;
      }

      return `"${safeValue.replace(/"/g, '""')}"`;
    };

    const rows = reportTransactions.map((item) => [
      item.date,
      item.type === "income" ? "Pemasukan" : "Pengeluaran",
      item.description,
      item.category,
      item.amount,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(";"))
      .join("\r\n");

    const blob = new Blob(["\uFEFF", csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const monthNumber = String(reportMonth).padStart(2, "0");

    link.href = url;
    link.download = `laporan-dompetku-${reportYear}-${monthNumber}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const reportYears = [
    ...new Set([String(today.getFullYear()), ...availableYears]),
  ].sort((a, b) => Number(b) - Number(a));

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => {
      if (name === "type") {
        return {
          ...previous,
          type: value,
          category: "",
        };
      }

      return {
        ...previous,
        [name]: value,
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errorMessage = validateForm(form);

    if (errorMessage) {
      alert(errorMessage);
      return;
    }

    const transactionData = {
      type: form.type,
      description: form.description.trim(),
      category: form.category,
      amount: Number(form.amount),
      date: form.date,
    };

    if (editingId) {
      const transactionExists = transactions.some(
        (item) => item.id === editingId,
      );

      if (!transactionExists) {
        alert("Transaksi yang ingin diedit tidak ditemukan.");
        handleCancelEdit();
        return;
      }

      setTransactions((previous) =>
        previous.map((item) =>
          item.id === editingId ? { ...item, ...transactionData } : item,
        ),
      );

      setEditingId(null);
      alert("Transaksi berhasil diperbarui.");
    } else {
      const newTransaction = {
        id: createTransactionId(),
        ...transactionData,
      };

      setTransactions((previous) => [newTransaction, ...previous]);

      alert("Transaksi berhasil ditambahkan.");
    }

    setForm(createInitialForm());
  };

  const handleEdit = (item) => {
    if (!validateTransaction(item)) {
      alert("Data transaksi tidak valid dan tidak dapat diedit.");
      return;
    }

    setForm({
      type: item.type,
      description: item.description,
      category: item.category,
      amount: String(item.amount),
      date: item.date,
    });

    setEditingId(item.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    const transactionExists = transactions.some((item) => item.id === id);

    if (!transactionExists) {
      alert("Transaksi tidak ditemukan.");
      return;
    }

    const confirmed = window.confirm(
      "Apakah Anda yakin ingin menghapus transaksi ini?",
    );

    if (!confirmed) return;

    setTransactions((previous) => previous.filter((item) => item.id !== id));

    if (editingId === id) {
      setEditingId(null);
      setForm(createInitialForm());
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(createInitialForm());
  };

  const resetFilters = () => {
    setSearch("");
    setFilterType("all");
    setFilterCategory("all");
    setFilterMonth("all");
    setFilterYear("all");
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>DompetKu</h2>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#transaksi">Transaksi</a>
          <a href="#riwayat">Riwayat</a>
          <a href="#laporan">Laporan</a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header" id="dashboard">
          <h1>Dashboard Keuangan</h1>
          <p>Kelola pemasukan dan pengeluaran pribadi Anda.</p>
        </header>

        {storageError && (
          <div className="storage-error" role="alert">
            {storageError}
          </div>
        )}

        <section className="summary">
          <div className="summary-card">
            <h3>Total Saldo</h3>
            <h2>{formatRupiah(balance)}</h2>
          </div>

          <div className="summary-card">
            <h3>Total Pemasukan</h3>
            <h2>{formatRupiah(totalIncome)}</h2>
          </div>

          <div className="summary-card">
            <h3>Total Pengeluaran</h3>
            <h2>{formatRupiah(totalExpense)}</h2>
          </div>

          <div className="summary-card">
            <h3>Jumlah Transaksi</h3>
            <h2>{transactions.length}</h2>
          </div>
        </section>

        <section className="form-section" id="transaksi">
          <h2>{editingId ? "Edit Transaksi" : "Tambah Transaksi"}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="type">Jenis Transaksi</label>
              <select
                id="type"
                name="type"
                value={form.type}
                onChange={handleChange}
              >
                <option value="income">Pemasukan</option>
                <option value="expense">Pengeluaran</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="description">Deskripsi</label>
              <input
                id="description"
                type="text"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Masukkan deskripsi transaksi"
                minLength="3"
                maxLength="60"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Kategori</label>
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Pilih Kategori</option>
                {categories[form.type].map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="amount">Nominal (Rp)</label>
              <input
                id="amount"
                type="number"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                placeholder="Masukkan nominal"
                min="1"
                max="1000000000"
                step="1"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="date">Tanggal</label>
              <input
                id="date"
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit">
              {editingId ? "Simpan Perubahan" : "Tambah Transaksi"}
            </button>

            {editingId && (
              <button type="button" onClick={handleCancelEdit}>
                Batal Edit
              </button>
            )}
          </form>
        </section>

        <section className="transaction-section" id="riwayat">
          <h2>Riwayat Transaksi</h2>

          <div className="filter-section">
            <div className="filter-group">
              <label htmlFor="search">Cari Transaksi</label>
              <input
                id="search"
                type="text"
                placeholder="Cari deskripsi atau kategori..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label htmlFor="filterType">Jenis Transaksi</label>
              <select
                id="filterType"
                value={filterType}
                onChange={(e) => {
                  setFilterType(e.target.value);
                  setFilterCategory("all");
                }}
              >
                <option value="all">Semua Jenis</option>
                <option value="income">Pemasukan</option>
                <option value="expense">Pengeluaran</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filterCategory">Kategori</label>
              <select
                id="filterCategory"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="all">Semua Kategori</option>
                {(filterType === "all"
                  ? [...categories.income, ...categories.expense]
                  : categories[filterType]
                )
                  .filter(
                    (category, index, array) =>
                      array.indexOf(category) === index,
                  )
                  .map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filterMonth">Bulan</label>
              <select
                id="filterMonth"
                value={filterMonth}
                onChange={(e) => setFilterMonth(e.target.value)}
              >
                <option value="all">Semua Bulan</option>
                {months.map((month, index) => (
                  <option key={month} value={index + 1}>
                    {month}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filterYear">Tahun</label>
              <select
                id="filterYear"
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
              >
                <option value="all">Semua Tahun</option>
                {availableYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="reset-filter"
              onClick={resetFilters}
            >
              Reset Filter
            </button>
          </div>

          <p className="transaction-count">
            Menampilkan {filteredTransactions.length} dari {transactions.length}{" "}
            transaksi
          </p>

          <div className="summary">
            <div className="summary-card">
              <h3>Pemasukan Terfilter</h3>
              <h2>{formatRupiah(filteredIncome)}</h2>
            </div>

            <div className="summary-card">
              <h3>Pengeluaran Terfilter</h3>
              <h2>{formatRupiah(filteredExpense)}</h2>
            </div>

            <div className="summary-card">
              <h3>Saldo Terfilter</h3>
              <h2>{formatRupiah(filteredBalance)}</h2>
            </div>
          </div>

          <div className="transaction-list">
            {filteredTransactions.length === 0 ? (
              <p>Transaksi tidak ditemukan.</p>
            ) : (
              filteredTransactions.map((item) => (
                <div className="transaction-item" key={item.id}>
                  <div>
                    <h3>{item.description}</h3>
                    <p>
                      {item.category} • {item.date}
                    </p>
                  </div>

                  <div className="transaction-actions">
                    <strong
                      className={item.type === "income" ? "income" : "expense"}
                    >
                      {item.type === "income" ? "+" : "-"}
                      {formatRupiah(item.amount)}
                    </strong>

                    <button type="button" onClick={() => handleEdit(item)}>
                      Edit
                    </button>

                    <button type="button" onClick={() => handleDelete(item.id)}>
                      Hapus
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="report-section" id="laporan">
          <h2>Laporan Keuangan Bulanan</h2>

          <p>
            Ringkasan pemasukan dan pengeluaran berdasarkan bulan dan tahun yang
            dipilih.
          </p>

          <div className="report-filter">
            <div className="form-group">
              <label htmlFor="reportMonth">Pilih Bulan</label>
              <select
                id="reportMonth"
                value={reportMonth}
                onChange={(e) => setReportMonth(e.target.value)}
              >
                {months.map((month, index) => (
                  <option key={month} value={index + 1}>
                    {month}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="reportYear">Pilih Tahun</label>
              <select
                id="reportYear"
                value={reportYear}
                onChange={(e) => setReportYear(e.target.value)}
              >
                {reportYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            className="export-csv-button"
            onClick={handleExportCSV}
            disabled={reportTransactions.length === 0}
          >
            <span>⬇</span>
            Ekspor Laporan CSV
          </button>

          <div className="summary">
            <div className="summary-card">
              <h3>Pemasukan Bulanan</h3>
              <h2>{formatRupiah(reportIncome)}</h2>
            </div>

            <div className="summary-card">
              <h3>Pengeluaran Bulanan</h3>
              <h2>{formatRupiah(reportExpense)}</h2>
            </div>

            <div className="summary-card">
              <h3>Selisih Keuangan</h3>
              <h2>{formatRupiah(reportBalance)}</h2>
              <p>{reportBalance >= 0 ? "Surplus" : "Defisit"}</p>
            </div>
          </div>

          <h3>
            Rincian Transaksi {months[Number(reportMonth) - 1]} {reportYear}
          </h3>

          {reportTransactions.length === 0 ? (
            <p>Belum ada transaksi pada bulan ini.</p>
          ) : (
            <div className="transaction-list">
              {reportTransactions.map((item) => (
                <div className="transaction-item" key={item.id}>
                  <div>
                    <h3>{item.description}</h3>
                    <p>
                      {item.category} • {item.date}
                    </p>
                  </div>

                  <strong
                    className={item.type === "income" ? "income" : "expense"}
                  >
                    {item.type === "income" ? "+" : "-"}
                    {formatRupiah(item.amount)}
                  </strong>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
