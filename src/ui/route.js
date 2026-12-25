import { useEffect, useState } from "react";
const read = () => location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map((s) => { try { return decodeURIComponent(s); } catch { return s; } });
export function useRoute() {
  const [parts, set] = useState(read);
  useEffect(() => { const on = () => set(read()); window.addEventListener("hashchange", on); return () => window.removeEventListener("hashchange", on); }, []);
  return parts.length ? parts : ["hoje"];
}
export const to = (...parts) => "#/" + parts.map(encodeURIComponent).join("/");
export const go = (...parts) => { location.hash = to(...parts); };
