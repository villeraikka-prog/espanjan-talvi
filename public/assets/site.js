// Native navigation still handles keyboard, touch, opening a tab and copying a link.
// Interactive tools that have already set their own query take precedence.
function prepareLink(event) {
  const a = event.target.closest?.("a[data-trip-preset]");
  if (!a || a.origin !== location.origin || a.search) return;
  const preset = a.dataset.tripPreset;
  if (/^(?:kuukausi=(?:[1-9]|1[0-2])|kohde=[a-z-]+)$/.test(preset)) a.setAttribute("href", a.pathname + "?" + preset + a.hash);
}
for (const type of ["pointerover","focusin","contextmenu","click","auxclick","dragstart"])
  document.addEventListener(type, prepareLink, true);

const header = document.querySelector(".site-header");
const navigation = header?.querySelector(".site-nav");

if (header && navigation) {
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "site-menu-toggle";
  navigation.id = "site-navigation";
  toggle.setAttribute("aria-controls", navigation.id);

  const groups = [...navigation.querySelectorAll(".nav-group")];
  const exact = [...navigation.querySelectorAll(".nav-list a")].find(link =>
    link.pathname === location.pathname && !link.hash);
  const current = navigation.querySelector("[aria-current]");
  if (current && current !== exact) {
    if (exact) current.removeAttribute("aria-current");
    else current.setAttribute("aria-current", "location");
  }
  exact?.setAttribute("aria-current", "page");
  const closeGroups = except => {
    for (const group of groups) if (group !== except) group.open = false;
  };
  for (const group of groups) {
    group.querySelector("summary").addEventListener("keydown", event => {
      if (event.key !== "ArrowDown" || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      group.open = true;
      group.querySelector("a").focus();
    });
    group.addEventListener("toggle", () => { if (group.open) closeGroups(group); });
  }
  for (const event of ["click", "focusin"]) {
    document.addEventListener(event, e => closeGroups(e.target.closest(".nav-group")));
  }
  const setOpen = (open) => {
    if (!open) closeGroups();
    header.toggleAttribute("data-menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Sulje valikko" : "Valikko";
  };

  setOpen(false);
  header.insertBefore(toggle, navigation);
  header.setAttribute("data-menu-ready", "");
  toggle.addEventListener("click", () => setOpen(!header.hasAttribute("data-menu-open")));
  navigation.addEventListener("click", event => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("focusin", event => {
    if (header.hasAttribute("data-menu-open") && !header.contains(event.target)) setOpen(false);
  });
  document.addEventListener("click", event => {
    if (header.hasAttribute("data-menu-open") && !header.contains(event.target)) setOpen(false);
  });
  window.matchMedia("(max-width: 850px)").addEventListener("change", () => setOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const group = groups.find(item => item.open);
    if (group) {
      group.open = false;
      group.querySelector("summary").focus();
    } else if (header.hasAttribute("data-menu-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

if (document.querySelector("main") && document.querySelector('link[rel="canonical"]')) import("/assets/trip.mjs");

// Only send a canonical path, a partner and a fixed placement key. Never send form selections.
const qualifiedOffers = new Set();
const openedOffers = new Set();
function countPartner(event) {
  if (!event.isTrusted || event.defaultPrevented || (event.type === "auxclick" && event.button !== 1)) return;
  const link = event.target.closest?.('a[rel~="sponsored"], a[data-next]');
  const key = placementKey(link);
  if (key) {
    const headers={};
    if (!key.includes("|internal|") && !openedOffers.has(key)) {
      openedOffers.add(key);
      headers["X-Placement-Open"]="1";
      headers["X-Offer-Seen"]=qualifiedOffers.has(key) ? "1" : "0";
      if(firstStage("outbound"))headers["X-Guide-Open"]="1";
    }
    sendCount("/mittaus/linkki",key,headers);
  }
}
function placementKey(link) {
  if (!link || navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;
  const names = /Interhome|Expedia|Tiqets|Kiwitaxi|Radical Storage|EconomyBookings|Campcation|Peruutetut Lennot|Auto Europe|BikesBooking|WeGoTrip|Kiwi\.com/;
  const next = link.dataset.next;
  const partner = next ? "internal" : link.textContent.match(names)?.[0];
  const page = document.querySelector('link[rel="canonical"]')?.href;
  if (!partner || !page) return;
  const path = new URL(page).pathname;
  const params = new URL(link.href).searchParams;
  const slot = next || (link.closest("#fare-links") ? "tarjous" : link.closest("#loma-offers") ? "lomamajoitus" : path === "/budjetti/" && !link.closest("#lomabudjetti") ? "budjetti" :
    params.get("sub_id") || params.get("sid") || params.get("r") || "link");
  if (!/^[a-zA-Z0-9._-]{1,90}$/.test(slot)) return;
  return [path,partner,slot].join("|");
}
// One occurrence per page load. Never send selected areas, prices or dates.
const guideStages=new Set();
function firstStage(name) {
  if(guideStages.has(name))return false;
  guideStages.add(name);
  return true;
}
document.addEventListener("change",event=>{
  if(event.target.closest?.("#shore-controls"))guideAction(event,"shorechoice");
});
function guideAction(event,stage) {
  if(!event.isTrusted || navigator.doNotTrack==="1" || navigator.globalPrivacyControl)return;
  const canonical=document.querySelector('link[rel="canonical"]')?.href;
  if(canonical && firstStage(stage))sendCount("/mittaus/linkki",new URL(canonical).pathname+"|internal|stage-"+stage);
}
document.addEventListener("click",event=>{
  if(event.button!==0)return;
  if(event.target.closest("#end-send"))guideAction(event,"endbudget");
  if(event.target.closest("#loppuhinta nav a"))guideAction(event,"endsearch");
  if(event.target.closest("#shore-offer"))guideAction(event,"shoresearch");
  if(event.target.closest("#rt-search"))guideAction(event,"roundsearch");
  if(event.target.closest("#rt-budget"))guideAction(event,"roundbudget");
  if(event.target.closest('#room-search[href="#loma-majoitushaku"]'))guideAction(event,"room-search");
  if(event.target.closest('.jm a[data-jm-pin^="alue-"],.jx-options a[href^="#alue-"],.fit-cards a[href^="#alue-"],.fit-cards a[href^="#majoitus-"]')) guideAction(event,"area");
  if(event.target.closest('.jm a[href="#stay-pair-title"],.jx-options a[href="#aluehaut"],.fit-next a[href="#aluehaut"],.jx-trip a[href="#aluehaut"],.jx-cost a[href="#aluehaut"]')) guideAction(event,"prices");
});
document.addEventListener("change",event=>{
  if(event.target.matches('.fit-goals input:checked'))guideAction(event,"preferences");
});
document.addEventListener("input",event=>{
  if(event.target.closest("#rt-box input")&&!document.getElementById("rt-send").hidden)guideAction(event,"round");
  if(event.target.id==="room-price"&&event.target.value.trim()&&!document.getElementById("room-apply")?.hidden)guideAction(event,"room-quote");
  if(event.target.matches('#door-tool input,#door-tool select,#rt-box input,.air-clock input,.air-clock select,#ride-form input,#ride-form select,#fare-inputs input,#fare-inputs select,#ja-form input,#ja-form select,#rantamatkat input,#javea-menopaluu input,#javea-menopaluu select,#pair-tool input,#pair-tool select,#stay-form input,#kori-app input,#kori-app select,#loma-app input,#loma-app select') && event.target.value!=="")guideAction(event,"calculator");
});
  if(document.querySelector("#wk-tool")){
    document.addEventListener("change",e=>{
      if(e.target.matches("#kevat select,#kevat input[type=checkbox]"))guideAction(e,"season");
    });
    document.addEventListener("input",e=>{
      if(!e.target.matches("#kevat input[inputmode=decimal]")||!e.target.value.trim()||e.target.getAttribute("aria-invalid")==="true")return;
      guideAction(e,"seasonquote");
      if(document.getElementById("kevat").dataset.compared==="yes")guideAction(e,"seasoncompare");
    });
    document.addEventListener("click",e=>{
      if(e.target.closest("#kevat [data-month]"))guideAction(e,"season");
      if(e.target.closest("#season-search"))guideAction(e,"seasonsearch");
      if(e.target.closest("#season-budget")&&!e.defaultPrevented)guideAction(e,"seasonbudget");
    });
    document.addEventListener("change",e=>{
      if(e.target.matches("#wk-tool select,#wk-compare select,#wk-tool input[type=checkbox]"))guideAction(e,"preferences");
    });
    document.addEventListener("input",e=>{
      if(!e.target.matches("#wk-compare input")||!e.target.value.trim())return;
      guideAction(e,"calculator");
      if(document.getElementById("wk-verdict")?.dataset.complete==="true")guideAction(e,"compared");
    });
    document.addEventListener("click",e=>{
      if(e.target.closest("[data-pick-trip]"))guideAction(e,"plan");
      if(e.target.closest("[data-plan-budget]"))guideAction(e,"budget");
      if(e.target.closest('#wk-tool a[href^="#viikko-"],#wk-compare a[href^="#viikko-"],#wk-tool a[href="#wk-travel"]'))guideAction(e,"prices");
    });
  }
const winter=document.querySelector("#talvilomavertailu");
if(winter){
  const controls=winter.querySelector("[data-winter-controls]");
  if("IntersectionObserver" in window){
    const visible=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.intersectionRatio>=.5)&&document.visibilityState==="visible"){
        const page=document.querySelector('link[rel="canonical"]');
        if(page&&!navigator.globalPrivacyControl&&navigator.doNotTrack!=="1"&&firstStage("winter"))
          sendCount("/mittaus/linkki",new URL(page.href).pathname+"|internal|stage-winter");
        visible.disconnect();
      }
    },{threshold:.5});
    visible.observe(winter.querySelector("h2"));
  }
  winter.addEventListener("input",e=>{
    if(e.target.matches("input,select") && e.target.value)guideAction(e,controls.contains(e.target)?"wishes":"quote");
  });
  const click=e=>{
    if(e.type==="auxclick"?e.button!==1:e.button!==0)return;
    if(e.target.closest("summary")&&!e.target.closest("details").open)guideAction(e,"destination");
    if(e.target.closest("a[rel~=sponsored]"))guideAction(e,"winterad");
    if(e.target.closest("[data-winter-send]")&&winter.dataset.sent==="yes")guideAction(e,"winterbudget");
  };
  winter.addEventListener("click",click);
  winter.addEventListener("auxclick",click);
}
// The page, not the selected destination, is the reporting unit.
const guideTool = document.querySelector("#matkasuunnitelma, #wk-tool, #majoitushinta, #mm-prices, .fb-tool, .shore-tool, #hi-list");
if (guideTool || document.querySelector('a[rel~="sponsored"]')) {
  const visit=()=>{
    if (document.visibilityState!=="visible" || navigator.doNotTrack==="1" || navigator.globalPrivacyControl) return;
    const canonical=document.querySelector('link[rel="canonical"]');
    if(canonical && firstStage("visit"))sendCount("/mittaus/linkki",new URL(canonical.href).pathname+"|internal|stage-visit");
  };
  document.addEventListener("visibilitychange",visit);
  visit();
}
if (guideTool) {
  document.addEventListener("input",event=>{
    if(event.target.closest("#town-choice,#lei-pick,#jd-places,#shore-wish,.hi-controls,.hi fieldset select"))guideAction(event,"preferences");
    if(event.target.closest("#town-bill,#lei-form,#jd-calc,#mm-prices,.hi #tarjoukset fieldset input"))guideAction(event,"calculator");
  });
  document.addEventListener("click",event=>{
    if(event.target.closest(".shore-controls button"))guideAction(event,"preferences");
    if(event.target.closest("#pair-transfer"))guideAction(event,"pair-budget");
    if(event.target.closest(".plan-pick button,#jd-presets button"))guideAction(event,"plan");
    if(event.target.closest("#matkasuunnitelma [data-favorite][aria-pressed=false]"))guideAction(event,"save");
  },true);
}
function sendCount(endpoint,key,headers={}) {
  // Production browser checks must not enter the commercial reports.
  if (location.hostname === "espanjaopas.fi" && navigator.webdriver) return;
  fetch(endpoint, {
    method:"POST", headers, credentials:"omit", keepalive:true, referrerPolicy:"no-referrer",
    body:key
  }).catch(()=>{});
}
document.addEventListener("click", countPartner);
document.addEventListener("auxclick", countPartner);


// Count each placement once per document after one continuous second in a visible tab.
if ("IntersectionObserver" in window && !navigator.globalPrivacyControl && navigator.doNotTrack !== "1") {
  const seen = qualifiedOffers;
  const timers = new Map();
  const selector = 'a[rel~="sponsored"]';
  function cancel(link) {
    clearTimeout(timers.get(link));
    timers.delete(link);
  }
  const observer = new IntersectionObserver(entries => {
    for (const {target:link,intersectionRatio,boundingClientRect:box} of entries) {
      cancel(link);
      if (!link.isConnected || intersectionRatio < .5 || document.hidden) continue;
      const key = placementKey(link);
      if (!box.width || !box.height || !key || seen.has(key)) continue;
      timers.set(link, setTimeout(() => {
        timers.delete(link);
        if (!link.isConnected || document.hidden || key !== placementKey(link) || seen.has(key)) return;
        // A hidden, replaced or moved offer must serve a fresh second on screen.
        const rect = link.getBoundingClientRect();
        const width = Math.min(innerWidth,rect.right)-Math.max(0,rect.left);
        const height = Math.min(innerHeight,rect.bottom)-Math.max(0,rect.top);
        if (width<=0 || height<=0 || width*height<rect.width*rect.height/2 ||
            getComputedStyle(link).visibility !== "visible") return;
        seen.add(key);
        // The same qualified view may also be the first visible offer or stay offer.
        const first=firstStage("offer");
        const stay=/[|](Expedia|Interhome)[|]/.test(key) && firstStage("stay");
        const flags=(first?1:0)+(stay?2:0);
        sendCount("/mittaus/nakyma",key,flags?{"X-Guide-View":String(flags)}:{});
      },1000));
    }
  },{threshold:.5});
  const observe = node => {
    if (node.nodeType!==1) return;
    if (node.matches(selector)) observer.observe(node);
    node.querySelectorAll(selector).forEach(link=>observer.observe(link));
  };
  new MutationObserver(records=>{
    for (const change of records) {
      if (change.type==="attributes" && change.attributeName!=="href" && change.attributeName!=="rel") {
        // A fast close and reopen may happen before the next intersection callback.
        for (const link of change.target.querySelectorAll(selector)) {
          cancel(link);
          observer.unobserve(link);
          observer.observe(link);
        }
      } else if (change.type==="attributes") {
        cancel(change.target);
        observer.unobserve(change.target);
        observe(change.target);
      } else {
        for (const node of change.removedNodes) {
          if (node.nodeType!==1) continue;
          for (const link of timers.keys()) {
            if (node.contains(link)) {
              cancel(link);
              observer.unobserve(link);
              if (link.isConnected) observe(link);
            }
          }
        }
        for (const node of change.addedNodes) observe(node);
      }
    }
  }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["href","rel","open","hidden"]});
  function restartViews() {
    observer.disconnect();
    for (const link of timers.keys()) cancel(link);
    if (!document.hidden) observe(document.body);
  }
  document.addEventListener("visibilitychange",restartViews);
  window.addEventListener("pageshow",event=>{ if (event.persisted) restartViews(); });
  observe(document.body);
}

// Only show scroll guidance for tables that actually overflow.
if ("ResizeObserver" in window) {
  for (const wrap of document.querySelectorAll("main .table-wrap, main .comparison-table-wrap")) {
    const table = wrap.querySelector("table");
    if (!table) continue;
    const hint = document.createElement("p");
    hint.className = "table-tip";
    hint.textContent = "Vieritä taulukkoa sivusuunnassa ↔";
    hint.hidden = true;
    wrap.before(hint);
    const focusable = wrap.hasAttribute("tabindex");
    function edges() {
      const room = wrap.scrollWidth - wrap.clientWidth;
      const active = wrap.clientWidth > 0 && room > 2;
      if (!focusable && active) wrap.tabIndex = 0;
      else if (!focusable) wrap.removeAttribute("tabindex");
      hint.hidden = !active;
      wrap.classList.toggle("edge-next", active && wrap.scrollLeft < room - 2);
    }
    const observer = new ResizeObserver(edges);
    observer.observe(wrap);
    observer.observe(table);
    wrap.addEventListener("scroll", edges, {passive:true});
  }
}
for (const [formId, resultId, label] of [
  ["budget-form","budget-result","Laske talven kulut"],
  ["air-form","air-results","Vertaa kuljetusten hintoja"]
]) {
  const form = document.getElementById(formId);
  const target = document.getElementById(resultId);
  if (!form || !target || form.querySelector('a[href="#'+resultId+'"]')) continue;
  const jump = document.createElement(formId==="budget-form"?"button":"a");
  if (formId==="budget-form") {
    jump.type="button";
    jump.onclick=()=>form.requestSubmit();
  } else jump.href = "#"+resultId;
  jump.className = "result-hop";
  jump.textContent = label;
  target.tabIndex = -1;
  form.prepend(jump);
}

// Preserve native fragment links and disclosure controls when scripting is disabled.
for (const index of document.querySelectorAll(".guide-index")) {
  const panel = index.querySelector("details");
  const button = panel.querySelector("summary");
  const entries=[...panel.querySelectorAll('a[href^="#"]')].map(link=>({
    link,target:document.getElementById(link.hash.slice(1))
  })).filter(item=>item.target);
  const title=button.textContent.trim();
  const label=document.createElement("span");
  label.textContent=title;
  button.replaceChildren(label);
  button.setAttribute("aria-label",title);
  let frame=0,active=null;
  function showSection(){
    frame=0;
    let next=null,top=-Infinity;
    for(const entry of entries){
      if(!entry.target.getClientRects().length)continue;
      const y=entry.target.getBoundingClientRect().top;
      if(y<=Math.min(150,innerHeight*.28)&&y>=top){next=entry;top=y}
    }
    if(next===active)return;
    active?.link.removeAttribute("aria-current");
    active=next;
    active?.link.setAttribute("aria-current","location");
    label.textContent=active?.link.textContent.trim()||title;
    button.setAttribute("aria-label",active?title+" · "+label.textContent:title);
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(showSection)};
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule);
  window.addEventListener("pageshow",schedule);
  document.addEventListener("toggle",schedule,true);
  showSection();
  panel.addEventListener("toggle", () => {
    if(panel.open){
      const nav=panel.querySelector("nav");
      nav.scrollTop=active?Math.max(0,active.link.offsetTop-nav.clientHeight/2):0;
    }
    if (panel.open && panel.querySelector("nav").getBoundingClientRect().bottom > innerHeight) {
      index.scrollIntoView({block:"start",behavior:"instant"});
    }
  });
  index.addEventListener("keydown", event => {
    if (event.key === "Escape" && panel.open) {
      panel.open = false;
      button.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!index.contains(event.target)) panel.open = false;
  });
  index.addEventListener("focusout", event => {
    if (event.relatedTarget && !index.contains(event.relatedTarget)) panel.open = false;
  });
  index.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    panel.open = false;
    for (let parent = target.parentElement; parent; parent = parent.parentElement) {
      if (parent.tagName === "DETAILS") parent.open = true;
    }
    if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
    target.focus({preventScroll:true});
  });
}

