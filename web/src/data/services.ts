// Service catalogue: single source for the services page, the home page
// overview and the header dropdowns. Anchors (`id`) match the links used
// across the site (/services#wohngebaeude, …).
import { pics, type Pic } from "./images";
import { servicesEn } from "./services.en";
import type { Lang } from "../i18n";

export interface Link {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  /** Short label for navigation menus. */
  navLabel: string;
  text: string[];
  /** Secondary "see also" links. */
  links: Link[];
  /** Primary call to action (always the contact form with a preselected topic). */
  cta: Link;
  image: Pic;
}

export interface ServiceArea {
  id: string;
  title: string;
  intro: string;
  items: ServiceItem[];
}

const form = (thema: string) => `/contact?thema=${thema}#formular`;

export const areasDe: ServiceArea[] = [
  {
    id: "energieberatung",
    title: "Energieberatung und Gebäudebewertung",
    intro:
      "Eine fundierte Bestandsaufnahme schafft die Grundlage für sinnvolle Entscheidungen. Wir bewerten Gebäudehülle, Anlagentechnik und Nutzung im Zusammenhang und zeigen auf, welche Maßnahmen technisch, wirtschaftlich und zeitlich zusammenpassen.",
    items: [
      {
        id: "wohngebaeude",
        title: "Energieberatung für Wohngebäude",
        navLabel: "Energieberatung für Wohngebäude",
        text: [
          "Sie möchten Ihr Eigenheim oder ein Mehrfamilienhaus energetisch verbessern? Wir betrachten Gebäudehülle, Heizung und Nutzung gemeinsam, vergleichen geeignete Maßnahmen und erläutern Einsparpotenziale und Kosten.",
          "So können Sie entscheiden, welche Maßnahmen sich kurzfristig umsetzen lassen und welche Schritte langfristig sinnvoll sind.",
        ],
        links: [],
        cta: { label: "Beratung für ein Wohngebäude anfragen", href: form("wohngebaeude") },
        image: pics.wohngebaeude,
      },
      {
        id: "isfp",
        title: "Individueller Sanierungsfahrplan",
        navLabel: "Individueller Sanierungsfahrplan",
        text: [
          "Ein individueller Sanierungsfahrplan zeigt, wie Sie Ihr Wohngebäude schrittweise energetisch verbessern können. Wir erfassen den aktuellen Zustand, entwickeln aufeinander abgestimmte Maßnahmen und erläutern deren empfohlene Reihenfolge.",
          "Der Sanierungsfahrplan bietet Orientierung für einzelne Maßnahmen und unterstützt die langfristige Entwicklung des Gebäudes.",
        ],
        links: [],
        cta: { label: "Individuellen Sanierungsfahrplan anfragen", href: form("isfp") },
        image: pics.isfp,
      },
      {
        id: "industrie-gewerbe",
        title: "Energieberatung für Industrie und Gewerbe",
        navLabel: "Energieberatung für Industrie und Gewerbe",
        text: [
          "Büro-, Gewerbe- und Industriegebäude stellen je nach Nutzung unterschiedliche Anforderungen an Gebäudehülle, Anlagentechnik und Wärmeversorgung. Wir analysieren die energetische Ausgangssituation und entwickeln geeignete Sanierungs- und Versorgungskonzepte.",
          "Unternehmen und Bestandshalter erhalten mit dem Sanierungsbericht eine fundierte Grundlage, um Maßnahmen, Investitionen und mögliche Förderwege zu priorisieren.",
        ],
        links: [{ label: "Sanierungspflicht-Check: Ist Ihr Gebäude betroffen?", href: "/sanierungspflicht-check" }],
        cta: { label: "Energieberatung für Industrie und Gewerbe anfragen", href: form("industrie-gewerbe") },
        image: pics.industrie,
      },
      {
        id: "oeffentliche-gebaeude",
        title: "Energieberatung für öffentliche Gebäude",
        navLabel: "Energieberatung für öffentliche Gebäude",
        text: [
          "Schulen, Verwaltungsgebäude und weitere öffentliche Liegenschaften haben unterschiedliche Nutzungszeiten, technische Anforderungen und Entscheidungswege. Wir bewerten Gebäudehülle, Anlagentechnik und Nutzung im Zusammenhang.",
          "Kommunen und öffentliche Einrichtungen erhalten mit dem Sanierungsbericht eine nachvollziehbare Grundlage, um Sanierungsmaßnahmen, Versorgungslösungen und Investitionen schrittweise zu priorisieren.",
        ],
        links: [{ label: "Sanierungspflicht-Check: Ist Ihr Gebäude betroffen?", href: "/sanierungspflicht-check" }],
        cta: { label: "Energieberatung für ein öffentliches Gebäude anfragen", href: form("oeffentliche-gebaeude") },
        image: pics.oeffentlich,
      },
      {
        id: "energieausweise",
        title: "Energieausweise",
        navLabel: "Energieausweise",
        text: [
          "Wir erstellen Energieausweise für Wohn- und Nichtwohngebäude. Gemeinsam klären wir, welche Ausweisart für das jeweilige Gebäude erforderlich und zulässig ist und welche Unterlagen dafür benötigt werden.",
          "Der Energieausweis macht die energetischen Kennwerte eines Gebäudes sichtbar. Für konkrete Sanierungsentscheidungen empfehlen wir eine ergänzende Energieberatung.",
        ],
        links: [],
        cta: { label: "Energieausweis anfragen", href: form("energieausweis") },
        image: pics.energieausweise,
      },
    ],
  },
  {
    id: "konzepte-baubegleitung",
    title: "Energetische Konzepte und Baubegleitung",
    intro:
      "Wir entwickeln energetische Konzepte und begleiten deren fachgerechte Umsetzung. Im Mittelpunkt stehen die energetischen Anforderungen, das Zusammenspiel der Maßnahmen und die Qualitätssicherung. Die detaillierte Planung der technischen Gebäudeausrüstung und die Ausführungsplanung erfolgen durch die jeweils zuständigen Fachplanungsbüros und ausführenden Unternehmen.",
    items: [
      {
        id: "heizung-waermeversorgung",
        title: "Konzepte für Heizung und Wärmeversorgung",
        navLabel: "Konzepte für Heizung und Wärmeversorgung",
        text: [
          "Vor einem Heizungstausch untersuchen wir den Wärmebedarf und die Randbedingungen des Gebäudes. Wir vergleichen geeignete Versorgungslösungen und berücksichtigen dabei auch geplante Verbesserungen der Gebäudehülle.",
          "So lässt sich die zukünftige Wärmeversorgung auf das Gebäude, seine Nutzung und die langfristige Entwicklung des Wärmebedarfs abstimmen.",
        ],
        links: [],
        cta: { label: "Wärmeversorgungskonzept anfragen", href: form("waermeversorgung") },
        image: pics.heizung,
      },
      {
        id: "fachplanung-baubegleitung",
        title: "Energetische Fachplanung und Baubegleitung",
        navLabel: "Energetische Fachplanung und Baubegleitung",
        text: [
          "Wir konkretisieren die energetischen Anforderungen an die vorgesehenen Maßnahmen und begleiten deren Umsetzung mit den vereinbarten Prüfungen.",
          "Dazu können die Abstimmung energetisch relevanter Details, Kontrollen vor Ort sowie die Dokumentation für Förderverfahren gehören. Umfang und Schnittstellen zu Fachplanungsbüros und ausführenden Unternehmen werden vor Projektbeginn gemeinsam festgelegt.",
        ],
        links: [],
        cta: { label: "Fachplanung und Baubegleitung anfragen", href: form("fachplanung-baubegleitung") },
        image: pics.fachplanung,
      },
    ],
  },
  {
    id: "foerderung-nachhaltigkeit",
    title: "Förderung und Nachhaltigkeit",
    intro:
      "Förderbedingungen und Nachhaltigkeitsanforderungen sollten frühzeitig berücksichtigt werden. Wir prüfen geeignete Förderwege, unterstützen bei technischen Nachweisen und betrachten bei Bedarf auch die Umweltwirkungen über den gesamten Lebenszyklus eines Gebäudes.",
    items: [
      {
        id: "foerderberatung",
        title: "Förderberatung und Antragsbegleitung",
        navLabel: "Förderberatung und Antragsbegleitung",
        text: [
          "Wir prüfen, welche Förderprogramme grundsätzlich zu Ihrem Vorhaben passen, und begleiten die erforderlichen technischen Nachweise und Antragsunterlagen im vereinbarten Leistungsumfang.",
          "Dabei klären wir frühzeitig die Voraussetzungen sowie die notwendige Reihenfolge von Antrag, Beauftragung und Umsetzung. Die Förderentscheidung selbst liegt beim jeweiligen Fördermittelgeber.",
        ],
        links: [],
        cta: { label: "Fördermöglichkeiten prüfen lassen", href: form("foerderberatung") },
        image: pics.foerderberatung,
      },
      {
        id: "lca-nachhaltigkeit",
        title: "Lebenszyklusanalyse (LCA) und Nachhaltigkeit",
        navLabel: "Lebenszyklusanalyse und Nachhaltigkeit",
        text: [
          "Eine Lebenszyklusanalyse (Life Cycle Assessment, LCA) betrachtet die Umweltwirkungen eines Gebäudes von der Herstellung der Baustoffe über die Nutzung bis zum Rückbau.",
          "Wir vergleichen Varianten und erstellen Ökobilanzen, beispielsweise im Rahmen des Qualitätssiegels Nachhaltiges Gebäude (QNG). Erforderliche Zertifizierungen stimmen wir mit den zuständigen Zertifizierungsstellen ab.",
        ],
        links: [],
        cta: { label: "Nachhaltigkeitsberatung anfragen", href: form("lca") },
        image: pics.lca,
      },
    ],
  },
  {
    id: "quartiere",
    title: "Quartiere und Kommunen",
    intro:
      "Die Wärmewende erfordert Lösungen, die über einzelne Gebäude hinausgehen. Wir untersuchen Wärmebedarfe, Infrastrukturen und lokale Potenziale, entwickeln strategische und technische Konzepte und begleiten Kommunen und weitere Beteiligte bei der Vorbereitung der Umsetzung.",
    items: [
      {
        id: "energiekonzepte",
        title: "Energiekonzepte",
        navLabel: "Energiekonzepte",
        text: [
          "Ob Bestandsquartier, kommunaler Gebäudebestand oder Neubauentwicklung: Wir erfassen Energiebedarfe, vergleichen dezentrale und gemeinsame Versorgungsoptionen und bewerten deren technische und wirtschaftliche Rahmenbedingungen.",
          "Daraus entwickeln wir Konzepte für Wärme, Kälte und Strom, die Gebäude, Nutzungen und lokale Potenziale zusammenführen.",
        ],
        links: [],
        cta: { label: "Energiekonzept anfragen", href: form("energiekonzept") },
        image: pics.quartiere,
      },
      {
        id: "sanierungsmanagement",
        title: "Energetisches Sanierungsmanagement",
        navLabel: "Energetisches Sanierungsmanagement",
        text: [
          "Das energetische Sanierungsmanagement unterstützt dabei, ein bestehendes Quartierskonzept in konkrete Maßnahmen zu überführen. Wir strukturieren die nächsten Schritte, koordinieren Beteiligte und begleiten die Vorbereitung und Weiterentwicklung einzelner Projekte.",
          "Dazu können die Ansprache von Eigentümerinnen und Eigentümern, die Vorbereitung von Informationsangeboten, die Unterstützung bei Förderfragen und die Dokumentation des Umsetzungsfortschritts gehören.",
        ],
        links: [],
        cta: { label: "Sanierungsmanagement anfragen", href: form("sanierungsmanagement") },
        image: pics.sanierungsmanagement,
      },
      {
        id: "vorstudien-beteiligung",
        title: "Vorstudien und Beteiligung",
        navLabel: "Vorstudien und Beteiligung",
        text: [
          "Wir untersuchen frühzeitig, ob eine gemeinschaftliche Wärmeversorgung technisch, wirtschaftlich und organisatorisch sinnvoll ist. Dazu analysieren wir die Wärmebedarfe, potenzielle Abnahmemengen, mögliche Wärmequellen, Netzstrukturen und Betreibermodelle.",
          "Durch die gezielte Einbindung von Eigentümerinnen und Eigentümern, Unternehmen und weiteren Akteuren, etwa durch Befragungen und Beteiligungsformate, schaffen wir eine fundierte Entscheidungsgrundlage für die nächsten Projektschritte.",
        ],
        links: [],
        cta: { label: "Vorstudie anfragen", href: form("vorstudie") },
        image: pics.vorstudien,
      },
      {
        id: "waerme-kaeltenetze",
        title: "Wärme- und Kältenetze",
        navLabel: "Wärme- und Kältenetze",
        text: [
          "Wir begleiten die Entwicklung und Weiterentwicklung nachhaltiger Wärme- und Kältenetze. Machbarkeits- und Transformationsstudien verbinden die Analyse von Wärmequellen und Versorgungsbedarfen mit technischen Versorgungskonzepten und wirtschaftlichen Bewertungen.",
          "Dabei entwickeln und vergleichen wir Versorgungsvarianten und schaffen die Grundlagen für die anschließende Planung und Umsetzung.",
        ],
        links: [],
        cta: { label: "Wärmenetzprojekt besprechen", href: form("waermenetz") },
        image: pics.waermenetze,
      },
      {
        id: "foerderstrategien",
        title: "Förderstrategien",
        navLabel: "Förderstrategien",
        text: [
          "Wir identifizieren geeignete Förderprogramme für Wärme- und Kältenetzprojekte und entwickeln darauf abgestimmte Förderstrategien. Dabei berücksichtigen wir insbesondere die Bundesförderung für effiziente Wärmenetze (BEW) sowie weitere relevante Fördermöglichkeiten.",
          "Wir prüfen Fördervoraussetzungen, unterstützen bei der Antragstellung und stimmen die nächsten Planungs- und Umsetzungsschritte auf die jeweiligen Förderbedingungen ab.",
        ],
        links: [],
        cta: { label: "Fördermöglichkeiten für ein Quartiersprojekt prüfen", href: form("foerderstrategie-quartier") },
        image: pics.foerderstrategien,
      },
      {
        id: "kommunale-waermeplanung",
        title: "Kommunale Wärmeplanung",
        navLabel: "Kommunale Wärmeplanung",
        text: [
          "Die kommunale Wärmeplanung schafft Orientierung für die zukünftige Wärmeversorgung einer Kommune. Wir analysieren den Bestand, untersuchen lokale Potenziale und entwickeln Versorgungsszenarien sowie priorisierte Maßnahmen.",
          "Damit erhalten Kommunen eine strategische Grundlage für weiterführende Untersuchungen, konkrete Energieprojekte und die schrittweise Umsetzung der Wärmewende.",
        ],
        links: [],
        cta: { label: "Kommunale Wärmeplanung besprechen", href: form("kommunale-waermeplanung") },
        image: pics.kommunaleWaermeplanung,
      },
    ],
  },
];

