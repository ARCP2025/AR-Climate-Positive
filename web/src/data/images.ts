// Central image registry. Pages import from here so a photo can be swapped in
// one place.
//
// Final images from the handover of 4 Dec 2026 (content/Include/261204_…) live in
// assets/images/v3 under their original file names. Files that the handover
// lists twice (e.g. home tile 1 = services_wohngebaeude) are stored once.
//
// Rules from the handover (Part C):
// - C3: AI images carry an "AI generated" label in the bottom-right corner that
//   must stay visible → `ai: true` anchors any crop to the bottom-right corner.
// - C4 asked for uncropped maps and infographics. Overridden on request (12 Dec
//   2026): project images fill their frame; `focus` picks the visible part.
//   Exception: `matte` shows an infographic whole, on its own background colour.
// - C5: every image has a short alt text (logos: organisation, portraits: name).
import home1Wohngebaeude from "../assets/images/v3/home_kachel-1_wohngebaeude.jpg";
import home2Industrie from "../assets/images/v3/home_kachel-2_industrie-gewerbe.jpg";
import home3Oeffentlich from "../assets/images/v3/home_kachel-3_oeffentliche-gebaeude.jpg";
import home4Quartiere from "../assets/images/v3/home_kachel-4_quartiere.jpg";
import homeTeaserUeberUns from "../assets/images/v3/home_teaser_mehr-ueber-uns.jpg";
import homeTeaserProjekte from "../assets/images/v3/home_teaser_projekte-ansehen.jpg";

import aboutTeam from "../assets/images/v3/about_gute-entscheidungen_team.jpg";
import aboutKarriere from "../assets/images/v3/about_karriere_zusammenarbeit.jpg";
import portraitAmmar from "../assets/images/v3/about_portrait_abdelrahman-ammar.jpg";
import portraitMuehlmann from "../assets/images/v3/about_portrait_richard-muehlmann.jpg";
import logoEee from "../assets/images/v3/about_netzwerke_logo-1_eee-liste.png";
import logoEnergieagentur from "../assets/images/v3/about_netzwerke_logo-2_energieagentur-regensburg.png";
import logoGih from "../assets/images/v3/about_netzwerke_logo_gih.jpeg";
import logoHikBau from "../assets/images/v3/about_netzwerke_logo_hik-bau.jpeg";
import logoGreenTech from "../assets/images/v3/about_netzwerke_logo-3_green-tech-cluster.png";
import logoEehh from "../assets/images/v3/about_netzwerke_logo-4_eehh.png";

import svcIsfp from "../assets/images/v3/services_isfp.jpg";
import svcEnergieausweise from "../assets/images/v3/services_energieausweise.jpg";
import svcHeizung from "../assets/images/v3/services_heizung-waermeversorgung.jpg";
import svcFachplanung from "../assets/images/v3/services_fachplanung-baubegleitung.jpg";
import svcFoerderberatung from "../assets/images/v3/services_foerderberatung.jpg";
import svcLca from "../assets/images/v3/services_lca-nachhaltigkeit.jpg";
import svcKwp from "../assets/images/v3/services_kommunale-waermeplanung.jpg";
import svcSanierungsmanagement from "../assets/images/v3/services_sanierungsmanagement.jpg";
import svcVorstudien from "../assets/images/v3/services_vorstudien-beteiligung.jpg";
import svcWaermenetze from "../assets/images/v3/services_waerme-kaeltenetze.jpg";
import svcFoerderstrategien from "../assets/images/v3/services_foerderstrategien.jpg";

import pWohnhaus from "../assets/images/v3/projekt_wohnhaus-herzogtum-lauenburg.jpg";
import pHerzbergerAltstadt from "../assets/images/v3/projekt_herzberger-altstadt.jpg";
import pKreativareal from "../assets/images/v3/projekt_kreativareal-regensburg.jpg";
import pPottenstein from "../assets/images/v3/projekt_kwp-pottenstein.jpg";
import pHerzbergHarz from "../assets/images/v3/projekt_kwp-herzberg-am-harz.jpg";
import pTangermuende from "../assets/images/v3/projekt_kwp-tangermuende.jpg";
import pGardelegen from "../assets/images/v3/projekt_kwp-gardelegen.jpg";
import pHoheElbgeest from "../assets/images/v3/projekt_kwp-amt-hohe-elbgeest.jpg";
import pBaunach from "../assets/images/v3/projekt_kwp-vg-baunach.jpg";
import pVeitsbronn from "../assets/images/v3/projekt_kwp-veitsbronn.jpg";
import pKrummennaab from "../assets/images/v3/projekt_kwp-krummennaab-reuth.jpg";

