// All calls go to /api/<service>. Vite proxies them in development; nginx will do it when hosted.
export async function fetchService(name) {
  const res = await fetch(`/api/${name}`);
  if (!res.ok) throw new Error(`${name} service returned HTTP ${res.status}`);
  return res.json();
}

export const rupees = n => "₹" + Number(n).toLocaleString("en-IN");
