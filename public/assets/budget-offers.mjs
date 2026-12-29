import { hotelSearch } from "./hotel-search.mjs";
import { staySearch } from "./stay-search.mjs";

// Keep the network references stable. First-party counters use only the calculator.
export function budgetOffers(id, placement) {
  const quote = placement === "tarjous";
  const holiday = quote || placement === "lomamajoitus";
  if (!holiday && placement !== "budjetti") throw Error("Unknown calculator");
  const hotel = hotelSearch(id, (quote ? "eo-tarj-" : holiday ? "eo-loma-" : "eo-bud-") + id);
  const home = staySearch(id, (quote ? "tarj-" : holiday ? "loma-" : "budjetti-") + id);
  const offers = [];
  if (hotel) offers.push({partner:"Expedia", ...hotel});
  if (home) offers.push({partner:"Interhome", ...home});
  return holiday ? offers : offers.reverse();
}
