import Image from "next/image";
import { ArrowDown, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import Gallery from "./Gallery";
import Guestbook from "./Guestbook";

const H = ({ children }) => <h2 className="mb-10 font-head text-4xl leading-tight md:text-6xl">{children}</h2>;
const wrap = "mx-auto max-w-5xl px-6 py-24 md:py-36";

export default function Wedding({ slug, d }) {
  const names = `${d.partnerOne} & ${d.partnerTwo}`;
  return (
    <main>
      <header className="fade mx-auto flex min-h-svh max-w-5xl flex-col items-center px-6 py-8 text-center">
        <p className="font-head text-sm tracking-[.4em]">TAVLY</p>
        <p className="mt-10 text-xs tracking-[.3em] text-taupe">THE WEDDING OF</p>
        <h1 className="mt-4 font-name text-6xl leading-[.95] md:text-8xl">{d.partnerOne}<span className="block text-3xl text-taupe md:text-4xl">&amp;</span>{d.partnerTwo}</h1>
        <p className="mt-5">{d.weddingDate}</p>
        <div className="relative mt-8 aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-full border border-champagne">
          <Image src={d.heroImage} alt={`Foto prewedding ${names}`} fill priority sizes="(min-width:768px) 448px, 90vw" className="object-cover" />
        </div>
        <p className="mt-8 font-name text-3xl italic">Our Forever Begins</p>
        <a href="#story" className="btn mt-6">Explore Our Memories <ArrowDown size={16} /></a>
      </header>

      <section id="story" className={wrap}>
        <Reveal className="grid items-start gap-12 md:grid-cols-[1.2fr_1fr]">
          <div><H>How It All Began.</H>
            <p className="max-w-prose whitespace-pre-line font-name text-2xl leading-relaxed">{d.story}</p></div>
          <Image src={d.storyImage} alt={`Momen ${names}`} width={800} height={1000} className="ml-auto h-auto w-4/5 md:mt-24 md:w-full" />
        </Reveal>
      </section>

      {d.showDetails && (
        <section id="details" className="bg-beige">
          <Reveal className={wrap + " text-center"}>
            <H>{names}</H>
            <dl className="mx-auto max-w-md divide-y divide-champagne border-y border-champagne">
              {[["Tanggal", d.weddingDate], ["Waktu", d.time], ["Lokasi", [d.venue, d.location].filter(Boolean).join(", ")]].filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-5"><dt className="text-taupe">{k}</dt><dd className="text-right">{v}</dd></div>
              ))}
            </dl>
            {d.mapsUrl && <a href={d.mapsUrl} target="_blank" rel="noreferrer" className="btn mt-10"><MapPin size={16} />Buka Google Maps</a>}
          </Reveal>
        </section>
      )}

      <section id="gallery" className={wrap}>
        <Reveal><H>Moments to Remember.</H></Reveal>
        <Gallery photos={d.gallery} alt={names} />
      </section>

      <section id="note" className="bg-charcoal text-center text-ivory">
        <Reveal className={wrap}>
          <H>A Note for You.</H>
          <p className="mx-auto max-w-2xl font-name text-2xl leading-relaxed md:text-3xl">{d.thankYouMessage}</p>
          <p className="mt-12 text-champagne">With Love</p>
          <p className="mt-2 font-name text-4xl italic">{names}</p>
        </Reveal>
      </section>

      <section id="wishes" className="mx-auto max-w-xl px-6 py-24">
        <H>Leave Your Wishes.</H>
        <Guestbook slug={slug} />
      </section>

      <footer className="border-t border-champagne px-6 py-12 text-center">
        <p className="font-head tracking-[.4em]">TAVLY</p>
        <p className="mt-3 font-name text-xl italic">Memories, Made Tangible.</p>
        <p className="mt-4 text-xs text-taupe">© {new Date().getFullYear()} TAVLY</p>
      </footer>
    </main>
  );
}
