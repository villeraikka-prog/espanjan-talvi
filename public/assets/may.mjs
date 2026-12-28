const city = document.querySelector("#mw-place");
if (city && !city.closest("[hidden]")) {
  for (const link of document.querySelectorAll("[data-may-city]")) {
    link.href = "#mw-place";
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      city.value = link.dataset.mayCity;
      city.dispatchEvent(new Event("change", { bubbles:true }));
      city.focus({preventScroll:true});
    });
  }
}