// Short reading paths on phones. Keep the complete article available in HTML and print.
{
  const phone = matchMedia("screen and (max-width: 700px)");
  const folds = [];
  function group(items, label) {
    const first = items[0];
    if (!first || first.closest("details") || items.some(e=>e.querySelector("input,button,select,form,[rel~=sponsored]"))) return;
    const box=document.createElement("details");
    box.className="reading-more";
    const title=document.createElement("summary");
    title.textContent=label;
    box.append(title);
    const heading=first.querySelector(":scope > h2,:scope > h3");
    if(heading?.textContent.trim()===label)heading.classList.add("reading-title");
    folds.push({box,items});
  }
  function section(selector,label) {
    const block=document.querySelector(selector);
    if(block) group([block],label);
  }
  const main=document.querySelector("main");
  if(main){
    const path=location.pathname;
    const secondary = {
      "/espanja-ilman-autoa/":["miten-vertailu-toimii","kaudet","osoitetesti"],
      "/talvehtiminen-espanjassa/":["aloitus","aikataulu","matkailuautolla","palvelut","lista"],
      "/vuokraus/":["haun-rajaus","asunnon-talvi","kysy"],

    };
    for(const id of secondary[path]||[]){
      const el=document.getElementById(id);
      const h=el?.querySelector("h2");
      if(h)group([el],h.textContent.trim());
    }
    if(path==="/budjetti/"){
      for(const block of main.querySelectorAll("section.section-narrow")){
        const h=block.querySelector(":scope > h2");
        if(h)group([block],"Talven kustannukset, vakuus ja laskutapa");
      }
    }
    if(main.querySelector(".month-strip")){
      section(".destination-profile-section.destination-winter-highlights","Lisää tekemistä ja retkivinkkejä");
      section(".destination-profile-section:has(#vuodenajat)","Vuodenajat ja paras matka-aika");
      section(".destination-profile-section:has(#torrevieja-long-stay-title)","Talvi Torreviejassa");
      section(".alc-day","Alicanten linna ja retket käytännössä");
      section("#kolme-paivaa","Kolmen päivän ohjelma");
      section("#vera-retket + .vera-trips","Retkikohteet lähellä");
    }
    section(".week-plan > ol","Avaa viikon päiväohjelma");
    section("#lomatoive .season-advice","Vinkit kahden kohteen valintaan");
    section("#matkavinkit:has(>h2)","Lisää lomavinkkejä");
    if(path==="/artikkelit/espanja-toukokuussa/")section("#viikonloppu:has(>h2)","Pakkausvinkit");
  }
  const directory=document.querySelector(".destination-directory-groups");
  if(directory){
    const button=document.createElement("button");
    button.type="button";
    button.className="directory-density";
    directory.before(button);
    function layout(full){
      directory.classList.toggle("compact-directory",!full);
      button.textContent=full?"Tiivistä kohdelista":"Näytä myös kohdekuvaukset";
      button.setAttribute("aria-expanded",String(full));
    }
    layout(false);
    button.addEventListener("click",()=>layout(directory.classList.contains("compact-directory")));
  }
  for(const row of document.querySelectorAll(".routes tbody tr[data-destination-card]")){
    const cell=row.cells[3];
    if(!cell)continue;
    const toggle=document.createElement("button");
    toggle.type="button";
    toggle.className="route-expand";
    function expand(open){
      row.classList.toggle("route-short",!open);
      toggle.setAttribute("aria-expanded",String(open));
      toggle.textContent=open?"Sulje reitit":"Näytä reitit";
      toggle.setAttribute("aria-label",toggle.textContent+" · "+row.dataset.name);
    }
    toggle.addEventListener("click",()=>expand(row.classList.contains("route-short")));
    expand(false);
    row.cells[0].append(toggle);
    document.getElementById("destination-search")?.addEventListener("input",e=>expand(!!e.target.value.trim()));
    document.getElementById("clear-directory")?.addEventListener("click",()=>expand(false));
  }
  if(folds.length){
    function reveal(node) {
      for(const {box} of folds) if(box.contains(node))box.open=true;
    }
    function sync(){
      for(const {box,items} of folds){
        if(!phone.matches && box.isConnected)box.replaceWith(...items);
        if(phone.matches && !box.isConnected){
          const focused=items.some(el=>el.contains(document.activeElement));
          items[0].before(box);
          box.append(...items);
          box.open=focused;
        }
      }
      reveal(document.getElementById(location.hash.slice(1)));
    }
    sync();
    phone.addEventListener("change",sync);
    document.addEventListener("click",event=>{
      const a=event.target.closest('a[href^="#"]');
      if(a)reveal(document.getElementById(a.hash.slice(1)));
    },true);
    window.addEventListener("hashchange",()=>reveal(document.getElementById(location.hash.slice(1))));
  }
}

