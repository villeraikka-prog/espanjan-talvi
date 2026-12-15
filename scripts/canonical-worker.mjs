// Keep the interactive search state in the fragment, outside the document URL.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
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
