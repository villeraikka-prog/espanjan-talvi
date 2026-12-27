export function offer(url, partner, label, advice, {noReferrer=false}={}) {
  return `<div class="booking-choice"><p>${advice}</p><a href="${url.replaceAll("&", "&amp;")}" rel="sponsored"${noReferrer?' referrerpolicy="no-referrer"':""}><span>Mainoslinkki · ${partner}</span><u>${label}</u></a></div>`;
}
