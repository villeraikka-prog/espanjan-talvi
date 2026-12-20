import { staySearch } from "../public/assets/stay-search.mjs";

export function renderInterhomeLink(destination, reference) {
  const search = staySearch(destination, reference);
  if (!search) return "";
  const { label } = search;
  const url = search.href.replaceAll("&", "&amp;");
  return `<a href="${url}" rel="sponsored">Mainoslinkki · Interhome · ${label}</a>`;
}
