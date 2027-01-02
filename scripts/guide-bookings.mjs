import { addTripExtras } from "./trip-extras.mjs";
import { staySearch } from "../public/assets/stay-search.mjs";
import { hotelSearch } from "./expedia-links.mjs";
import { links } from "./partner-urls.mjs";

const transfers = {
  "guardamar-del-segura":["guardamar_del_segura","Guardamar del Seguraan","Jos majoitut keskustan ulkopuolella, vertaa suoraa kyytiä bussimatkaan ja viimeiseen taksiosuuteen."],
  denia:["denia","Déniaan","Vertaa Alicanten ja Valencian lentoasemien yhteyksiä ennen lentojen varaamista. Alla oleva haku lähtee Alicantesta."],

  "los-alcazares":["los_alcazares","Los Alcázaresiin","Syötä määränpääksi hotellin katuosoite. Tarkista, sisältyvätkö mahdolliset turvaistuimet koko seurueen hintaan."],
  "san-pedro-del-pinatar":["san_pedro_del_pinatar","San Pedro del Pinatariin","Jos yövyt Lo Pagánissa, tarkista, että tarjous kattaa matkan rantaan asti."],
  "la-manga-del-mar-menor":["la_manga","La Mangaan","Tarkista majoituksen kilometrimerkki. Kannaksen alkuun laskettu hinta ei välttämättä päde pohjoiskärkeen."],
  murcia:["murcia","Murciaan","<a href='https://www.aena.es/en/alicante-elche-miguel-hernandez/how-to-get-there/bus.html'>Suora bussi</a> Alicanten kentältä Murciaan kestää noin 55 minuuttia. Vertaa kyytiä, jos viimeinen bussi on jo lähtenyt. Haku alkaa Alicantesta (ALC), ei Corverasta (RMU)."],
  torrevieja:["torre","Torreviejaan",'Jos <a href="/artikkelit/alicanten-lentokentalta-torreviejaan/#kuljetuslaskuri">lentoasemabussi</a> ei sovi lentoaikaasi, vertaa ennakkotilauksen hintaa koko seurueelle.'],
  alicante:["via","Alicanten keskustaan",'Jos kävelymatka C6-pysäkiltä on pitkä, vertaa bussilippujen yhteishintaa suoraan kyytiin. Haku päättyy keskustaan. Syötä majapaikan tarkka osoite, jos jatkat San Juaniin.']
};
const offers = new Map();
function add(path, before, heading, advice, ...ids) {
  const key = "/"+path+"/";
  const list = offers.get(key) || [];
  list.push({before,heading,advice,ids});
  offers.set(key,list);
}
const lagoonReturns = {
  "la-manga-del-mar-menor":["manga_back_alc","La Mangasta"],
  "los-alcazares":["los_back_alc","Los Alcázaresista"],
  "san-pedro-del-pinatar":["pinatar_back_alc","San Pedro del Pinatarista"]
};
for (const [city,[id,to,advice]] of Object.entries(transfers)) {
  if(city==="denia"){
    add("kohteet/denia","hyvat-ja-huonot-puolet","Alicanten lentoasemalta Déniaan ja takaisin",
      'Katso ensin <a href="https://www.alsa.es/documents/d/bus/l525-denia-alicante-aeropuerto">Alsan suora L525-bussi (PDF)</a> molempiin suuntiin. <a href="/artikkelit/javea-vai-denia/#kenttamatkat">Vertaa reittejä Alicantesta ja Valenciasta</a>. Jos aamun ensimmäinen yhteys ei ehdi lennollesi, voit mennä Déniaan bussilla ja varata auton vain paluumatkalle. Pyydä hinta koko seurueelle majoituksen ovelta asti.',
      [id,"Alicanten lentoasemalta Déniaan"],["den_paluu","Déniasta Alicanten lentoasemalle"]);
  } else if (lagoonReturns[city]) {
    const [back,from] = lagoonReturns[city];
    add("kohteet/"+city, "matkan-hinta", "Alicanten lentoasemalta ja takaisin",
      advice+' Tarkista meno- ja paluukyydin hinta erikseen koko seurueelle. <a href="/artikkelit/costa-calida-ilman-autoa/">Vertaa myös bussiyhteyksiä.</a>',
      [id,"Alicanten lentoasemalta "+to],[back,from+" Alicanten lentoasemalle"]);
  } else {
    add("kohteet/"+city, city==="murcia"?"liikkuminen":city==="alicante"?"tekemista":"hyvat-ja-huonot-puolet", "Suoraan Alicanten lentoasemalta", advice, [id,"Katso kyydin hinta "+to]);
  }
}
const bag = (path,anchor,id,place,advice) => add(path,anchor,"Jos huone ei ole vielä valmis", advice, [id,"Tarkista laukkusäilytys "+place]);
bag("kohteet/alicante","vuodenajat","alc","Alicanten rautatieaseman lähellä","Kysy ensin, voiko laukun jättää majoitukseen. Jos jatkat junalla, tarkista säilytyspaikan osoite ja viimeinen noutoaika.");
bag("kohteet/malaga","vuodenajat","zam","María Zambranon lähellä","Jos jatkat junalla muualle, voit kiertää keskustan ilman matkalaukkuja. Vertaa aseman lähistön säilytystä hotellin tarjoamaan palveluun.");
bag("kohteet/valencia","vuodenajat","nord","València Nordin lähellä","Katso lipusta, lähteekö junasi Nordin vai Joaquín Sorollan asemalta. Varaa aikaa myös laukkujen noutoon.");
add("kohteet/cadiz","hyvat-ja-huonot-puolet","Cádiz kiertoajelulla","Jos jäät yöksi, voit jakaa kiertoajelun kahdelle päivälle 48 tunnin lipulla. Tarkista pysäkit, kävelykierrosten kielet ja lipun voimassaolo. Kolmen tunnin pysähdyksellä kiertäisin vanhankaupungin jalan.",["buscadiz","Katso Cádizin kiertoajelun pysäkit ja liput"]);
add("kohteet/murcia","hyvat-ja-huonot-puolet","Toinen päivä lasten kanssa","Käytä tulopäivä keskustan kävelyyn ja varaa Terra Naturan eläinpuistoon seuraava päivä. Tarkista ennen ostoa, mitä lippuun kuuluu ja onko vesipuisto avoinna.",["zoomurcia","Vertaa Terra Natura Murcian lippuja"]);
const guide = (slug,...args)=>add("artikkelit/"+slug,...args);
guide("espanja-tammikuussa","uinti","Jos haluat laittaa itse ruokaa Málagassa","Vertaa kuuden yön vuokraa hotellin kokonaishintaan. Tarkista erikseen siivousmaksu ja se, pääsetkö kauppaan kävellen.","malaga");
for (const [slug,anchor,id,heading,advice,label,stay] of [
 ["helmikuussa","uinti","feb","Talviloman retki Cartagenaan","Jos käyt vain roomalaisessa teatterissa, vertaa yksittäistä lippua yhdistelmälippuun. Tarkista lasten ikärajat ennen maksua.","Katso teatterimuseon liput","cartagena"],
 ["maaliskuussa","uinti","mar","Tuulisena päivänä Valenciaan","Tiedemuseo sopii sisäpäivään. Jos aiot käydä myös akvaariossa, vertaa erillisiä lippuja yhdistelmälippuun.","Katso Valencian tiedemuseon liput","valencia"],
 ["huhtikuussa","paasiainen","apr","Kevätpäivä Fuengirolassa","Jos vaihdat yhden rantapäivän käyntiin Bioparcissa, lisää liput viikon budjettiin. Loma-asunnon hintaan kannattaa laskea myös loppusiivous.","Katso Bioparcin lippuvaihtoehdot","fuengirola"],
 ["toukokuussa","ranta-ja-merivesi","may","Jos meri tuntuu vielä kylmältä","Valenciassa rantapäivän voi vaihtaa käyntiin Oceanogràficissa. Tarkista, kuuluuko mahdollinen lisänäytös lipun hintaan.","Katso Oceanogràficin pääsyliput","valencia"],
 ["kesakuussa","helteet","jun","Puistopäivä Benidormissa","Jos valitset eläinpuiston, tarkista aamun ensimmäinen sisäänpääsy. Tarkista myös, kuuluuko vesipuisto samaan lippuun. Lisää pääsyliput viikon budjettiin.","Katso Terra Natura Benidormin liput","benidorm"]
]) guide("espanja-"+slug,anchor,heading,advice,[id,label],stay);
guide("malagan-lentokentalta-keskustaan","paluu","Pysähdys María Zambranolla","Jos jatkat junalla vasta illalla, tarkista säilytyspisteen aukiolo myös paluumatkalla.",["c1","Etsi säilytyspaikka aseman läheltä"]);
guide("alicanten-lentokentalta-keskustaan","paluu","Laukut talteen ennen junaa","Kun C6 tuo sinut rautatieasemalle useita tunteja ennen junan lähtöä, tarkista säilytyspaikan etäisyys aseman ovelta.",["c6","Katso säilytyspaikat Alicanten aseman lähellä"]);
guide("malagan-lentokentalta-fuengirolaan","muut-kyydit","Ensimmäinen retki junalta","Jos jäät pois pääteasemalla ja suuntaat Bioparciin, tarkista ensin, saatko jätettyä laukut majoitukseen.",["fue","Katso Bioparc Fuengirolan liput"],"fuengirola");
guide("alicanten-lentokentalta-benidormiin","paluu","Perhepäivä Benidormissa","Terra Natura on erillinen retkikohde. Tarkista yhteys hotellilta puistoon ennen lippujen varaamista.",["ben","Katso Terra Naturan liput"],"benidorm");
guide("aurinkorannikko-ilman-autoa","seuraava-askel","Junalla Málagan museoihin","Jos saavut C1-junalla keskustaan, jätä kävelylle aikaa ennen varattua sisäänpääsyä.",["train","Vertaa Picasso-museon lippuja ja kierroksia"]);
guide("costa-calida-ilman-autoa","lentoasemalta-perille","Päiväksi Cartagenaan vai yöksi rannikolle?","Jos palaat bussilla rannikolle, varmista viimeinen lähtö ennen museolipun ostoa. Yöpyessäsi tarkista kävelymatka linja-autoasemalta.",["calida","Katso Cartagenan teatterimuseon liput"],"cartagena");
guide("malaga-vai-alicante","kartat","Málaga myöhäisellä lennolla","Vertaa kävelymatkaa C1-asemalta asuntoon. Jos viimeinen juna on jo lähtenyt, tarkista suoran kyydin hinta.",["agp","Vertaa kyytejä Málagan lentoasemalta"],"malaga");
guide("espanja-syyskuussa","rantaloma-ilman-autoa","Vaihtoehto sadepäivälle Valenciassa","Akvaariossa liikut myös ulkona rakennusten välillä. Tarkista käyntiaika ja varaa mukaan sadevaate.",["sea","Tarkista Oceanogràficin liput"]);
for (const [slug,heading,tip,a,b] of [
 ["roquetas-de-mar-vai-almerimar","Hotelli Playa Serenassa vai Almerimarin satamassa?","Etsi huone Playa Serenan tai Almerimarin sataman läheltä. Vertaile samoja öitä ja tarkista, sisältyykö aamiainen.","roquetas-de-mar","almerimar"],
 ["costa-blanca-vai-costa-calida","Kaksi rantakohdetta samoille päiville","Vertaa Calpen loma-asunnon kokonaishintaa Los Alcázaresin hotellihuoneeseen. Laske mukaan loppusiivous, ateriat ja matka lentoasemalta.","calp","los-alcazares"]
]) guide(slug,"kartat",heading,tip,a,b);
guide("costa-de-almeria-ilman-autoa","jatka-vertailuun","Valitse tukikohta bussin mukaan","Almeríassa tarkista kävelymatka linja-autoasemalle. Roquetasissa etsi Urbaa ja Almerimarissa venesatamaa. Veran haku kattaa myös sisämaan, joten tarkista rannalle vievä kävelyreitti kartalta.","almeria","roquetas-de-mar","almerimar","vera");
guide("alicanten-lentokentalta-calpiin","paluu","Millä pysäkillä jäät pois?","Tarkista loma-asunnon osoite ennen bussilipun ostoa. Viimeinen osuus voi olla hankala laukkujen kanssa.","calp");
guide("malagan-lentokentalta-marbellaan","paluu","Majoitus Marbellan seudulla","Rajaa haku Marbellaan. Jos asunto on kaukana linja-autoasemasta, lisää viimeinen taksimatka bussilipun hintaan.","costa-del-sol");
// Pair a hotel with an apartment or a station only where the city is known.
const hotelTips = {
  "alicanten-lentokentalta-keskustaan":["alicante","Jos jäät yöksi, tarkista myös kävelymatka C6-pysäkiltä hotellille."],
  "malagan-lentokentalta-keskustaan":["malaga","Aamujunaa varten voit myös yöpyä aseman lähellä. Tarkista hotellin sijainti kartalta."],
  "malagan-lentokentalta-fuengirolaan":["fuengirola","Vertaa keskustan hotellia loma-asuntoon samoilla päivillä."],
  "alicanten-lentokentalta-calpiin":["calp","Vertaa myös hotellia, jos viivyt vain muutaman yön."],
  "alicanten-lentokentalta-benidormiin":["benidorm","Jos vertaat asuntoa hotelliin, laske mukaan koko perheen aamiainen."],
  "espanja-syyskuussa":["valencia","Jos jäät yöksi, tarkista hotellilta sekä matka akvaariolle että yhteys keskustaan."]
};
guide("alicanten-lentokentalta-torreviejaan","paluumatka","Aikainen lähtö Torreviejasta","Vertaa hotellin ja loma-asunnon sijaintia linja-autoasemaan. Jos paluubussi lähtee aikaisin, tarkista myös avainten palautus.","torrevieja","hotel:torrevieja");
guide("torrevieja-majoitusalueet","jatka-vertailuun","Jos viivyt vain muutaman yön","Katso hotellin kartalta matka omalle rannallesi. Vertaa huoneen hintaa asunnon hintaan loppusiivouksineen.","hotel:torrevieja");
guide("alicante-ilman-autoa","kenttakyyti","Hotelli ilman taksimatkaa","Etsi hotellin lähin C6-pysäkki ja tarkista reitti laukkujen kanssa. Vanhassakaupungissa lyhyeenkin matkaan voi kuulua portaita.","hotel:alicante");
guide("aurinkorannikko-ilman-autoa","lentoasemalta-perille","Yöpaikka C1-radan varrelta","Tarkista kävelymatka asemalle hotellin kartalta. Jos palaat Málagasta illalla, katso myös päivän viimeinen juna.","hotel:malaga","hotel:fuengirola");
guide("costa-blanca-vai-aurinkorannikko","jatka-vertailuun","Kaupunkihotelli rannan lähellä","Vertaa ensin samoja öitä Alicantessa ja Málagassa. Tarkista erikseen kävelymatkat rannalle ja keskustaan.","hotel:alicante","hotel:malaga");
export function partnerLink(input, slug) {
  let partner, label, href;
  if (Array.isArray(input)) {
    const [key, text] = input;
    href = links["eo_"+key];
    const dest = new URL(new URL(href).searchParams.get("u"));
    partner = {"www.tiqets.com":"Tiqets","radicalstorage.com":"Radical Storage","kiwitaxi.com":"Kiwitaxi"}[dest.hostname];
    label = text;
  } else {
    const onlyHotel=input.startsWith("hotel:");
    if(onlyHotel)input=input.slice(6);
    const ref = (onlyHotel?"h-":"e-")+slug.slice(0,23)+"-"+input;
    const stay = !onlyHotel && staySearch(input,ref);
    partner = stay ? "Interhome" : "Expedia";
    ({href,label} = stay || hotelSearch(input,ref));
  }
  if (!href || !partner) throw Error(slug);
  return `<a href="${href.replaceAll("&","&amp;")}" rel="sponsored"${slug==="denia"&&partner==="Kiwitaxi"?' referrerpolicy="no-referrer"':""}><span>Mainoslinkki · ${partner}</span><u>${label}</u></a>`;
}
export function insertOffers(html,path,block) {
  const slug = path.split("/").at(-2);
  if (slug === "milloin-espanjaan") {
    const choices = '<p class="season-next"><a href="/artikkelit/espanja-huhtikuussa/">Huhtikuun kevätloma</a> · <a href="/artikkelit/espanja-kesakuussa/">Kesäkuun uimavedet</a> · <a href="/budjetti/">Laske matkan kulut</a></p>';
    html = html.replace(/<section id="kevaalla"><h2>[^<]+<\/h2>/, match=>match+block(choices));
  }
  for (const {before,heading,advice,ids} of offers.get(path) || []) {
    const anchor = new RegExp('<section [^>]*(?:id|aria-labelledby)="'+before+'"');
    if (!anchor.test(html)) throw Error(path+" missing "+before);
    const tip=hotelTips[slug];
    const pair=slug==="malaga-vai-alicante";
    const hotels=pair?["malaga","alicante"]:tip?[tip[0]]:[];
    const note=tip?" "+tip[1]:pair?" Jos viivyt vain viikonlopun, vertaa myös hotellien hintoja kummassakin kaupungissa.":"";
    const card = `<aside class="trip-booking"${pair||slug==="roquetas-de-mar-vai-almerimar"?' id="majoitushaut"':""}><h2>${heading}</h2><p>${advice}${note}</p><div>${[...ids,...hotels.map(id=>"hotel:"+id)].map(input=>partnerLink(input,slug)).join("")}</div></aside>`;
    html = html.replace(anchor,match=>block(card)+match);
  }
  return addTripExtras(html,path,block);
}