/** Order used in the "Quartiere und Kommunen" menus (differs from the page order). */
const quartiereMenuOrder = [
  "kommunale-waermeplanung",
  "energiekonzepte",
  "sanierungsmanagement",
  "waerme-kaeltenetze",
  "vorstudien-beteiligung",
  "foerderstrategien",
];

/** Service areas in the requested language (hrefs are language-neutral). */
export function getAreas(lang: Lang): ServiceArea[] {
  if (lang === "de") return areasDe;
  return areasDe.map((a) => {
    const ea = servicesEn[a.id];
    return {
      ...a,
      title: ea.title,
      intro: ea.intro ?? a.intro,
      items: a.items.map((i) => {
        const e = servicesEn[i.id];
        return {
          ...i,
          title: e.title,
          navLabel: e.navLabel ?? e.title,
          text: e.text ?? i.text,
          links: i.links.map((l, n) => ({ ...l, label: e.links?.[n] ?? l.label })),
          cta: { ...i.cta, label: e.cta ?? i.cta.label },
        };
      }),
    };
  });
}

export interface MenuGroup {
  title: string;
  href: string;
  items: Link[];
}

const toLink = (i: ServiceItem): Link => ({ label: i.navLabel, href: `/services#${i.id}` });

/** Dropdown content for the two service entries in the main navigation. */
export function getMenus(lang: Lang): { gebaeude: MenuGroup[]; quartiere: MenuGroup[] } {
  const areas = getAreas(lang);
  const area = (id: string) => areas.find((a) => a.id === id)!;
  const item = (id: string) => areas.flatMap((a) => a.items).find((i) => i.id === id)!;
  return {
    gebaeude: ["energieberatung", "konzepte-baubegleitung", "foerderung-nachhaltigkeit"].map((id) => ({
      title: area(id).title,
      href: `/services#${id}`,
      items: area(id).items.map(toLink),
    })),
    quartiere: [
      {
        title: area("quartiere").title,
        href: "/services#quartiere",
        items: quartiereMenuOrder.map((id) => toLink(item(id))),
      },
    ],
  };
}
