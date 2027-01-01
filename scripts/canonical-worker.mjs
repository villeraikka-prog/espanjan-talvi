import { calendarPath, calendarState, keys, statePrefix } from "../public/assets/calendar-state.mjs";
import pages, {events} from "./click-pages.mjs";

async function record(request, env, view = false) {
  const end = status => new Response(null,{status,headers:{
    "Cache-Control":"no-store", "X-Robots-Tag":"noindex"
  }});
  if (request.method !== "POST") return end(405);
  const h = request.headers;
  if (h.get("Origin") !== "https://espanjaopas.fi" || h.get("Sec-Fetch-Site") !== "same-origin") return end(403);
  if (h.get("DNT")==="1" || h.get("Sec-GPC")==="1") return end(204);
  // Ignore verified automated traffic when Cloudflare supplies that signal.
  // Never infer automation from country or device, or store request headers.
  if (request.cf?.botManagement?.verifiedBot === true ||
      /\b(?:prefetch|prerender)\b/i.test(h.get("Sec-Purpose") || h.get("Purpose") || "")) return end(204);
  const size = Number(h.get("Content-Length"));
  if (!size || size > 160 || !h.get("Content-Type")?.startsWith("text/plain")) return end(400);
  const body = await request.text();
  const fields = body.split("|");
  const [page,partner,slot] = fields;
  const legacy = fields.length === 2 && Object.hasOwn(pages,page) && pages[page].includes(partner);
  const event = fields.length === 3 && Object.hasOwn(events,body) && events[body];
  if (!legacy && !event) return end(400);
  if (view) {
    if (!event || partner === "internal") return end(400);
    const impression = env.CLICKS.prepare(
      "INSERT INTO link_views(day,page,partner,placement,hits) VALUES(date('now'),?,?,?,1) ON CONFLICT(day,page,partner,placement) DO UPDATE SET hits=hits+1"
    ).bind(page,partner,slot);
    const flags=h.get("X-Guide-View");
    const statements=[impression];
    const stage=(name,label)=>statements.push(env.CLICKS.prepare(
      "INSERT INTO link_events(day,page,partner,placement,category,section,hits) VALUES(date('now'),?,'internal',?,'vaihe',?,1) ON CONFLICT(day,page,partner,placement,category,section) DO UPDATE SET hits=hits+1"
    ).bind(page,"stage-"+name,label));
    if(flags==="1"||flags==="3")stage("offer","Mainoslinkki näkyvissä");
    if((flags==="2"||flags==="3") && ["Expedia","Interhome"].includes(partner))stage("stay","Majoitushaku näkyvissä");
    if(statements.length>1)await env.CLICKS.batch(statements);
    else await impression.run();
    return end(204);
  }
  const total = () => env.CLICKS.prepare(
    "INSERT INTO clicks(day,page,partner,hits) VALUES(date('now'),?,?,1) ON CONFLICT(day,page,partner) DO UPDATE SET hits=hits+1"
  ).bind(page,partner);
  if (legacy) {
    await total().run();
  } else {
    const detail = env.CLICKS.prepare(
      "INSERT INTO link_events(day,page,partner,placement,category,section,hits) VALUES(date('now'),?,?,?,?,?,1) ON CONFLICT(day,page,partner,placement,category,section) DO UPDATE SET hits=hits+1"
    ).bind(page,partner,slot,...event);
    if (partner === "internal") await detail.run();
    else {
      const statements = [total(),detail];
      // Subset of the detail above, never a second paid click. Values come from
      // validated placements only. No page-load ID or visitor ID is transmitted.
      const visibility=h.get("X-Offer-Seen");
      if(h.get("X-Placement-Open")==="1" && (visibility==="0" || visibility==="1")){
        statements.push(env.CLICKS.prepare(
          "INSERT INTO link_events(day,page,partner,placement,category,section,hits) VALUES(date('now'),?,'internal',?,?,?,1) ON CONFLICT(day,page,partner,placement,category,section) DO UPDATE SET hits=hits+1"
        ).bind(page,visibility==="1"?"first-seen":"first-unconfirmed",partner,slot));
      }
      if (h.get("X-Guide-Open")==="1") {
        statements.push(env.CLICKS.prepare(
          "INSERT INTO link_events(day,page,partner,placement,category,section,hits) VALUES(date('now'),?,'internal','stage-outbound','vaihe','Ensimmäinen kumppaniklikkaus',1) ON CONFLICT(day,page,partner,placement,category,section) DO UPDATE SET hits=hits+1"
        ).bind(page));
        // A missing header from older clients is unknown, never a negative.
        const seen=h.get("X-Offer-Seen");
        if (seen==="1" || seen==="0") {
          statements.push(env.CLICKS.prepare(
            "INSERT INTO link_events(day,page,partner,placement,category,section,hits) VALUES(date('now'),?,'internal',?,'vaihe',?,1) ON CONFLICT(day,page,partner,placement,category,section) DO UPDATE SET hits=hits+1"
          ).bind(page,seen==="1"?"stage-open-seen":"stage-open-unseen",
            seen==="1"?"Avattu näytön jälkeen":"Avattu ilman vahvistettua näyttöä"));
        }
      }
      await env.CLICKS.batch(statements);
    }
  }
  return end(204);
}

// Keep the interactive search state in the fragment, outside the document URL.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/mittaus/nakyma") return record(request, env, true);
    if (url.pathname === "/mittaus/linkki") return record(request, env);
    if (url.pathname === calendarPath && ["GET","HEAD"].includes(request.method)) {
      const state=calendarState(url.searchParams);
      if (state.size) {
        for (const key of keys) url.searchParams.delete(key);
        url.hash=statePrefix+state;
        return Response.redirect(url.href,301);
      }
    }
    if (url.pathname === "/meriveden-lampotila-espanjassa/" && ["GET","HEAD"].includes(request.method)) {
      const params = url.searchParams;
      const month = Number(params.get("kuukausi"));
      const place = params.get("kohde");
      const state = [];
      if (Number.isInteger(month) && month >= 1 && month <= 12) state.push(month);
      if (place && /^[a-z][a-z-]{0,60}$/.test(place)) state.push(place);
      if (state.length) {
        params.delete("kuukausi");
        params.delete("kohde");
        url.hash = "haku-" + state.join("-");
        return Response.redirect(url.href,301);
      }
    }
    return env.ASSETS.fetch(request);
  },
};
