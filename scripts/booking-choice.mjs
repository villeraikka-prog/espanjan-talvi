export function offer(url, partner, label, advice, {noReferrer=false,newTab=false}={}) {
  return `<div class="booking-choice"><p>${advice}</p><a href="${url.replaceAll("&", "&amp;")}" rel="sponsored"${newTab?' target="_blank"':""}${noReferrer?' referrerpolicy="no-referrer"':""}><span>Mainoslinkki · ${partner}</span><u>${label}${newTab?" ↗":""}</u></a></div>`;
}
