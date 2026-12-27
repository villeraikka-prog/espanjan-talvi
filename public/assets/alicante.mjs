// The same links also work as anchors when scripting is disabled.
const atlas = document.querySelector(".alc-atlas");
const links = [...atlas.querySelectorAll("nav a")];
const areas = [...atlas.querySelectorAll("article")];
const byHash = hash => links.findIndex(link => link.hash === hash);
function select(index, focus = false) {
  areas.forEach((area, i) => {
    area.hidden = index !== i;
    if (i===index) links[i].setAttribute("aria-current","true");
    else links[i].removeAttribute("aria-current");
  });
  if (focus) links[index].focus({preventScroll:true});
}
function fromLocation() {
  const index = byHash(location.hash);
  if (index >= 0 || location.hash==="#majoitusalueet") {
    select(Math.max(0,index));
    atlas.scrollIntoView({block:"start",behavior:"instant"});
  }
}
select(Math.max(0, byHash(location.hash)));
atlas.addEventListener("click", event => {
  const link=event.target.closest("a");
  if (!link || event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const index=byHash(link.hash);
  if (index < 0) return;
  event.preventDefault();
  select(index,true);
  history.replaceState(history.state,"",link.hash);
  if (atlas.getBoundingClientRect().top < 0) atlas.scrollIntoView({block:"start",behavior:"instant"});
});
window.addEventListener("hashchange",fromLocation);
if (byHash(location.hash)>0) fromLocation();
