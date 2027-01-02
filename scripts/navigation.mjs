export const groups = [
  ["Kohteet", [
    ["/kohteet/", "Kaikki kohteet kartalla"],
    ["/minne-espanjaan/#valitsin", "Kohdevalitsin"],
    ["/espanja-ilman-autoa/", "Espanjaan ilman autoa"]
  ]],
  ["Vertaa", [
    ["/", "Vertaa kohteita"],
    ["/artikkelit/#kohdevertailut", "Kohdeparien vertailut"]
  ]],
  ["Milloin matkaan?", [
    ["/artikkelit/milloin-espanjaan/", "Sää eri kuukausina"],
    ["/artikkelit/#talvikuukaudet", "Kuukausioppaat"],
    ["/lomaviikon-saa/", "Lomaviikon sää"],
    ["/meriveden-lampotila-espanjassa/", "Meriveden lämpötila"]
  ]],
  ["Hinnat", [
    ["/budjetti/", "Laske matkabudjetti"],
    ["/espanjan-halvimmat-lomakohteet/", "Vertaa hotellihintoja"],
    ["/elinkustannukset/", "Elinkustannukset"],
    ["/vuokraus/", "Asunnon vuokraus"]
  ]],
  ["Oppaat", [
    ["/artikkelit/", "Kaikki matkaoppaat"],
    ["/artikkelit/#lentokentat", "Lentokenttäkuljetukset"],
    ["/talvehtiminen-espanjassa/", "Talvehtiminen Espanjassa"],
    ["/palvelut-ja-linkit/", "Palvelut ja linkit"]
  ]]
];

export function navigation(activeHref) {
  const links = groups.map(([title, items]) => {
    const list = items.map(([href, label]) =>
      `<a href="${href}"${href === activeHref ? ' aria-current="page"' : ""}>${label}</a>`
    ).join("");
    return `<details class="nav-group" name="main-nav"><summary>${title}</summary><div class="nav-list">${list}</div></details>`;
  }).join("");
  return `<nav class="site-nav" aria-label="Päänavigaatio">${links}<div class="trip-tools"><a href="/minne-espanjaan/#oma-matka">♡ Oma matka</a></div></nav>`;
}
