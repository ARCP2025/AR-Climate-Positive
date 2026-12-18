// Project references shown on /projects (teasers) and /projects/all (accordion).
// Text comes from the client's content document; images are the final ones from
// the handover of 4 Dec 2026 (see data/images.ts).
import { pics, type Pic } from "./images";
import { projectsEn, groupsEn, statusEn } from "./projects.en";
import type { Lang } from "../i18n";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  group: string;
  title: string;
  /** "Leistungsart | Ort" line shown under the title. */
  subtitle: string;
  status: string;
  intro: string;
  more: string;
  services: string[];
  /** "Passende Leistungen" links; the last entry is the contact call to action. */
  links: ProjectLink[];
  image: Pic;
}

export interface ProjectGroup {
  id: string;
  title: string;
}

export const projectGroupsDe: ProjectGroup[] = [
  {
    "id": "gebaeude",
    "title": "Gebäude"
  },
  {
    "id": "quartiere",
    "title": "Quartiere und integrierte Entwicklung"
  },
  {
    "id": "staedte",
    "title": "Strategische Wärmeversorgung für Städte"
  },
  {
    "id": "interkommunal",
    "title": "Interkommunale und gemeindliche Wärmeplanung"
  }
];

export const projectsDe: Project[] = [
  {
    "id": "wohnhaus-herzogtum-lauenburg",
    "title": "Energetische Sanierung eines Wohnhauses",
    "group": "gebaeude",
    "subtitle": "Individueller Sanierungsfahrplan (iSFP) und energetische Sanierungsbegleitung | Landkreis Herzogtum Lauenburg",
    "status": "In Bearbeitung",
    "intro": "Das Wohnhaus aus den 1960er-Jahren wurde in den 1990er-Jahren durch einen Anbau erweitert und wird bislang mit einer Ölheizung beheizt. Ziel des Projekts ist die schrittweise Verbesserung der energetischen Qualität des Gebäudes und die Umstellung auf eine zukunftsfähige Wärmeversorgung.",
    "more": "Auf Grundlage einer energetischen Bestandsaufnahme erstellen wir einen individuellen Sanierungsfahrplan (iSFP), der aufeinander abgestimmte Sanierungsmaßnahmen und deren Einsparpotenziale aufzeigt. Ergänzend begleiten wir die Umsetzung der Sanierungsmaßnahmen einschließlich des Heizungstauschs und erstellen einen Energiebedarfsausweis.",
    "services": [
      "Energetische Bestandsaufnahme und Gebäudebilanzierung",
      "Individueller Sanierungsfahrplan (iSFP)",
      "Beratung und Begleitung der energetischen Sanierung",
      "Fachliche Begleitung des Heizungstauschs",
      "Erstellung eines Energiebedarfsausweises"
    ],
    "links": [
      {
        "label": "Energieberatung für Wohngebäude",
        "href": "/services#wohngebaeude"
      },
      {
        "label": "Individueller Sanierungsfahrplan",
        "href": "/services#isfp"
      },
      {
        "label": "Gebäudesanierung besprechen",
        "href": "/contact?thema=wohngebaeude#formular"
      }
    ],
    "image": pics.wohnhausLauenburg
  },
  {
    "id": "herzberger-altstadt",
    "title": "Vorstudie zur Wärmeversorgung der Herzberger Altstadt",
    "group": "quartiere",
    "subtitle": "Quartiersversorgung und Wärmenetzvorstudie | Herzberg am Harz, Niedersachsen",
    "status": "In Bearbeitung",
    "intro": "Aufbauend auf der kommunalen Wärmeplanung untersucht die Stadt Herzberg am Harz die Möglichkeiten einer gemeinschaftlichen Wärmeversorgung für die historische Altstadt. Ziel des Projekts ist es, die technische und wirtschaftliche Machbarkeit eines Wärmenetzes zu bewerten und eine fundierte Entscheidungsgrundlage für die weitere Projektentwicklung zu schaffen.",
    "more": "Im Rahmen der Vorstudie analysieren wir den Gebäudebestand, die Wärmebedarfe und das Anschlussinteresse der Eigentümerinnen und Eigentümer. Darauf aufbauend untersuchen wir mögliche Wärmequellen, Netzführungen und Versorgungsvarianten. Ein besonderer Schwerpunkt liegt auf der möglichen Nutzung industrieller Abwärme aus der örtlichen Papierproduktion sowie der frühzeitigen Einbindung potenzieller Wärmelieferanten und Netzbetreiber.",
    "services": [
      "Eigentümerbefragung zu Gebäudebestand, Wärmebedarf und Anschlussinteresse",
      "Untersuchung geeigneter Wärmequellen, insbesondere industrieller Abwärme",
      "Entwicklung möglicher Netzführungen und Versorgungsvarianten",
      "Erste technische und wirtschaftliche Bewertung der Wärmeversorgung",
      "Einbindung und Abstimmung mit potenziellen Wärmelieferanten und Netzbetreibern",
      "Empfehlungen zur weiteren Projektentwicklung und zu geeigneten Fördermöglichkeiten"
    ],
    "links": [
      {
        "label": "Vorstudien und Beteiligung",
        "href": "/services#vorstudien-beteiligung"
      },
      {
        "label": "Wärme- und Kältenetze",
        "href": "/services#waerme-kaeltenetze"
      },
      {
        "label": "Quartiersversorgung besprechen",
        "href": "/contact?thema=quartiersprojekt#formular"
      }
    ],
    "image": pics.herzbergerAltstadt
  },
  {
    "id": "kreativareal-regensburg",
    "title": "Städtebauliche und energetische Entwicklung des Kreativareals Regensburg",
    "group": "quartiere",
    "subtitle": "Städtebauförderung und Quartiersentwicklung | Regensburg, Bayern",
    "status": "Abgeschlossen",
    "intro": "Im Regensburger Hafenbereich soll das ehemalige Stadtlagerhaus gemeinsam mit angrenzenden Hallen zu einem neuen Standort für die Kreativwirtschaft entwickelt werden. Die Umnutzung und energetische Sanierung der bestehenden Gebäude sollen dabei mit einer nachhaltigen städtebaulichen Entwicklung des gesamten Areals verbunden werden.",
    "more": "Wir begleiteten die Vorbereitung eines Städtebauförderungsgebiets und untersuchten die städtebaulichen, energetischen und förderrechtlichen Rahmenbedingungen. Dabei entwickelten wir Grundlagen für die Gebietsausweisung, stimmten Fördermöglichkeiten mit den zuständigen Landesstellen ab und erarbeiteten Empfehlungen für die nächsten Verfahrensschritte.",
    "services": [
      "Erarbeitung des Gebietsumgriffs und der städtebaulichen Entwicklungsziele",
      "Entwicklung und Abstimmung städtebaulicher Maßnahmen",
      "Einordnung der energetischen Gebäudesanierung in die Quartiersentwicklung",
      "Prüfung der Förderfähigkeit und Abstimmung mit den zuständigen Landesstellen",
      "Erarbeitung eines Ergebnisberichts mit Handlungsempfehlungen",
      "Vorbereitung des Einleitungsbeschlusses zur förmlichen Gebietsausweisung"
    ],
    "links": [
      {
        "label": "Energiekonzepte",
        "href": "/services#energiekonzepte"
      },
      {
        "label": "Förderstrategien",
        "href": "/services#foerderstrategien"
      },
      {
        "label": "Quartiersentwicklung besprechen",
        "href": "/contact?thema=quartiersprojekt#formular"
      }
    ],
    "image": pics.kreativareal
  },
  {
    "id": "kwp-pottenstein",
    "title": "Kommunale Wärmeplanung im Rahmen des Stadtentwicklungskonzepts Pottenstein",
    "group": "quartiere",
    "subtitle": "Kommunale Wärmeplanung und integrierte Stadtentwicklung | Pottenstein, Bayern",
    "status": "In Bearbeitung",
    "intro": "Die Stadt Pottenstein entwickelt ein integriertes städtebauliches Entwicklungskonzept (ISEK), in das die kommunale Wärmeplanung unmittelbar eingebunden wird. Ziel ist es, die zukünftige Wärmeversorgung mit der räumlichen Entwicklung, dem Gebäudebestand und den städtebaulichen Zielen der Stadt in Einklang zu bringen.",
    "more": "Im Rahmen der Wärmeplanung analysieren wir die bestehenden Wärmebedarfe und Versorgungsstrukturen sowie die Potenziale erneuerbarer Energien und lokaler Wärmequellen. Darauf aufbauend entwickeln wir räumlich differenzierte Versorgungsstrategien für die Kernstadt und die Ortsteile. Die Ergebnisse werden mit den städtebaulichen Entwicklungszielen abgestimmt und fließen in die gemeinsame Maßnahmenplanung ein.",
    "services": [
      "Inhaltliche und räumliche Abstimmung der Wärmeplanung mit dem ISEK",
      "Analyse von Gebäudebestand, Wärmebedarf und bestehenden Versorgungsstrukturen",
      "Untersuchung erneuerbarer Wärmequellen und lokaler Versorgungspotenziale",
      "Eignungsprüfung und Abgrenzung zukünftiger Wärmeversorgungsgebiete",
      "Entwicklung eines Zielszenarios für eine klimaneutrale Wärmeversorgung",
      "Ableitung abgestimmter Maßnahmen für Wärmewende und Stadtentwicklung"
    ],
    "links": [
      {
        "label": "Kommunale Wärmeplanung",
        "href": "/services#kommunale-waermeplanung"
      },
      {
        "label": "Energiekonzepte",
        "href": "/services#energiekonzepte"
      },
      {
        "label": "Wärmeplanung besprechen",
        "href": "/contact?thema=quartiersprojekt#formular"
      }
    ],
    "image": pics.pottenstein
  },
  {
    "id": "kwp-passau",
    "title": "Kommunale Wärmeplanung der Stadt Passau",
    "group": "staedte",
    "subtitle": "Kommunale Wärmeplanung | Passau, Bayern",
    "status": "Abgeschlossen",
    "intro": "Für die Stadt Passau mit rund 55.000 Einwohnerinnen und Einwohnern haben wir gemeinsam mit PLANWERK Stadtentwicklung eine kommunale Wärmeplanung für das gesamte Stadtgebiet erarbeitet. Besondere Herausforderungen ergaben sich aus der historischen Altstadt, den Anforderungen des Hochwasserschutzes, größeren Industriestandorten und der Lage an den drei Flüssen Donau, Inn und Ilz. Ziel war die Entwicklung einer langfristigen Strategie für eine treibhausgasneutrale Wärmeversorgung bis 2045.",
    "more": "Auf Grundlage einer GIS-gestützten Bestands- und Potenzialanalyse untersuchten wir die bestehenden Versorgungsstrukturen sowie die Möglichkeiten zur Nutzung erneuerbarer Energien und industrieller Abwärme. Dabei wurden 75 Versorgungsgebiete hinsichtlich ihrer Eignung für dezentrale und leitungsgebundene Lösungen bewertet. Die Ergebnisse bildeten die Grundlage für ein räumlich differenziertes Zielszenario und einen priorisierten Maßnahmenkatalog.",
    "services": [
      "GIS-gestützte Bestandsaufnahme und Bilanzierung der Wärmeversorgung",
      "Einteilung und Bewertung von 75 Wärmeversorgungsgebieten",
      "Untersuchung von Flusswärme, industrieller Abwärme, Geothermie und weiteren erneuerbaren Wärmequellen",
      "Bewertung dezentraler und leitungsgebundener Versorgungsoptionen",
      "Entwicklung eines Zielszenarios für eine treibhausgasneutrale Wärmeversorgung bis 2045",
      "Erarbeitung eines priorisierten Maßnahmenkatalogs für die weitere Umsetzung"
    ],
    "links": [
      {
        "label": "Kommunale Wärmeplanung",
        "href": "/services#kommunale-waermeplanung"
      },
      {
        "label": "Wärme- und Kältenetze",
        "href": "/services#waerme-kaeltenetze"
      },
      {
        "label": "Wärmeplanung besprechen",
        "href": "/contact?thema=quartiersprojekt#formular"
      }
    ],
    "image": pics.passau
  },
  {
    "id": "kwp-herzberg-am-harz",
    "title": "Kommunale Wärmeplanung der Stadt Herzberg am Harz",
    "group": "staedte",
    "subtitle": "Kommunale Wärmeplanung | Herzberg am Harz, Niedersachsen",
    "status": "Abgeschlossen",
    "intro": "Für die Stadt Herzberg am Harz haben wir gemeinsam mit PLANWERK Stadtentwicklung eine kommunale Wärmeplanung für die Kernstadt und vier Ortsteile erarbeitet. Eine Besonderheit stellte der hohe industrielle Wärmebedarf dar, insbesondere durch die örtliche Papierproduktion. Ziel war es, die bestehenden Versorgungsstrukturen zu analysieren und geeignete Wege zu einer treibhausgasneutralen Wärmeversorgung bis 2040 aufzuzeigen.",
    "more": "Im Rahmen der GIS-gestützten Bestands- und Potenzialanalyse untersuchten wir insbesondere die Möglichkeiten zur Nutzung industrieller Abwärme mit einem erfassten Potenzial von mehr als 288 GWh pro Jahr. Darauf aufbauend bewerteten wir 37 Versorgungsgebiete hinsichtlich ihrer Eignung für Wärmenetze und dezentrale Versorgungslösungen. Die Ergebnisse flossen in die Entwicklung eines räumlich differenzierten Zielszenarios und konkreter Umsetzungsmaßnahmen ein.",
    "services": [
      "GIS-gestützte Bestandsaufnahme und Bilanzierung der Wärmeversorgung",
      "Untersuchung industrieller Abwärmepotenziale von mehr als 288 GWh pro Jahr",
      "Einteilung und Bewertung von 37 Wärmeversorgungsgebieten",
      "Untersuchung und Bewertung dezentraler und leitungsgebundener Versorgungsoptionen",
      "Entwicklung eines Zielszenarios für eine treibhausgasneutrale Wärmeversorgung bis 2040",
      "Erarbeitung priorisierter Maßnahmen für die weitere Umsetzung"
    ],
    "links": [
      {
        "label": "Kommunale Wärmeplanung",
        "href": "/services#kommunale-waermeplanung"
      },
      {
        "label": "Vorstudien und Beteiligung",
        "href": "/services#vorstudien-beteiligung"
      },
      {
        "label": "Wärmeplanung besprechen",
        "href": "/contact?thema=quartiersprojekt#formular"
      }
    ],
    "image": pics.herzbergHarz
  },
  {
    "id": "kwp-tangermuende",
    "title": "Kommunale Wärmeplanung der Stadt Tangermünde",
    "group": "staedte",
    "subtitle": "Kommunale Wärmeplanung | Tangermünde, Sachsen-Anhalt",
    "status": "Abgeschlossen",
    "intro": "Für die Stadt Tangermünde haben wir eine kommunale Wärmeplanung mit dem Ziel einer treibhausgasneutralen Wärmeversorgung bis 2045 erarbeitet. Die historische Altstadt mit ihrem denkmalgeschützten Gebäudebestand sowie die unterschiedlichen Siedlungsstrukturen stellten besondere Anforderungen an die zukünftige Wärmeversorgung. Ein Schwerpunkt lag auf der Untersuchung erneuerbarer Wärmequellen, insbesondere der möglichen Nutzung von Flusswärme aus der Elbe.",
    "more": "Auf Grundlage der Bestands- und Potenzialanalyse entwickelten wir räumlich differenzierte Versorgungsstrategien für die Kernstadt und die Ortsteile. Die Nutzung von Elbwasser als Wärmequelle wurde hinsichtlich geeigneter Standorte, hydrologischer Bedingungen und wasserrechtlicher Anforderungen vertieft untersucht und mit der zuständigen Wasserbehörde vorabgestimmt. Die Ergebnisse flossen in das Zielszenario und die Entwicklung konkreter Maßnahmen ein.",
    "services": [
      "GIS-gestützte Bestands- und Potenzialanalyse für das gesamte Stadtgebiet",
      "Untersuchung bestehender Wärmenetze und zukünftiger Versorgungsoptionen",
      "Vertiefte Potenzialanalyse zur Nutzung von Flusswärme aus der Elbe",
      "Prüfung möglicher Standorte, Abflussverhältnisse und wasserrechtlicher Rahmenbedingungen",
      "Fachliche Vorabstimmung mit der zuständigen Wasserbehörde",
      "Entwicklung von Wärmeversorgungsgebieten, Zielszenario und Maßnahmensteckbriefen"
    ],
    "links": [
      {
        "label": "Kommunale Wärmeplanung",
        "href": "/services#kommunale-waermeplanung"
      },
      {
        "label": "Wärme- und Kältenetze",
        "href": "/services#waerme-kaeltenetze"
      },
      {
        "label": "Wärmeplanung besprechen",
        "href": "/contact?thema=quartiersprojekt#formular"
      }
    ],
    "image": pics.tangermuende
  },
  {
    "id": "kwp-gardelegen",
    "title": "Kommunale Wärmeplanung der Hansestadt Gardelegen",
    "group": "staedte",
    "subtitle": "Kommunale Wärmeplanung | Gardelegen, Sachsen-Anhalt",
    "status": "Abgeschlossen",
    "intro": "Für die Hansestadt Gardelegen haben wir eine kommunale Wärmeplanung für die Kernstadt und die zahlreichen Ortsteile erarbeitet. Mit einer Fläche von rund 632 km² und ihren überwiegend ländlichen Siedlungsstrukturen stellte die Kommune besondere Anforderungen an die Entwicklung einer wirtschaftlichen und klimafreundlichen Wärmeversorgung. Ziel war es, für die unterschiedlichen Siedlungsbereiche geeignete Versorgungsperspektiven bis 2045 aufzuzeigen.",
    "more": "Im Rahmen der GIS-gestützten Bestands- und Potenzialanalyse untersuchten wir die bestehenden Wärmeversorgungsstrukturen und erneuerbaren Energiepotenziale. Dabei wurden insgesamt 90 Versorgungsgebiete betrachtet. Während in der Kernstadt insbesondere die Möglichkeiten einer leitungsgebundenen Wärmeversorgung untersucht wurden, standen in den ländlichen Ortsteilen dezentrale Lösungen im Vordergrund. Für ausgewählte Siedlungsbereiche, darunter Lindstedt und Hottendorf, wurden zudem mögliche Nahwärmekonzepte vertieft betrachtet.",
    "services": [
      "GIS-gestützte Bestands- und Potenzialanalyse für 90 Wärmeversorgungsgebiete",
      "Untersuchung der bestehenden Wärmeinfrastruktur und erneuerbarer Wärmequellen",
      "Bewertung leitungsgebundener Versorgungsoptionen in der Kernstadt",
      "Vertiefte Untersuchung möglicher Nahwärmelösungen in Lindstedt und Hottendorf",
      "Entwicklung dezentraler Versorgungsszenarien für die ländlichen Ortsteile",
      "Erarbeitung eines Zielszenarios und priorisierter Maßnahmen für die Wärmewende"
    ],
    "links": [
      {
        "label": "Kommunale Wärmeplanung",
        "href": "/services#kommunale-waermeplanung"
      },
      {
        "label": "Energiekonzepte",
        "href": "/services#energiekonzepte"
      },
      {
        "label": "Wärmeplanung besprechen",
        "href": "/contact?thema=quartiersprojekt#formular"
      }
    ],
    "image": pics.gardelegen
  },
  {
    "id": "kwp-amt-hohe-elbgeest",
    "title": "Kommunale Wärmeplanungen im Amt Hohe Elbgeest",
    "group": "interkommunal",
    "subtitle": "Kommunale Wärmeplanung | Amt Hohe Elbgeest, Schleswig-Holstein",
    "status": "Abgeschlossen",
    "intro": "Für sechs Gemeinden des Amtes Hohe Elbgeest haben wir parallel aufeinander abgestimmte kommunale Wärmeplanungen erarbeitet. Die unterschiedlichen Siedlungsstrukturen, Wärmebedarfe und lokalen Energiepotenziale stellten dabei individuelle Anforderungen an die zukünftige Wärmeversorgung. Ziel war es, für jede Gemeinde eine eigenständige Strategie zur treibhausgasneutralen Wärmeversorgung zu entwickeln und gleichzeitig mögliche Synergien zwischen den Kommunen zu nutzen.",
    "more": "Auf Grundlage einer gemeinsamen GIS-Datenbasis und einheitlicher Bilanzierungsmethoden analysierten wir die bestehenden Versorgungsstrukturen und Potenziale erneuerbarer Energien. Darauf aufbauend entwickelten wir gemeindespezifische Versorgungsgebiete und Zielszenarien. Die Ergebnisse wurden in sechs eigenständigen Wärmeplänen zusammengeführt und durch konkrete Maßnahmen sowie interkommunale Handlungsansätze ergänzt.",
    "services": [
      "Erstellung von sechs kommunalen Wärmeplänen auf gemeinsamer Datengrundlage",
      "GIS-gestützte Bestands- und Potenzialanalysen nach einheitlicher Methodik",
      "Räumliche Einteilung und Bewertung zukünftiger Wärmeversorgungsgebiete",
      "Untersuchung dezentraler und leitungsgebundener Versorgungsoptionen",
      "Entwicklung gemeindespezifischer Zielszenarien und Maßnahmenprogramme",
      "Identifikation interkommunaler Synergien und gemeinsamer Umsetzungsmöglichkeiten"
    ],
    "links": [
      {
        "label": "Kommunale Wärmeplanung",
        "href": "/services#kommunale-waermeplanung"
      },
      {
        "label": "Energiekonzepte",
        "href": "/services#energiekonzepte"
      },
      {
        "label": "Interkommunale Wärmeplanung besprechen",
        "href": "/contact?thema=quartiersprojekt#formular"
      }
    ],
    "image": pics.hoheElbgeest
  },
  {
    "id": "kwp-vg-baunach",
    "title": "Kommunale Wärmeplanungen der Verwaltungsgemeinschaft Baunach",
    "group": "interkommunal",
    "subtitle": "Kommunale Wärmeplanung und Konvoiplanung | Verwaltungsgemeinschaft Baunach, Bayern",
    "status": "In Bearbeitung",
    "intro": "Für die Verwaltungsgemeinschaft Baunach erarbeiten wir gemeinsam mit PLANWERK Stadtentwicklung vier kommunale Wärmeplanungen für die Stadt Baunach und die Gemeinden Reckendorf, Lauter und Gerach. Die unterschiedlichen Siedlungsstrukturen und lokalen Energiepotenziale erfordern individuelle Versorgungsperspektiven für jede Kommune. Ziel ist es, eigenständige Wärmewendestrategien zu entwickeln und gleichzeitig Möglichkeiten einer gemeindeübergreifenden Zusammenarbeit aufzuzeigen.",
    "more": "Auf Grundlage einer gemeinsamen GIS-Datenbasis führen wir gemeindespezifische Bestands- und Potenzialanalysen durch. Darauf aufbauend untersuchen wir die Eignung dezentraler und leitungsgebundener Versorgungslösungen und entwickeln räumlich differenzierte Zielszenarien. Die Ergebnisse fließen in vier eigenständige Wärmepläne mit abgestimmten Maßnahmenprogrammen ein. Ein begleitender Beteiligungsprozess bindet die Kommunen und weitere relevante Akteure in die Planung ein.",
    "services": [
      "Aufbau einer gemeinsamen GIS-Datengrundlage für alle vier Kommunen",
      "Gemeindeweise Bestands- und Potenzialanalysen nach einheitlicher Methodik",
      "Untersuchung und Bewertung dezentraler und leitungsgebundener Versorgungsoptionen",
      "Entwicklung räumlich differenzierter Versorgungsgebiete und Zielszenarien",
      "Erarbeitung kommunaler Maßnahmenprogramme und gemeindeübergreifender Handlungsansätze",
      "Konzeption und Begleitung des Beteiligungsprozesses"
    ],
    "links": [
      {
        "label": "Kommunale Wärmeplanung",
        "href": "/services#kommunale-waermeplanung"
      },
      {
        "label": "Vorstudien und Beteiligung",
        "href": "/services#vorstudien-beteiligung"
      },
      {
        "label": "Gemeinsame Wärmeplanung besprechen",
        "href": "/contact?thema=quartiersprojekt#formular"
      }
    ],
    "image": pics.baunach
  },
  {
    "id": "kwp-veitsbronn",
    "title": "Kommunale Wärmeplanung der Gemeinde Veitsbronn",
    "group": "interkommunal",
    "subtitle": "Kommunale Wärmeplanung | Veitsbronn, Bayern",
    "status": "In Bearbeitung",
    "intro": "Für die Gemeinde Veitsbronn erarbeiten wir gemeinsam mit PLANWERK Stadtentwicklung eine kommunale Wärmeplanung für die Hauptorte Veitsbronn und Siegelsdorf sowie die weiteren Ortsteile. Die unterschiedlichen Siedlungs- und Gebäudestrukturen erfordern eine differenzierte Betrachtung der zukünftigen Wärmeversorgung. Ziel ist es, geeignete Versorgungsperspektiven für das gesamte Gemeindegebiet aufzuzeigen und eine fundierte Grundlage für die kommunale Wärmewende zu schaffen.",
    "more": "Im Rahmen der GIS-gestützten Bestands- und Potenzialanalyse untersuchen wir die bestehenden Wärmebedarfe, Versorgungsstrukturen und Möglichkeiten zur Nutzung erneuerbarer Energien. Darauf aufbauend bewerten wir dezentrale und leitungsgebundene Versorgungslösungen und entwickeln ein räumlich differenziertes Zielszenario. Ein besonderer Schwerpunkt liegt auf der Erstellung von Ortsteil-Steckbriefen, die die jeweiligen Ausgangslagen, Entwicklungsmöglichkeiten und empfohlenen Maßnahmen übersichtlich zusammenfassen.",
    "services": [
      "GIS-gestützte Bestandsaufnahme und Bilanzierung der Wärmeversorgung",
      "Untersuchung erneuerbarer Wärmequellen und lokaler Versorgungspotenziale",
      "Bewertung dezentraler und leitungsgebundener Versorgungsoptionen",
      "Entwicklung räumlich differenzierter Wärmeversorgungsgebiete und eines Zielszenarios",
      "Erstellung von Ortsteil-Steckbriefen mit individuellen Handlungsempfehlungen",
      "Erarbeitung einer kommunalen Wärmewendestrategie und Begleitung der Beteiligung"
    ],
    "links": [
      {
        "label": "Kommunale Wärmeplanung",
        "href": "/services#kommunale-waermeplanung"
      },
      {
        "label": "Energiekonzepte",
        "href": "/services#energiekonzepte"
      },
      {
        "label": "Wärmeplanung besprechen",
        "href": "/contact?thema=quartiersprojekt#formular"
      }
    ],
    "image": pics.veitsbronn
  },
  {
    "id": "kwp-krummennaab-reuth",
    "title": "Kommunale Wärmeplanungen Krummennaab und Reuth bei Erbendorf",
    "group": "interkommunal",
    "subtitle": "Kommunale Wärmeplanung im vereinfachten Verfahren | Krummennaab und Reuth bei Erbendorf, Bayern",
    "status": "Abgeschlossen",
    "intro": "Für die Gemeinden Krummennaab und Reuth bei Erbendorf haben wir zwei kommunale Wärmeplanungen im vereinfachten Verfahren erarbeitet. Trotz ihrer räumlichen Nähe unterscheiden sich die Voraussetzungen für die zukünftige Wärmeversorgung deutlich. Während in Krummennaab bereits mehrere Wärmenetze und Biogasanlagen bestehen, ist Reuth bei Erbendorf überwiegend durch dezentrale Heizsysteme geprägt. Ziel war es, für beide Gemeinden wirtschaftliche und klimafreundliche Versorgungsperspektiven bis 2045 zu entwickeln.",
    "more": "Auf Grundlage einer abgestimmten GIS-Datenbasis untersuchten wir die bestehenden Wärmebedarfe, Versorgungsstrukturen und Potenziale erneuerbarer Energien. Dabei wurden in Krummennaab 40 und in Reuth bei Erbendorf 39 Teilgebiete hinsichtlich ihrer Eignung für unterschiedliche Versorgungslösungen bewertet. Neben dezentralen Heizsystemen betrachteten wir insbesondere die Weiterentwicklung bestehender Wärmenetze und mögliche neue Versorgungscluster. Die Ergebnisse flossen in zwei eigenständige Wärmepläne mit gemeindespezifischen Zielszenarien und Maßnahmenprogrammen ein.",
    "services": [
      "Erstellung von zwei kommunalen Wärmeplänen im vereinfachten Verfahren",
      "GIS-gestützte Bestands- und Potenzialanalysen für beide Gemeindegebiete",
      "Eignungsprüfung von 40 Teilgebieten in Krummennaab und 39 Teilgebieten in Reuth bei Erbendorf",
      "Untersuchung bestehender Wärmenetze und möglicher neuer Versorgungscluster",
      "Bewertung lokaler Potenziale aus Biogas, Biomasse, Solarthermie und Umweltwärme",
      "Entwicklung gemeindespezifischer Zielszenarien und Maßnahmenprogramme",
      "Identifikation geeigneter Schwerpunktbereiche für vertiefende Quartiersuntersuchungen"
    ],
    "links": [
      {
        "label": "Kommunale Wärmeplanung",
        "href": "/services#kommunale-waermeplanung"
      },
      {
        "label": "Vorstudien und Beteiligung",
        "href": "/services#vorstudien-beteiligung"
      },
      {
        "label": "Kommunale Wärmeplanung besprechen",
        "href": "/contact?thema=quartiersprojekt#formular"
      }
    ],
    "image": pics.krummennaab
  }
];

export function getProjectGroups(lang: Lang): ProjectGroup[] {
  return lang === "de" ? projectGroupsDe : projectGroupsDe.map((g) => ({ ...g, title: groupsEn[g.id] }));
}

export function getProjects(lang: Lang): Project[] {
  if (lang === "de") return projectsDe;
  return projectsDe.map((p) => {
    const e = projectsEn[p.id];
    return {
      ...p,
      title: e.title,
      subtitle: e.subtitle,
      status: statusEn[p.status],
      intro: e.intro,
      more: e.more,
      services: e.services,
      links: p.links.map((l, n) => ({ ...l, label: e.links[n] })),
    };
  });
}
