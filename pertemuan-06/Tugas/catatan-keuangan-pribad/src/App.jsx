
import { useEffect, useMemo, useState } from "react";
import "./App.css";

const STORAGE_KEY = "dompetku-transactions";

const categories = {
  income: [
    "Uang Saku",
    "Gaji",
    "Beasiswa",
    "Hadiah",
    "Usaha",
    "Lainnya",
  ],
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
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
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
  if (!item || typeof item !== "object") return false;

  if (
    typeof item.id !== "string" ||
    item.id.trim() === ""
  ) {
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

  if (
    !categories[item.type].includes(item.category)
  ) {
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

  if (!isValidDate(item.date)) {
    return false;
  }

  return true;
};

const loadTransactions = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) return [];

    const validTransactions = parsed.filter(
      validateTransaction
    );

    const uniqueTransactions = [];
    const usedIds = new Set();

    validTransactions.forEach((item) => {
      if (!usedIds.has(item.id)) {
        usedIds.add(item.id);
        uniqueTransactions.push(item);
      }
    });

    return uniqueTransactions;
  } catch {
    return [];
  }
};

function App() {
  const [transactions, setTransactions] = useState(
    loadTransactions
  );

  const [form, setForm] = useState(createInitialForm);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterMonth, setFilterMonth] = useState("all");
  const [filterYear, setFilterYear] = useState("all");

  const today = new Date();

  const [reportMonth, setReportMonth] = useState(
    String(today.getMonth() + 1)
  );

  const [reportYear, setReportYear] = useState(
    String(today.getFullYear())
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(transactions)
      );
    } catch (error) {
      console.error("Gagal menyimpan transaksi:", error);
      alert(
        "Data gagal disimpan. Periksa kapasitas penyimpanan browser."
      );
    }
  }, [transactions]);

  // Ringkasan seluruh transaksi
  const totalIncome = useMemo(
    () =>
      transactions
        .filter((item) => item.type === "income")
        .reduce((total, item) => total + item.amount, 0),
    [transactions]
  );

  const totalExpense = useMemo(
    () =>
      transactions
        .filter((item) => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0),
    [transactions]
  );

  const balance = totalIncome - totalExpense;

  const availableYears = useMemo(
    () =>
      [
        ...new Set(
          transactions.map((item) => item.date.slice(0, 4))
        ),
      ].sort((a, b) => Number(b) - Number(a)),
    [transactions]
  );

  // Filter transaksi
  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const keyword = search.trim().toLowerCase();

      const matchesSearch =
        item.description.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword);

      const matchesType =
        filterType === "all" || item.type === filterType;

      const matchesCategory =
        filterCategory === "all" ||
        item.category === filterCategory;

      const matchesMonth =
        filterMonth === "all" ||
        Number(item.date.slice(5, 7)) === Number(filterMonth);

      const matchesYear =
        filterYear === "all" ||
        item.date.slice(0, 4) === filterYear;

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

  // Ringkasan transaksi berdasarkan hasil filter
  const filteredIncome = filteredTransactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const filteredExpense = filteredTransactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const filteredBalance = filteredIncome - filteredExpense;

  // Laporan bulanan
  const reportTransactions = transactions.filter((item) => {
    return (
      Number(item.date.slice(5, 7)) === Number(reportMonth) &&
      item.date.slice(0, 4) === reportYear
    );
  });

  const reportIncome = reportTransactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const reportExpense = reportTransactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const reportBalance = reportIncome - reportExpense;

  const reportYears = [
    ...new Set([
      String(today.getFullYear()),
      ...availableYears,
    ]),
  ].sort((a, b) => Number(b) - Number(a));

  // Mengubah data form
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

  // Menambah dan mengedit transaksi
  const handleSubmit = (e) => {
    e.preventDefault();

    const description = form.description.trim();
    const amount = Number(form.amount);

    if (description.length < 3 || description.length > 60) {
      alert("Deskripsi harus terdiri dari 3 sampai 60 karakter.");
      return;
    }

    if (!["income", "expense"].includes(form.type)) {
      alert("Jenis transaksi tidak valid.");
      return;
    }

    if (!categories[form.type].includes(form.category)) {
      alert("Kategori tidak sesuai dengan jenis transaksi.");
      return;
    }

    if (
      !Number.isFinite(amount) ||
      amount <= 0 ||
      amount > 1000000000
    ) {
      alert(
        "Nominal harus lebih dari 0 dan maksimal Rp1.000.000.000."
      );
      return;
    }

    if (!isValidDate(form.date)) {
      alert("Tanggal transaksi tidak valid.");
      return;
    }

    const transactionData = {
      type: form.type,
      description,
      category: form.category,
      amount,
      date: form.date,
    };

    if (editingId) {
      setTransactions((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? { ...item, ...transactionData }
            : item
        )
      );

      setEditingId(null);
    } else {
      const newTransaction = {
        id: crypto.randomUUID(),
        ...transactionData,
      };

      setTransactions((previous) => [
        newTransaction,
        ...previous,
      ]);
    }

    setForm(createInitialForm());
  };

  // Mengedit transaksi
  const handleEdit = (item) => {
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

  // Menghapus transaksi
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Apakah Anda yakin ingin menghapus transaksi ini?"
    );

    if (!confirmed) return;

    setTransactions((previous) =>
      previous.filter((item) => item.id !== id)
    );

    if (editingId === id) {
      setEditingId(null);
      setForm(createInitialForm());
    }
  };

  // Membatalkan proses edit
  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(createInitialForm());
  };

  // Mengatur ulang filter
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
          <p>
            Kelola pemasukan dan pengeluaran pribadi Anda.
          </p>
        </header>

        {/* Ringkasan seluruh transaksi */}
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

        {/* Form transaksi */}
        <section className="form-section" id="transaksi">
          <h2>
            {editingId ? "Edit Transaksi" : "Tambah Transaksi"}
          </h2>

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
              {editingId
                ? "Simpan Perubahan"
                : "Tambah Transaksi"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
              >
                Batal Edit
              </button>
            )}
          </form>
        </section>

        {/* Riwayat dan filter transaksi */}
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
              <label htmlFor="filterType">
                Jenis Transaksi
              </label>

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
                onChange={(e) =>
                  setFilterCategory(e.target.value)
                }
              >
                <option value="all">Semua Kategori</option>

                {(filterType === "all"
                  ? [...categories.income, ...categories.expense]
                  : categories[filterType]
                )
                  .filter(
                    (category, index, array) =>
                      array.indexOf(category) === index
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
            Menampilkan {filteredTransactions.length} dari{" "}
            {transactions.length} transaksi
          </p>

          {/* Ringkasan hasil filter */}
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
                <div
                  className="transaction-item"
                  key={item.id}
                >
                  <div>
                    <h3>{item.description}</h3>

                    <p>
                      {item.category} • {item.date}
                    </p>
                  </div>

                  <div className="transaction-actions">
                    <strong
                      className={
                        item.type === "income"
                          ? "income"
                          : "expense"
                      }
                    >
                      {item.type === "income" ? "+" : "-"}
                      {formatRupiah(item.amount)}
                    </strong>

                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Laporan bulanan */}
        <section className="report-section" id="laporan">
          <h2>Laporan Keuangan Bulanan</h2>

          <p>
            Ringkasan pemasukan dan pengeluaran berdasarkan
            bulan dan tahun yang dipilih.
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

              <p>
                {reportBalance >= 0 ? "Surplus" : "Defisit"}
              </p>
            </div>
          </div>

          <h3>
            Rincian Transaksi {months[Number(reportMonth) - 1]}{" "}
            {reportYear}
          </h3>

          {reportTransactions.length === 0 ? (
            <p>Belum ada transaksi pada bulan ini.</p>
          ) : (
            <div className="transaction-list">
              {reportTransactions.map((item) => (
                <div
                  className="transaction-item"
                  key={item.id}
                >
                  <div>
                    <h3>{item.description}</h3>

                    <p>
                      {item.category} • {item.date}
                    </p>
                  </div>

                  <strong
                    className={
                      item.type === "income"
                        ? "income"
                        : "expense"
                    }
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
