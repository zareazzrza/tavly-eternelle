"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function Gallery({ photos, alt }) {
  const [i, setI] = useState(null);
  const dialog = useRef(null);
  const touch = useRef(0);
  const step = (d) => setI((v) => (v + d + photos.length) % photos.length);
  useEffect(() => {
    const el = dialog.current;
    if (i !== null && !el.open) el.showModal();
    if (i === null && el.open) el.close();
    document.body.style.overflow = i === null ? "" : "hidden";
  }, [i]);
  const btn = "grid h-12 w-12 place-items-center rounded-full border border-white/30";
  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 md:gap-5">
        {photos.map((src, n) => (
          <button key={src} onClick={() => setI(n)} aria-label={`Buka foto ${n + 1}`} className="mb-3 block w-full overflow-hidden md:mb-5">
            <Image src={src} alt={`${alt}, foto ${n + 1}`} width={800} height={1000} sizes="(min-width:768px) 33vw, 50vw" className="h-auto w-full transition duration-700 hover:scale-[1.03]" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} onClose={() => setI(null)} aria-label="Galeri foto"
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-charcoal p-4 text-white">
        {i !== null && (
          <div className="flex h-full flex-col gap-4">
            <button className={btn + " self-end"} onClick={() => setI(null)} aria-label="Tutup"><X /></button>
            <div key={i} className="fade relative flex-1"><Image src={photos[i]} alt={`${alt}, foto ${i + 1}`} fill sizes="100vw" className="object-contain" /></div>
            <div className="flex items-center justify-between">
              <button className={btn} onClick={() => step(-1)} aria-label="Sebelumnya"><ChevronLeft /></button>
              <span className="text-sm">{i + 1} / {photos.length}</span>
              <button className={btn} onClick={() => step(1)} aria-label="Berikutnya"><ChevronRight /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
