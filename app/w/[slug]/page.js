import { notFound } from "next/navigation";
import Wedding from "@/components/Wedding";
import { weddings } from "@/data/weddings";

export const generateStaticParams = () => Object.keys(weddings).map((slug) => ({ slug }));
export async function generateMetadata({ params }) {
  const d = weddings[(await params).slug];
  return d ? { title: `${d.partnerOne} & ${d.partnerTwo} | TAVLY`, description: `The wedding of ${d.partnerOne} & ${d.partnerTwo}, ${d.weddingDate}`, robots: { index: false } } : {};
}
export default async function Page({ params }) {
  const { slug } = await params;
  if (!weddings[slug]) notFound();
  return <Wedding slug={slug} d={weddings[slug]} />;
}
