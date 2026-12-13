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
