const options = document.querySelector(".walk-options");
const time = options.querySelector("#walk-time");
const speed = options.querySelector("#walk-speed");
const routes = document.querySelectorAll("[data-walk]");

function update() {
  for (const route of routes) {
    const minutes = Math.ceil(Number(route.dataset.walk) * 60 / (1000 * Number(speed.value) * 5)) * 5;
    const left = Number(time.value) - minutes;
    const note = left > 0 ? "Tauoille jää " + left + " min."
      : left === 0 ? "Tauoille ei jää aikaa." : "Tarvitset ainakin " + (-left) + " min lisää.";
    const output = route.querySelector(".walk-result");
    output.textContent = "Kävely noin " + minutes + " min. " + note;
    output.classList.toggle("walk-tight", left <= 0);
  }
}
options.addEventListener("change", update);
window.addEventListener("pageshow", update);
update();
options.hidden = false;
