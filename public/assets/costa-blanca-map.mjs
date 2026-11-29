const map = document.querySelector("[data-coast-map]");

if (map) {
  const switcher = map.querySelector(".coast-map-views");
  const buttons = [...switcher.querySelectorAll("button")];
  const panels = [...map.querySelectorAll("[data-map-panel]")];

  function showPanel(active) {
    for (const panel of panels) panel.hidden = panel !== active;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.getAttribute("aria-controls") === active.id));
    }
  }

  function showPlace(panel, active) {
    for (const card of panel.querySelectorAll("[data-map-place]")) card.hidden = card !== active;
    for (const link of panel.querySelectorAll("[data-map-select]")) {
      if (link.hash === "#" + active.id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }

  function showFromHash() {
    const target = document.getElementById(location.hash.slice(1));
    const activePanel = target?.closest("[data-map-panel]");
    if (panels.includes(activePanel)) {
      const needsScroll = activePanel.hidden || target.hidden;
      showPanel(activePanel);
      if (target.hasAttribute("data-map-place")) showPlace(activePanel, target);
      if (needsScroll) target.scrollIntoView({ block: "start" });
    } else if (location.hash === "#kartta" || !location.hash) {
      showPanel(panels[0]);
    }
  }

  for (const panel of panels) {
    panel.querySelector(".coast-map-names").hidden = false;
    showPlace(panel, panel.querySelector("[data-map-place]"));
  }
  showPanel(panels[0]);
  showFromHash();
  switcher.hidden = false;
  window.addEventListener("hashchange", showFromHash);

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      showPanel(panel);
      history.replaceState(history.state, "", "#" + panel.id);
    });
  }

  map.addEventListener("click", (event) => {
    const link = event.target.closest("[data-map-select]");
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const panel = link.closest("[data-map-panel]");
    const place = document.getElementById(link.hash.slice(1));
    if (!panel.contains(place)) return;
    event.preventDefault();
    showPlace(panel, place);
    history.replaceState(history.state, "", link.hash);
    place.focus({ preventScroll: true });
    const top = place.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight - 90) place.scrollIntoView({ block: "start" });
  });
}
