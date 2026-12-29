"use client";
import { useEffect, useState } from "react";
import { addWish, isDemo, listWishes } from "@/lib/guestbook";

export default function Guestbook({ slug }) {
  const [list, setList] = useState(null);
  const [f, setF] = useState({ name: "", message: "", web: "" });
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState({ text: "" });
  useEffect(() => {
    listWishes(slug).then(setList).catch(() => { setList([]); setNote({ error: true, text: "Ucapan belum bisa dimuat. Muat ulang halaman." }); });
  }, [slug]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const fail = (text) => setNote({ error: true, text });

  async function send(e) {
    e.preventDefault();
    const name = f.name.trim(), message = f.message.trim();
    if (f.web || busy) return;
    if (!name || !message) return fail("Isi nama dan pesanmu.");
    if (list?.some((w) => w.name === name && w.message === message)) return fail("Ucapan ini sudah terkirim.");
    try {
      if (Date.now() - Number(localStorage.getItem("sentAt")) < 30000) return fail("Tunggu 30 detik sebelum mengirim lagi.");
    } catch {}
    setBusy(true);
    setNote({ text: "" });
    try {
      const w = await addWish(slug, name, message);
      setList((l) => [w, ...(l || [])]);
      setF({ name: "", message: "", web: "" });
      setNote({ text: "Ucapanmu terkirim. Terima kasih." });
      localStorage.setItem("sentAt", Date.now());
    } catch {
      fail("Ucapan gagal terkirim. Periksa koneksi lalu coba lagi.");
    }
    setBusy(false);
  }

  const field = "mt-2 w-full border-b border-taupe/40 bg-transparent py-3 text-base outline-none focus:border-charcoal";
  return (
    <>
      <form onSubmit={send} className="space-y-6">
        <label className="block text-sm">Nama<input className={field} value={f.name} onChange={set("name")} maxLength={60} required /></label>
        <label className="block text-sm">Pesan dan doa<textarea className={field} rows={4} value={f.message} onChange={set("message")} maxLength={300} required /></label>
        <p className="text-right text-xs text-taupe">{f.message.length}/300</p>
        <input tabIndex={-1} aria-hidden="true" autoComplete="off" value={f.web} onChange={set("web")} className="hidden" />
        <button disabled={busy || !list} className="btn w-full disabled:opacity-50">{busy ? "Mengirim…" : "Send Message"}</button>
        <p role="status" className={`text-sm ${note.error ? "text-red-800" : "text-taupe"}`}>{note.text}</p>
        {isDemo && <p className="text-xs text-taupe">Mode demo: ucapan hanya tersimpan di perangkat ini.</p>}
      </form>
      <ul className="mt-12 divide-y divide-champagne">
        {!list && <li className="py-4 text-taupe">Memuat ucapan…</li>}
        {list?.length === 0 && <li className="py-4 text-taupe">Belum ada ucapan. Jadilah yang pertama.</li>}
        {list?.map((w) => (
          <li key={w.id} className="break-words py-6">
            <p className="whitespace-pre-line font-name text-xl">{w.message}</p>
            <p className="mt-2 text-xs text-taupe">{w.name}, {new Date(w.created_at).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
