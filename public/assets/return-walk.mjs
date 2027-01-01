const section = document.querySelector(".return-walk");
const controls = section.querySelector(".rw-settings");
const time = controls.querySelector("#rw-time");
const speed = controls.querySelector("#rw-speed");

function update() {
  for (const row of section.querySelectorAll("[data-metres]")) {
    const walk = Math.ceil(Number(row.dataset.metres) * 12 / (1000 * Number(speed.value))) * 5;
    const left = Number(time.value) - walk;
    const text = left > 0 ? `Tauoille jää ${left} min.`
      : left === 0 ? "Tauoille ei jää aikaa." : `Tarvitset vähintään ${-left} min lisää.`;
    row.querySelector("p").textContent = `Kävely noin ${walk} min. ${text}`;
    row.classList.toggle("rw-tight", left <= 0);
  }
}
// Open the selected trail before the browser scrolls to it.
for (const link of section.querySelectorAll('a[href^="#polku-"]')) {
  link.addEventListener("click", event => {
    if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      document.querySelector(link.hash).open = true;
    }
  });
}
controls.addEventListener("change", update);
window.addEventListener("pageshow", update);
update();
controls.hidden = false;
