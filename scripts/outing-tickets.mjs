import { offer } from "./booking-choice.mjs";

export const ticketOffers = {
  malaga: offer(
    "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=paiva_pompidou&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fmalaga-attractions-c32%2Ftickets-for-centre-pompidou-malaga-p974652%2F",
    "Tiqets", "Katso Centre Pompidoun lippu",
    "Katso ensin <a href=\"https://centrepompidou-malaga.eu/visita/\">museon omat hinnat ja vapaa pääsy</a>. Tarkista, mihin näyttelyihin lippu käy."
  ),
  valencia: offer(
    "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=paiva_valencia&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fscience-museum-valencia-tickets-l154852%2F",
    "Tiqets", "Vertaa Valencian tiedemuseon lippuja",
    "Tarkista myös <a href=\"https://tickets.cac.es/internetCAC/home.do?language=en\">kohteen oma lippukauppa</a>. Jos käyt vain tiedemuseossa, et tarvitse yhdistelmälippua."
  ),
  benidorm: offer(
    "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=paiva_benidorm&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fterra-natura-benidorm-tickets-l153862%2F",
    "Tiqets", "Katso Terra Naturan lippuvaihtoehdot",
    "Katso ensin <a href=\"https://benidorm.terranatura.com/en/tickets-for-individuals-tickets-for-groups/\">puiston oma hinnasto</a>. Valitse eläinpuiston lippu, jos et käy vesipuistossa."
  ),
  cartagena: offer(
    "https://tp.media/r?campaign_id=89&marker=770258&p=2074&sub_id=paiva_cartagena&trs=617588&u=https%3A%2F%2Fwww.tiqets.com%2Fen%2Fcartagena-attractions-c267870%2Ftickets-for-roman-forum-museum-molinete-p1025734%2F",
    "Tiqets", "Tarkista Molineten foorumimuseon lippu",
    "Tämä lippu on foorumille. Jos käyt vain teatterissa, katso <a href=\"#cartagena-paivassa\">teatterin lippu</a>. Vertaa <a href=\"https://puertodeculturas.cartagena.es/ficha_barrio_foro.asp\">foorumimuseon omaa hintaa</a>."
  ),
  fuengirola: '<a class="outing-more" href="#tekemista">Katso Bioparcin liput ja muut retket ↓</a>',
  alicante: '<a class="outing-more" href="#santa-barbara">Katso linnan hissi ja kulkureitit ↓</a>',
};
