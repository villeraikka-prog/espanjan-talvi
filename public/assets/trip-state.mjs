// Only travel choices belong here. Rental offers and budget figures never enter this store.
const key = "espanjaopas.trip.v1";
const extra = "espanjaopas.saved.v1";
const read = (store, name) => {
  try { return JSON.parse(window[store].getItem(name)) || {}; }
  catch { return {}; }
};
const validMonth = m => Number.isInteger(m) && m >= 1 && m <= 12;
const validIds = ids => Array.isArray(ids)
  ? [...new Set(ids.filter(id => typeof id === "string" && /^[a-z-]+$/.test(id)))].slice(0, 24) : [];
import {readJourney} from "./journey.mjs";
function stayOptions(mode) {
  if (mode?.matka === "loma" && /^[1-9]$|^1[0-9]$|^2[0-8]$/.test(mode.yot)) return {matka:"loma",yot:String(mode.yot)};
  if (mode?.matka === "pitka" && /^[1-6]$/.test(mode.kk) && ["40","60"].includes(mode.ala))
    return {matka:"pitka",kk:String(mode.kk),ala:mode.ala};
  return null;
}
const last = read("sessionStorage", key);
const journey=readJourney();
if(journey && !Object.keys(last).length){
  Object.assign(last,{month:journey.month,preferences:journey.preferences,favorites:journey.favorites,duration:({7:"week",14:"fortnight",30:"1",60:"2",90:"3"})[journey.days]});
}
const saved = read("localStorage", extra);
const queryMonth = typeof location !== "undefined" ? Number(new URLSearchParams(location.search).get("kuukausi")) : 0;
const fallback = validMonth(last.month) ? last.month : saved.month;
export const trip = {
  month: validMonth(queryMonth) ? queryMonth : validMonth(fallback) ? fallback : null,
  duration: typeof last.duration === "string" ? last.duration : "week",
  remember: saved.enabled === true,
  favorites: validIds(saved.enabled === true ? saved.favorites : last.favorites),
  stay: stayOptions(last.stay),
  comparison: validIds(last.comparison).slice(0, 4),
  preferences: last.preferences && typeof last.preferences === "object" ? last.preferences : {},
};
export function saveTrip({ forgetDevice = false } = {}) {
  let tab = true;
  try {
    sessionStorage.setItem(key, JSON.stringify({
      month: trip.month, duration: trip.duration, comparison: trip.comparison, stay: trip.stay,
      favorites: trip.favorites, preferences: trip.preferences,
    }));
  } catch { tab = false; }
  let persistent = true;
  try {
    if (trip.remember) localStorage.setItem(extra, JSON.stringify({ enabled: true, favorites: trip.favorites, month: trip.month }));
    else if (forgetDevice) localStorage.removeItem(extra);
  } catch { persistent = false; }
  document.dispatchEvent(new CustomEvent("travel:state", { detail: { tab, persistent } }));
  return { tab, persistent };
}

export function changeMonth(value) {
  const m = Number(value);
  if (!validMonth(m)) return;
  trip.month = m;
  saveTrip();
}

export function rememberComparison(ids, month, mode) {
  trip.stay = stayOptions(mode);
  if (validMonth(Number(month))) trip.month = Number(month);
  trip.comparison = validIds(ids).slice(0, 4);
  saveTrip();
}

export function compareLink(ids, month, mode) {
  const options = new URLSearchParams(stayOptions(mode) || {}).toString();
  return `/?kuukausi=${month}&kohteet=${ids.slice(0, 4).join(",")}${options ? "&"+options : ""}#comparison-results`;
}

export function refreshTrip() {
  const local = read("localStorage", extra);
  const recent = read("sessionStorage", key);
  trip.remember = local.enabled === true;
  trip.favorites = validIds(trip.remember ? local.favorites : recent.favorites);
  trip.stay = stayOptions(recent.stay);
  trip.comparison = validIds(recent.comparison).slice(0, 4);
  trip.month = validMonth(recent.month) ? recent.month : validMonth(local.month) ? local.month : null;
  trip.duration = recent.duration || "week";
  trip.preferences = recent.preferences || {};
}

if (typeof window !== "undefined") {
  if (validMonth(queryMonth)) changeMonth(queryMonth);
  // A second tab can withdraw consent while this one is still open.
  window.addEventListener("storage", event => {
    if (event.key !== extra && event.key !== null) return;
    if (event.newValue !== null || !trip.remember) return;
    trip.remember = false;
    document.dispatchEvent(new CustomEvent("travel:forget"));
  });
}