// Older photos still used in slots the handover leaves unchanged (C2).
import teamCollab from "../assets/images/team-collab.jpeg";

export interface Pic {
  src: ImageMetadata;
  alt: string;
  altEn: string;
  /** AI-generated: the label in the bottom-right corner must never be cropped off. */
  ai?: boolean;
  /** Default crop position (CSS object-position), e.g. to keep a map's content in view. */
  focus?: string;
  /** Show the whole image; the space around it gets this colour (the image's own background). */
  matte?: string;
}

export const altFor = (pic: Pic, lang: "de" | "en") => (lang === "en" ? pic.altEn : pic.alt);

/**
 * Inline style for an <Image> that is cropped with object-fit: cover.
 * `focus` is the preferred crop centre; AI images ignore it and keep their
 * bottom-right corner (label) in view.
 */
export function picStyle(pic: Pic, focus = pic.focus ?? "50% 50%"): string {
  if (pic.matte) return `object-fit: contain; background: ${pic.matte};`;
  return `object-position: ${pic.ai ? "100% 100%" : focus};`;
}

export const pics = {
  // 01 Startseite (tiles 1–4 are also the images of the matching services)
  wohngebaeude: { src: home1Wohngebaeude, ai: true, alt: "Familie mit Kind vor einem Einfamilienhaus mit Solaranlage auf dem Dach", altEn: "Family with a child in front of a detached house with solar panels on the roof" },
  industrie: { src: home2Industrie, ai: true, alt: "Zwei Fachleute mit Schutzhelmen und Tablets vor einer Industriehalle", altEn: "Two professionals with hard hats and tablets in front of an industrial hall" },
  oeffentlich: { src: home3Oeffentlich, ai: true, alt: "Schülerinnen und Schüler auf dem Weg zu einem öffentlichen Gebäude mit Holzfassade", altEn: "Pupils walking towards a public building with a timber facade" },
  quartiere: { src: home4Quartiere, ai: true, alt: "Wohnquartier mit begrüntem Rad- und Fußweg", altEn: "Residential district with a green cycle and footpath" },
  teaserUeberUns: { src: homeTeaserUeberUns, alt: "Besprechung mit einer Mappe von AR Climate Positive im Vordergrund", altEn: "Meeting with an AR Climate Positive folder in the foreground" },

  // 02 Über uns
  aboutTeam: { src: aboutTeam, alt: "Abdelrahman Ammar und Richard Mühlmann vor einem Bürogebäude", altEn: "Abdelrahman Ammar and Richard Mühlmann in front of an office building" },
  aboutKarriere: { src: aboutKarriere, alt: "Notizblock und Kugelschreiber mit dem Logo von AR Climate Positive", altEn: "Notepad and pen with the AR Climate Positive logo" },
  portraitAmmar: { src: portraitAmmar, alt: "Abdelrahman Ammar", altEn: "Abdelrahman Ammar" },
  portraitMuehlmann: { src: portraitMuehlmann, alt: "Richard Mühlmann", altEn: "Richard Mühlmann" },
  logoEee: { src: logoEee, alt: "Energieeffizienz-Expertenliste des Bundes", altEn: "Energieeffizienz-Expertenliste des Bundes (federal list of energy efficiency experts)" },
  logoEnergieagentur: { src: logoEnergieagentur, alt: "Energieagentur Regensburg", altEn: "Energieagentur Regensburg" },
  logoGih: { src: logoGih, alt: "GIH", altEn: "GIH" },
  logoHikBau: { src: logoHikBau, alt: "Hamburgische Ingenieurkammer-Bau", altEn: "Hamburgische Ingenieurkammer-Bau" },
  logoGreenTech: { src: logoGreenTech, alt: "Green Tech Cluster", altEn: "Green Tech Cluster" },
  logoEehh: { src: logoEehh, alt: "Erneuerbare Energien Hamburg (EEHH)", altEn: "Erneuerbare Energien Hamburg (EEHH)" },

  // 03 Leistungen
  isfp: { src: svcIsfp, alt: "Eingerüstetes Wohnhaus während der Sanierung mit Energieeffizienzskala von A+ bis G", altEn: "House under refurbishment with scaffolding and an energy efficiency scale from A+ to G" },
  energieausweise: { src: svcEnergieausweise, alt: "Hand hält einen Energieausweis für Wohngebäude mit Farbskala", altEn: "Hand holding an energy performance certificate for a residential building with its colour scale" },
  heizung: { src: svcHeizung, alt: "Schnittmodell eines Wohnhauses mit Heizungs- und Haustechnik im Keller", altEn: "Cutaway model of a house showing heating and building services in the basement" },
  fachplanung: { src: svcFachplanung, alt: "Grundriss eines Technikraums mit Heizkörperthermostaten und Kupferrohren", altEn: "Floor plan of a plant room with radiator thermostats and copper pipes" },
  foerderberatung: { src: svcFoerderberatung, ai: true, alt: "Zwei Personen bearbeiten am Tisch Antragsunterlagen mit Checkliste", altEn: "Two people working through application forms and a checklist at a table" },
  lca: { src: svcLca, ai: true, alt: "Ziegel und Dämmstoffproben auf einer Waage", altEn: "Brick and insulation samples on a scale" },
  kommunaleWaermeplanung: { src: svcKwp, alt: "Informationsveranstaltung mit Vortrag vor Publikum in einem Saal", altEn: "Information event with a presentation to an audience in a hall" },
  sanierungsmanagement: { src: svcSanierungsmanagement, ai: true, alt: "Zwei Fachleute begutachten die Fassade einer Wohnhauszeile", altEn: "Two professionals inspecting the facade of a row of houses" },
  vorstudien: { src: svcVorstudien, ai: true, alt: "Gesprächsrunde an einem Tisch mit Stadtplan und Leitungsentwurf", altEn: "Discussion at a table with a town map and a draft pipe layout" },
  waermenetze: { src: svcWaermenetze, alt: "Verlegung von Wärmeleitungen in einem Graben entlang einer Straße", altEn: "Heat pipes being laid in a trench along a road" },
  foerderstrategien: { src: svcFoerderstrategien, alt: "Person rechnet mit Taschenrechner und Tabellen am Schreibtisch", altEn: "Person working through figures with a calculator and spreadsheets at a desk" },

  // 04 Projekte (kwp-passau is the same file as the home teaser "Projekte ansehen")
  wohnhausLauenburg: { src: pWohnhaus, alt: "Backsteinwohnhaus mit Ziegeldach und Dachfenstern am Hang", altEn: "Brick house with a tiled roof and skylights on a slope" },
  herzbergerAltstadt: { src: pHerzbergerAltstadt, matte: "#f3f4ee", alt: "Infografik mit Ergebnissen der Eigentümerbefragung zur Wärmeversorgung in der Herzberger Altstadt", altEn: "Infographic with the results of the owner survey on heat supply in Herzberg’s old town" },
  kreativareal: { src: pKreativareal, alt: "Historisches Lagerhaus und Hafenkräne am Regensburger Hafen", altEn: "Historic warehouse and harbour cranes at the port of Regensburg" },
  pottenstein: { src: pPottenstein, alt: "Straße mit historischen Häusern in Pottenstein", altEn: "Street with historic houses in Pottenstein" },
  passau: { src: homeTeaserProjekte, alt: "Blick über den Fluss auf die Altstadt von Passau mit dem Dom", altEn: "View across the river to Passau’s old town and cathedral" },
  herzbergHarz: { src: pHerzbergHarz, alt: "Marktplatz in Herzberg am Harz mit Fachwerkhäusern und Kirche", altEn: "Market square in Herzberg am Harz with half-timbered houses and a church" },
  tangermuende: { src: pTangermuende, alt: "Luftbild von Tangermünde mit Kirche und Elbe", altEn: "Aerial view of Tangermünde with its church and the River Elbe" },
  gardelegen: { src: pGardelegen, alt: "Luftbild der Altstadt von Gardelegen", altEn: "Aerial view of Gardelegen’s old town" },
  hoheElbgeest: { src: pHoheElbgeest, focus: "35% 90%", alt: "Karte der Gemeinden im Amt Hohe Elbgeest mit Wärmeversorgungsgebieten", altEn: "Map of the municipalities in Amt Hohe Elbgeest showing heat supply areas" },
  baunach: { src: pBaunach, alt: "Workshop mit Aufstellern auf einer Karte der Verwaltungsgemeinschaft Baunach", altEn: "Workshop with markers placed on a map of the Baunach administrative community" },
  veitsbronn: { src: pVeitsbronn, focus: "50% 50%", alt: "Karte der Gemeinde Veitsbronn mit Wärmeversorgungsgebieten", altEn: "Map of the municipality of Veitsbronn showing heat supply areas" },
  krummennaab: { src: pKrummennaab, focus: "60% 50%", alt: "Karte von Krummennaab und Reuth bei Erbendorf mit Wärmeversorgungsgebieten", altEn: "Map of Krummennaab and Reuth bei Erbendorf showing heat supply areas" },

  // Unchanged slots (C2)
  teamCollab: { src: teamCollab, alt: "Vier Personen arbeiten gemeinsam an Unterlagen", altEn: "Four people working together on documents" },
} satisfies Record<string, Pic>;
