"use client";
import { useEffect, useState } from "react";
const emptyForm = { title: "", genre: "", year: "", rating: "" };
export default function WatchlistClient() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  async function loadItems() {
    setLoading(true);
    try {
      const res = await fetch("/api/watchlist");
      const json = await res.json();
      if (!res.ok) throw new Error(json.pesan || "Gagal memuat data.");
      setItems(json.data || []);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadItems();
  }, []);
  function changeField(e) {
    setForm((old) => ({ ...old, [e.target.name]: e.target.value }));
  }
  async function submitForm(e) {
    e.preventDefault();
    setMessage("");
    setBusy(true);
    try {
      const payload = {
        title: form.title,
        genre: form.genre,
        year: Number(form.year),
        rating: form.rating === "" ? null : Number(form.rating),
      };
      const res = await fetch(
        editingId ? `/api/watchlist/${editingId}` : "/api/watchlist",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const json = await res.json();
      setMessage(json.pesan || "Permintaan selesai.");
      if (res.ok) {
        setForm(emptyForm);
        setEditingId(null);
        await loadItems();
      }
    } catch {
      setMessage("Tidak dapat menghubungi API watchlist.");
    } finally {
      setBusy(false);
    }
  }
  function startEdit(item) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      genre: item.genre,
      year: String(item.year),
      rating: item.rating ?? "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function deleteItem(id) {
    if (!window.confirm("Hapus judul ini dari watchlist?")) return;
    const res = await fetch(`/api/watchlist/${id}`, { method: "DELETE" });
    const json = await res.json();
    setMessage(json.pesan || "Permintaan selesai.");
    if (res.ok) await loadItems();
  }
  async function updateStatus(item, status) {
    const res = await fetch(`/api/watchlist/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const json = await res.json();
    setMessage(json.pesan || "Status diperbarui.");
    if (res.ok) await loadItems();
  }
  return (
    <div className="watchlist-layout">
      <form className="form-panel" onSubmit={submitForm}>
        <span className="eyebrow">
          {editingId ? "EDIT KOLEKSI" : "KOLEKSI PRIBADI"}
        </span>
        <h2>{editingId ? "Ubah data judul" : "Tambah ke watchlist"}</h2>
        <label>
          Judul film
          <input
            name="title"
            value={form.title}
            onChange={changeField}
            placeholder="Contoh: Interstellar"
            required
          />
        </label>
        <label>
          Genre
          <input
            name="genre"
            value={form.genre}
            onChange={changeField}
            placeholder="Contoh: Sci-Fi, Drama"
            required
          />
        </label>
        <div className="form-row">
          <label>
            Tahun rilis
            <input
              name="year"
              type="number"
              min="1888"
              max={new Date().getFullYear() + 5}
              value={form.year}
              onChange={changeField}
              placeholder="2024"
              required
            />
          </label>
          <label>
            Rating (0–10)
            <input
              name="rating"
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={form.rating}
              onChange={changeField}
              placeholder="8.5"
            />
          </label>
        </div>
        <button
          className="btn btn-primary full-width"
          type="submit"
          disabled={busy}
        >
          {busy
            ? "Menyimpan..."
            : editingId
              ? "Simpan Perubahan"
              : "Tambah Judul"}
        </button>
        {editingId && (
          <button
            className="btn btn-secondary full-width cancel-btn"
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm(emptyForm);
            }}
          >
            Batal Edit
          </button>
        )}
        {message && (
          <p className="form-message" role="status">
            {message}
          </p>
        )}
      </form>
      <section className="list-panel">
        <div className="list-heading">
          <div>
            <span className="eyebrow">YOUR SAVED TITLES</span>
            <h2>Daftar tontonan</h2>
          </div>
          <span className="count-pill">{items.length} JUDUL</span>
        </div>
        {loading ? (
          <p className="muted">Memuat watchlist...</p>
        ) : items.length === 0 ? (
          <p className="empty-state">
            Belum ada judul. Tambahkan film melalui formulir.
          </p>
        ) : (
          <div className="watch-items">
            {items.map((item) => (
              <article className="watch-item" key={item.id}>
                <div className="watch-symbol">▶</div>
                <div className="watch-main">
                  <h3>{item.title}</h3>
                  <p>
                    {item.genre} · {item.year}{" "}
                    {item.rating !== null && item.rating !== undefined
                      ? `· ★ ${item.rating}`
                      : ""}
                  </p>
                  <select
                    aria-label={`Status ${item.title}`}
                    value={item.status}
                    onChange={(e) => updateStatus(item, e.target.value)}
                  >
                    <option>Belum Ditonton</option>
                    <option>Sedang Ditonton</option>
                    <option>Selesai</option>
                  </select>
                </div>
                <div className="item-actions">
                  <button type="button" onClick={() => startEdit(item)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    className="delete-action"
                    onClick={() => deleteItem(item.id)}
                  >
                    Hapus
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
