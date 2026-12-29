import { redirect } from "next/navigation";
import { weddings } from "@/data/weddings";
export default function Home() { redirect("/w/" + Object.keys(weddings)[0]); }
