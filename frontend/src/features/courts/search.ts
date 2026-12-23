import type { Court } from "./mock";

/** Bỏ dấu để "tan binh" khớp "Tân Bình". */
const plain = (text: string) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/đ/gi, "d").toLowerCase();

export function searchCourts(courts: Court[], query: string) {
  const needle = plain(query.trim());
  return courts.filter((court) => plain(`${court.name} ${court.address} ${court.district}`).includes(needle));
}
