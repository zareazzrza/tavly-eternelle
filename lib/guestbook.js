// Supabase bila env terisi; jika tidak, mode demo (tersimpan di perangkat ini saja).
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const isDemo = !url || !key;
const headers = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };

export async function listWishes(slug) {
  if (isDemo) return JSON.parse(localStorage.getItem("wishes:" + slug) || "[]");
  const r = await fetch(`${url}/rest/v1/wishes?slug=eq.${encodeURIComponent(slug)}&order=created_at.desc&limit=100`, { headers });
  if (!r.ok) throw new Error();
  return r.json();
}

export async function addWish(slug, name, message) {
  const wish = { slug, name, message };
  if (isDemo) {
    const saved = { ...wish, id: Date.now(), created_at: new Date().toISOString() };
    localStorage.setItem("wishes:" + slug, JSON.stringify([saved, ...(await listWishes(slug))]));
    return saved;
  }
  const r = await fetch(`${url}/rest/v1/wishes`, { method: "POST", headers: { ...headers, Prefer: "return=representation" }, body: JSON.stringify(wish) });
  if (!r.ok) throw new Error();
  return (await r.json())[0];
}
