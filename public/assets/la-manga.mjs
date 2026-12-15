const beach = document.querySelector("#lm-beach");
const points = document.querySelectorAll("[data-lm-point]");
function showPoint() {
  points.forEach((point, index) => {
    point.hidden = index !== beach.selectedIndex;
  });
}
showPoint();
beach.labels[0].hidden = false;
beach.addEventListener("change", showPoint);
window.addEventListener("pageshow", showPoint);