// Preserve each calculator's own pricing rules. Navigate using its validation state.
for (const [scopeId, resultSelector, firstId, shortcut, label] of [
  ["loma-app","#loma-numbers","loma-flight",".loma-skip","Muokkaa lomabudjettia"],
  ["air-form","#air-results","air-ticket",".result-hop","Muokkaa matkan hintoja"],
  ["autottomuustesti","#wk-output","wk-airport","#wk-quick","Muokkaa viikon kuluja"],
  ["wk-compare","#wk-verdict","wk-a-0",null,"Muokkaa matkojen hintoja"],
  ["end-app",".end-status","end-stay0",null,"Muokkaa tarjouksia"],
  ["town-bill",".town-verdict",null,null,"Muokkaa matkakuluja"]
]) {
  const scope=document.getElementById(scopeId);
  const result=scope?.querySelector(resultSelector);
  if(!result)continue;
  const jump=shortcut && scope.querySelector(shortcut);
  const edit=document.createElement("button");
  edit.type="button";
  edit.className="tool-edit";
  scope.classList.add("travel-tool");
  const anchor=scopeId==="loma-app"?document.getElementById("loma-notice"):result;
  if(scopeId==="loma-app")anchor.parentElement.after(edit);
  else anchor.after(edit);
  let last;
  const fields=[...scope.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),select')];
  // An invalid quote can be inside a closed disclosure. Reopen it on request.
  const usable=f=>f&&!f.disabled&&!f.closest("[hidden]")&&
    (f.closest("details:not([open])")||f.getClientRects().length);
  function missing(f){
    if(f.value.trim())return false;
    if(scopeId==="end-app")return true;
    if(scopeId==="wk-compare")return /^wk-[ab]-[01]$/.test(f.id);
    return false;
  }
  function destination(){
    const invalid=fields.find(f=>f.getAttribute("aria-invalid")==="true" && usable(f));
    const blank=fields.find(f=>missing(f)&&usable(f));
    const first=document.getElementById(firstId);
    return {invalid,blank,field:invalid||blank||(usable(last)?last:usable(first)?first:fields.find(usable))};
  }
  function refresh(){
    const {invalid,blank}=destination();
    const text=invalid?"Korjaa virheellinen kenttä":blank?"Täytä seuraava kenttä":label;
    if(edit.textContent!==text)edit.textContent=text;
    edit.classList.toggle("tool-fix",!!invalid);
  }
  function go(field){
    if(!field)return;
    for(let node=field.parentElement;node&&node!==scope;node=node.parentElement){
      if(node.tagName==="DETAILS")node.open=true;
    }
    field.focus({preventScroll:true});
    field.scrollIntoView({block:"center",behavior:"instant"});
  }
  edit.addEventListener("click",()=>go(destination().field));
  scope.addEventListener("input",e=>{
    if(fields.includes(e.target))last=e.target;
  });
  const updates=new MutationObserver(refresh);
  updates.observe(result,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]});
  updates.observe(scope,{subtree:true,attributes:true,attributeFilter:["aria-invalid","hidden"]});
  refresh();
  if(jump){
    jump.addEventListener("click",e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      const {invalid}=destination();
      if(invalid){e.preventDefault();go(invalid);}
    });
    const panel=scopeId==="loma-app"?document.getElementById("lomatulos"):
      scopeId==="air-form"?document.getElementById("air-summary"):result;
    // Stop repeating the total when the result panel itself is in view.
    if("IntersectionObserver" in window){
      new IntersectionObserver(([entry])=>{
        jump.classList.toggle("tool-at-result",entry.isIntersecting);
      },{rootMargin:"0px 0px -35% 0px"}).observe(panel);
    }
  }
}
