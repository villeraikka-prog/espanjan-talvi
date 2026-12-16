export function offer(url, partner, label, advice) {
  return `<div class="booking-choice"><p>${advice}</p><a href="${url.replaceAll("&", "&amp;")}" rel="sponsored"><span>Mainoslinkki · ${partner}</span><u>${label}</u></a></div>`;
}
