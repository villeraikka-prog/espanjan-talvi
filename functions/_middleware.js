const LEGACY_HOST = "espanjan-talvi.pages.dev";
const PRIMARY_ORIGIN = "https://espanjaopas.fi";

export async function onRequest({ request, next }) {
  const source = new URL(request.url);
  if (source.hostname !== LEGACY_HOST) return next();

  const pathname = /^\/aluevertailu\/?$/.test(source.pathname) ? "/" : source.pathname;
  const destination = new URL(PRIMARY_ORIGIN);
  destination.pathname = pathname;
  destination.search = source.search;
  return Response.redirect(destination.toString(), 301);
}
