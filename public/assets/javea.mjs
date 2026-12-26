const form=document.querySelector("#ja-form");
const price=cents=>(cents/100).toLocaleString("fi-FI",{style:"currency",currency:"EUR"});
function cents(input) {
  const value=input.value.trim().replace(",",".");
  return /^\d{1,5}(\.\d{1,2})?$/.test(value) ? Math.round(Number(value)*100) : null;
}
function update() {
  const [people,person,end,ride]=form.querySelectorAll("select,input");
  const out=form.querySelector("output");
  const inputs=[person,end,ride];
  for (const field of inputs) {
    const invalid=!(field===ride && !field.value.trim()) && cents(field)===null;
    field.setAttribute("aria-invalid",String(invalid));
  }
  if(form.querySelector('[aria-invalid="true"]')) {
    out.value="Tarkista summa. Käytä enintään viittä numeroa ennen pilkkua ja kahta sen jälkeen, esimerkiksi 29,50.";
    return;
  }
  const total=Number(people.value)*cents(person)+cents(end);
  const delta=cents(ride)-total;
  out.value="Liput ja jatkokyyti yhteensä "+price(total)+". "+(!ride.value.trim()
    ? "Vertaa summaa yksityiskyydin tarjoukseen."
    : !delta ? "Molemmat maksavat yhtä paljon."
    : delta<0 ? "Yksityiskyyti on "+price(-delta)+" halvempi." : "Yksityiskyyti maksaa "+price(delta)+" enemmän.");
}
form.addEventListener("input",update);
form.addEventListener("submit",event=>event.preventDefault());
form.addEventListener("reset",()=>setTimeout(update,0));
form.hidden=false;
update();
