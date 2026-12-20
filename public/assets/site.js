const header = document.querySelector(".site-header");
const navigation = header?.querySelector(".site-nav");

if (header && navigation) {
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "site-menu-toggle";
  navigation.id = "site-navigation";
  toggle.setAttribute("aria-controls", navigation.id);

  const setOpen = (open) => {
    header.toggleAttribute("data-menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Sulje valikko" : "Valikko";
  };

  setOpen(false);
  header.insertBefore(toggle, navigation);
  header.setAttribute("data-menu-ready", "");
  toggle.addEventListener("click", () => setOpen(!header.hasAttribute("data-menu-open")));
  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.hasAttribute("data-menu-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

if (document.querySelector("main") && document.querySelector('link[rel="canonical"]')) import("/assets/trip.mjs");

// Only count deliberate outbound actions. No URL parameters, form values or identifiers.
function countPartner(event) {
  if (!event.isTrusted || event.defaultPrevented || (event.type === "auxclick" && event.button !== 1)) return;
  const link = event.target.closest?.('a[rel~="sponsored"]');
  if (!link || navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;
  const names = /Interhome|Expedia|Tiqets|Kiwitaxi|Radical Storage|EconomyBookings|Campcation|Peruutetut Lennot|Auto Europe|BikesBooking|WeGoTrip|Kiwi\.com/;
  const partner = link.textContent.match(names)?.[0];
  const page = document.querySelector('link[rel="canonical"]')?.href;
  if (!partner || !page) return;
  fetch("/mittaus/linkki", {
    method:"POST", credentials:"omit", keepalive:true, referrerPolicy:"no-referrer",
    body:new URL(page).pathname + "|" + partner
  }).catch(()=>{});
}
document.addEventListener("click", countPartner);
document.addEventListener("auxclick", countPartner);
