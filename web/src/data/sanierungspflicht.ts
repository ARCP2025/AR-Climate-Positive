// Copy and question set for the renovation obligation check
// (/sanierungspflicht-check and /en/sanierungspflicht-check).
// Legal basis: § 40 GModG, as of December 2026. The scoring logic lives in
// src/views/Sanierungspflicht.astro and must stay in step with these keys.
import type { Lang } from "../i18n";

export interface Option {
  value: string;
  label: string;
  hint?: string;
}
export interface Question {
  id: string;
  title: string;
  help?: string;
  options: Option[];
}

const de = {
  title: "Sanierungspflicht-Check für Nichtwohngebäude | ARC+",
  description: "Ist Ihr Nichtwohngebäude von den neuen Mindeststandards nach § 40 GModG betroffen? Unverbindliche Ersteinschätzung in zwei Minuten.",
  eyebrow: "Gebäudemodernisierungsgesetz · § 40 GModG",
  h1: "Sanierungspflicht-Check für Nichtwohngebäude",
  lead: "Ab 2030 gelten für bestehende Nichtwohngebäude Mindeststandards für die Energieeffizienz. In zwei Minuten erhalten Sie eine erste, unverbindliche Einschätzung, ob Ihr Gebäude betroffen sein könnte.",
  start: "Check starten",
  facts: [
    { value: "2027", label: "Neue Energieausweise für Nichtwohngebäude nur noch als Bedarfsausweis" },
    { value: "2030", label: "Die energetisch schlechtesten 16 % aller Nichtwohngebäude müssen saniert sein" },
    { value: "2033", label: "Die energetisch schlechtesten 26 % aller Nichtwohngebäude müssen saniert sein" },
  ],
  stepOf: "Frage {n}",
  back: "Zurück",
  next: "Weiter",
  evaluate: "Auswerten",
  optional: "optional",

  questions: [
    {
      id: "nutzung",
      title: "Wie wird das Gebäude überwiegend genutzt?",
      help: "Nichtwohngebäude sind z. B. Rathaus, Schule, Kita, Turnhalle, Feuerwehr, Bauhof, Büro, Laden, Praxis, Hotel oder Halle.",
      options: [
        { value: "nwg", label: "Nichtwohngebäude" },
        { value: "gemischt", label: "Gemischt genutzt", hint: "z. B. Laden oder Büro im Erdgeschoss, Wohnungen darüber" },
        { value: "wohn", label: "Reines Wohngebäude" },
      ],
    },
    {
      id: "ausnahme",
      title: "Trifft eine dieser Besonderheiten zu?",
      help: "Für bestimmte Gebäude sieht das Gesetz Ausnahmen vor.",
      options: [
        { value: "denkmal", label: "Das Gebäude ist ein Baudenkmal" },
        { value: "abriss", label: "Der Abriss ist geplant" },
        { value: "betrieb", label: "Industriegebäude, Werkstatt oder landwirtschaftliches Gebäude mit geringem Energiebedarf" },
        { value: "klein", label: "Freistehendes Gebäude unter 50 m²" },
        { value: "kirche", label: "Kirche oder anderes Gebäude, das dem Gottesdienst oder religiösen Zwecken gewidmet ist" },
        { value: "keine", label: "Nein, nichts davon" },
      ],
    },
    {
      id: "baujahr",
      title: "Wann wurde das Gebäude gebaut?",
      options: [
        { value: "vor1977", label: "Vor 1977", hint: "vor der ersten Wärmeschutzverordnung" },
        { value: "1977_1995", label: "1977 bis 1995" },
        { value: "ab1996", label: "1996 oder später" },
        { value: "unbekannt", label: "Unbekannt" },
      ],
    },
    {
      id: "sanierung",
      title: "Wurde die Gebäudehülle seit 1995 energetisch saniert?",
      help: "Gemeint sind Dämmung von Dach bzw. oberster Geschossdecke und Fassade sowie neue Fenster.",
      options: [
        { value: "umfassend", label: "Ja, umfassend", hint: "Dach, Fassade und Fenster" },
        { value: "teilweise", label: "Teilweise", hint: "z. B. nur Fenster oder nur Dach" },
        { value: "nein", label: "Nein" },
        { value: "unbekannt", label: "Unbekannt" },
      ],
    },
    {
      id: "heizung",
      title: "Womit wird das Gebäude überwiegend beheizt?",
      options: [
        { value: "gas", label: "Erdgas" },
        { value: "oel", label: "Heizöl" },
        { value: "strom", label: "Strom-Direktheizung", hint: "z. B. Nachtspeicher, Elektro-Heizstrahler" },
        { value: "wp", label: "Wärmepumpe" },
        { value: "biomasse", label: "Holz, Pellets oder Hackschnitzel" },
        { value: "fernwaerme", label: "Fernwärme oder Nahwärme" },
        { value: "sonstige", label: "Kombination oder sonstiges" },
        { value: "unbekannt", label: "Unbekannt" },
      ],
    },
    {
      id: "ausweis",
      title: "Gibt es einen Energieausweis für das Gebäude?",
      options: [
        { value: "bedarf", label: "Ja, einen Bedarfsausweis" },
        { value: "verbrauch", label: "Ja, einen Verbrauchsausweis" },
        { value: "keiner", label: "Nein" },
        { value: "unbekannt", label: "Weiß ich nicht" },
      ],
    },
    {
      id: "eigentuemer",
      title: "Wer ist Eigentümer?",
      options: [
        { value: "kommune", label: "Kommune, Landkreis oder Zweckverband" },
        { value: "unternehmen", label: "Unternehmen" },
        { value: "verein", label: "Kirche, Verein oder gemeinnützige Einrichtung" },
        { value: "privat", label: "Privatperson" },
      ],
    },
  ] as Question[],

  kennwerte: {
    title: "Größe, Verbrauch und Heizleistung",
    help: "Freiwillig. Damit können wir den Verbrauch grob einordnen. Den Verbrauch finden Sie auf der Jahresabrechnung für Gas, Öl oder Fernwärme.",
    flaeche: "Beheizte Fläche in m²",
    flaecheHint: "z. B. 1200",
    verbrauch: "Wärmeverbrauch in kWh pro Jahr",
    verbrauchHint: "z. B. 180000",
    leistung: "Nennleistung der Heizungsanlage",
    leistungHelp: "Steht auf dem Typenschild des Heizkessels bzw. der Wärmepumpe oder im Wartungsprotokoll. Über 70 kW haben in der Regel Gebäude ab etwa 1.000 bis 1.500 m² beheizter Fläche.",
    leistungOptions: [
      { value: "ueber70", label: "Über 70 kW" },
      { value: "bis70", label: "Bis 70 kW" },
      { value: "unbekannt", label: "Unbekannt" },
    ],
  },

  resultEyebrow: "Ihre Ersteinschätzung",
  meaning: "Was das für Sie bedeutet",
  deadlines: "Die Fristen im Überblick",
  deadlineHead: ["Ab", "Anforderung an jedes einzelne Gebäude"],
  deadlineRows: [
    ["1.1.2027", "Neue Energieausweise für Nichtwohngebäude nur noch als Bedarfsausweis"],
    ["Ende 2029", "Gebäudeautomation für Heizungsanlagen über 70 kW Nennleistung (§ 56 GModG)"],
    ["1.1.2030", "Primärenergiebedarf höchstens 3,5-fach des Referenzgebäudes (Klasse G)"],
    ["1.1.2033", "Primärenergiebedarf höchstens 2,95-fach des Referenzgebäudes (Klasse F)"],
  ],
  noPortfolio: "Ein Ausgleich innerhalb eines Gebäudebestands ist nicht vorgesehen: Jedes Gebäude muss den Wert für sich einhalten.",
  nextSteps: "Nächste Schritte",
  kennwertLabel: "Wärmeverbrauch",
  kennwertHigh: "Das ist für die meisten Nichtwohngebäude ein hoher Wert. Er ist nur ein Hinweis: Maßgeblich ist der berechnete Primärenergiebedarf, nicht der gemessene Verbrauch.",
  kennwertLow: "Der Wert ist nur ein grober Hinweis. Maßgeblich ist der berechnete Primärenergiebedarf, nicht der gemessene Verbrauch.",
  restart: "Check neu starten",
  ctaContact: "Angaben übermitteln und Erstgespräch vereinbaren",

  levels: {
    wohn: {
      label: "Nicht betroffen",
      title: "Die Sanierungspflicht nach § 40 GModG gilt nur für Nichtwohngebäude.",
      text: "Für reine Wohngebäude gibt es derzeit keine vergleichbare Pflicht zur Sanierung des Bestands.",
    },
    kirche: {
      label: "Nicht betroffen",
      title: "Gebäude, die dem Gottesdienst oder anderen religiösen Zwecken gewidmet sind, fallen nicht unter das Gebäudemodernisierungsgesetz.",
      text: "Nach § 2 Abs. 2 Nr. 7 GModG gelten für sie weder die Sanierungspflicht nach § 40 noch die Pflichten zum Bedarfsausweis oder zur Gebäudeautomation.",
    },
    ausgenommen: {
      label: "Voraussichtlich ausgenommen",
      title: "Für {name} sieht das Gesetz eine Ausnahme vor.",
      text: "Die Ausnahme sollte dokumentiert werden, damit Sie sie bei Bedarf belegen können.",
    },
    gering: {
      label: "Geringes Risiko",
      title: "Ihr Gebäude erfüllt die Mindeststandards voraussichtlich.",
      text: "Gebäude ab Baujahr 1996 bzw. mit Wärmeschutz auf dem Stand von 1995, die überwiegend mit Wärmepumpe, Biomasse oder Fernwärme beheizt werden, gelten nach dem Gesetz als erfüllt.",
    },
    pruefen: {
      label: "Prüfung empfohlen",
      title: "Ihr Gebäude gehört wahrscheinlich nicht zu den schlechtesten, eine Prüfung ist aber sinnvoll.",
      textModern: "Der Wärmeschutz spricht für Ihr Gebäude. Bei fossiler Heizung hängt das Ergebnis vom berechneten Primärenergiebedarf ab.",
      textErneuerbar: "Die Heizung spricht für Ihr Gebäude. Bei älterer, wenig sanierter Gebäudehülle hängt das Ergebnis vom berechneten Primärenergiebedarf ab.",
    },
    erhoeht: {
      label: "Erhöhtes Risiko",
      title: "Ihr Gebäude könnte die Mindeststandards ab 2030 oder 2033 verfehlen.",
      text: "Ob es zu den schlechtesten 16 % (Frist 2030) oder 26 % (Frist 2033) gehört, lässt sich nur mit einer Bedarfsberechnung sicher sagen.",
    },
    hoch: {
      label: "Hohes Risiko",
      title: "Ihr Gebäude könnte zu den Gebäuden gehören, die bis 2030 saniert werden müssen.",
      text: "Baujahr, Sanierungsstand und Heizung sind typisch für Gebäude, die die Mindeststandards ohne Maßnahmen verfehlen. Bis 2030 bleibt für Planung, Förderung und Umsetzung wenig Zeit.",
    },
  },
  exceptionNames: {
    denkmal: "Baudenkmale",
    abriss: "Gebäude, deren Abriss geplant ist",
    betrieb: "Betriebsgebäude mit geringem Energiebedarf",
    klein: "freistehende Gebäude unter 50 m²",
  },
  notes: {
    wohnIsfp: "Für Wohngebäude ist ein individueller Sanierungsfahrplan (iSFP) der richtige Einstieg. Er ist Voraussetzung für zusätzliche Förderung bei Einzelmaßnahmen.",
    wohnWeg: "Für Eigentümergemeinschaften und Mehrfamilienhäuser beraten wir auch zur Umsetzung in der Eigentümerversammlung.",
    betrieb: "Was als „geringer Energiebedarf“ gilt, sollte im Einzelfall geprüft werden. Beheizte Büro- oder Sozialräume im selben Gebäude können die Einordnung ändern.",
    abriss: "Die Ausnahme setzt voraus, dass der Abriss tatsächlich vorgesehen ist. Verschiebt er sich, kann die Pflicht wieder greifen.",
    denkmal: "Auch bei Baudenkmalen lohnt sich ein Blick auf denkmalverträgliche Maßnahmen, etwa an der Heizung oder Anlagentechnik.",
    kircheAndere: "Die Ausnahme gilt nur für das Gotteshaus selbst. Gemeindehaus, Pfarrbüro, Kita, Jugendheim oder Verwaltungsgebäude sind normale Nichtwohngebäude und können unter die Sanierungspflicht fallen.",
    kircheWidmung: "Maßgeblich ist die Widmung. Eine entwidmete Kirche, die heute anders genutzt wird, fällt nicht mehr unter die Ausnahme. Häufig greift dann aber die Ausnahme für Baudenkmale.",
    baujahr: "Das Baujahr ist für die Einstufung wichtig. Es steht oft in der Bauakte oder im Grundbuch.",
    strom: "Strom-Direktheizungen haben einen hohen Primärenergiefaktor und verschlechtern die Einstufung deutlich.",
    fossil: "Ein Wechsel auf Wärmepumpe oder ein Anschluss an ein Wärmenetz kann die Einstufung stark verbessern. Prüfen Sie, ob Ihre kommunale Wärmeplanung ein Wärmenetz in der Nähe vorsieht.",
    verbrauchsausweis: "Ein Verbrauchsausweis reicht für die Bewertung nicht aus, weil er den berechneten Bedarf nicht zeigt. Ab 2027 werden für Nichtwohngebäude nur noch Bedarfsausweise ausgestellt.",
    keinAusweis: "Ohne Bedarfsausweis lässt sich die Einstufung nicht verbindlich feststellen. Ab 2027 werden für Nichtwohngebäude nur noch Bedarfsausweise ausgestellt.",
    bedarfsausweis: "Ihr vorhandener Bedarfsausweis enthält den Primärenergiebedarf. Damit können wir die Einstufung schnell prüfen. Ältere Ausweise müssen gegebenenfalls auf die neuen Effizienzklassen umgerechnet werden.",
    automation: "Gebäudeautomation: Nichtwohngebäude mit einer Heizungsanlage über 70 kW Nennleistung müssen bis Ende 2029 mit einem System zur Gebäudeautomatisierung und -steuerung ausgestattet sein (§ 56 GModG). Es muss unter anderem die Energieverbräuche überwachen und Effizienzverluste erkennen. Diese Pflicht gilt unabhängig von der Sanierungspflicht.",
    automationUnknown: "Gebäudeautomation: Liegt die Nennleistung Ihrer Heizungsanlage über 70 kW, muss das Gebäude bis Ende 2029 mit einem System zur Gebäudeautomatisierung und -steuerung ausgestattet sein (§ 56 GModG). Bei Ihrer Gebäudegröße ist das wahrscheinlich.",
    foerderung: "Die Energieberatung für Nichtwohngebäude wird vom Bund bezuschusst (derzeit 50 % des Honorars). Für die Umsetzung stehen Förderprogramme für Einzelmaßnahmen und Komplettsanierungen zur Verfügung.",
  },
  steps: {
    wohn: "Lassen Sie sich zu einem Sanierungsfahrplan beraten. Die Energieberatung wird vom Bund bezuschusst.",
    kirche: "Für Gemeindehaus, Pfarrbüro, Kita und weitere Gebäude der Gemeinde den Check jeweils einzeln durchführen.",
    dokumentieren: "Ausnahmegrund schriftlich festhalten (z. B. Denkmalliste, Abrissbeschluss, Nutzungsbeschreibung).",
    nachweise: "Nachweise sichern: Baujahr bzw. Sanierungsunterlagen und Art der Heizung.",
    ausweisPruefen: "Mit einem Bedarfsausweis klären, in welcher Effizienzklasse das Gebäude liegt.",
    ausweisZeitnah: "Zeitnah einen Bedarfsausweis erstellen lassen, um die Einstufung zu klären.",
    ausweis: "Einen Bedarfsausweis erstellen lassen, um die Einstufung zu klären.",
    fahrplan2030: "Auf dieser Grundlage einen Sanierungsfahrplan mit Kosten, Förderung und Reihenfolge der Maßnahmen erarbeiten.",
    fahrplan2033: "Bei Bedarf einen Sanierungsfahrplan erarbeiten, der die Frist 2033 berücksichtigt.",
    automation: "Prüfen, welches System zur Gebäudeautomation bis Ende 2029 nachgerüstet werden muss, und das mit der Sanierungsplanung abstimmen.",
    kwp: "Die Ergebnisse mit der kommunalen Wärmeplanung abstimmen, damit Heizungsentscheidungen zu geplanten Wärmenetzen passen.",
    arc: "Rückmeldung von ARC+ anfordern: Wir sehen uns Ihre Angaben an und schlagen das passende Vorgehen vor.",
  },

  formTitle: "Kostenlose Rückmeldung von ARC+",
  formIntro: "Wir prüfen Ihre Angaben und melden uns persönlich mit einer fachlichen Einschätzung und einem Vorschlag für das weitere Vorgehen. Ihre Antworten aus dem Check werden mitgesendet.",
  phone: "Telefon",
  phonePlaceholder: "Für Rückfragen",
  messagePlaceholder: "z. B. Art des Gebäudes, geplante Maßnahmen, Fragen",
  summaryHeading: "Angaben aus dem Sanierungspflicht-Check",
  summaryResult: "Ergebnis",
  summaryArea: "Fläche",
  summaryConsumption: "Wärmeverbrauch",
  summaryKennwert: "Kennwert",
  summaryOutput: "Nennleistung Heizung",
  noMessage: "(keine Nachricht)",
  successText: "Vielen Dank für Ihre Anfrage. Wir haben Ihre Angaben erhalten und melden uns persönlich bei Ihnen.",

  disclaimer: "Unverbindliche Ersteinschätzung auf Grundlage von § 40 Gebäudemodernisierungsgesetz (GModG), Stand Dezember 2026. Sie ersetzt keine Berechnung nach DIN V 18599 und keine Rechtsberatung. Ob ein Gebäude die Mindeststandards einhält, lässt sich verbindlich nur mit einem Bedarfsausweis feststellen.",
};

type Copy = typeof de;

const en: Copy = {
  title: "Renovation obligation check for non-residential buildings | ARC+",
  description: "Is your non-residential building affected by the new minimum standards under Section 40 GModG? A free, non-binding first assessment in two minutes.",
  eyebrow: "Building Modernisation Act · Section 40 GModG",
  h1: "Renovation obligation check for non-residential buildings",
  lead: "From 2030, minimum energy performance standards apply to existing non-residential buildings in Germany. In two minutes you get a first, non-binding assessment of whether your building could be affected.",
  start: "Start the check",
  facts: [
    { value: "2027", label: "New energy certificates for non-residential buildings only as asset ratings" },
    { value: "2030", label: "The worst-performing 16 % of all non-residential buildings must be renovated" },
    { value: "2033", label: "The worst-performing 26 % of all non-residential buildings must be renovated" },
  ],
  stepOf: "Question {n}",
  back: "Back",
  next: "Next",
  evaluate: "Show result",
  optional: "optional",

  questions: [
    {
      id: "nutzung",
      title: "What is the building mainly used for?",
      help: "Non-residential buildings include town halls, schools, nurseries, sports halls, fire stations, depots, offices, shops, practices, hotels and halls.",
      options: [
        { value: "nwg", label: "Non-residential building" },
        { value: "gemischt", label: "Mixed use", hint: "e.g. shop or office on the ground floor, flats above" },
        { value: "wohn", label: "Purely residential building" },
      ],
    },
    {
      id: "ausnahme",
      title: "Does any of the following apply?",
      help: "The law provides exemptions for certain buildings.",
      options: [
        { value: "denkmal", label: "The building is a listed monument" },
        { value: "abriss", label: "Demolition is planned" },
        { value: "betrieb", label: "Industrial building, workshop or agricultural building with low energy demand" },
        { value: "klein", label: "Detached building under 50 m²" },
        { value: "kirche", label: "Church or other building dedicated to worship or religious purposes" },
        { value: "keine", label: "No, none of these" },
      ],
    },
    {
      id: "baujahr",
      title: "When was the building built?",
      options: [
        { value: "vor1977", label: "Before 1977", hint: "before the first thermal insulation regulation" },
        { value: "1977_1995", label: "1977 to 1995" },
        { value: "ab1996", label: "1996 or later" },
        { value: "unbekannt", label: "Unknown" },
      ],
    },
    {
      id: "sanierung",
      title: "Has the building envelope been renovated since 1995?",
      help: "This means insulation of the roof or top floor ceiling and the façade, and new windows.",
      options: [
        { value: "umfassend", label: "Yes, fully", hint: "roof, façade and windows" },
        { value: "teilweise", label: "Partly", hint: "e.g. only windows or only the roof" },
        { value: "nein", label: "No" },
        { value: "unbekannt", label: "Unknown" },
      ],
    },
    {
      id: "heizung",
      title: "How is the building mainly heated?",
      options: [
        { value: "gas", label: "Natural gas" },
        { value: "oel", label: "Heating oil" },
        { value: "strom", label: "Direct electric heating", hint: "e.g. storage heaters, electric radiant heaters" },
        { value: "wp", label: "Heat pump" },
        { value: "biomasse", label: "Wood, pellets or wood chips" },
        { value: "fernwaerme", label: "District or local heating" },
        { value: "sonstige", label: "Combination or other" },
        { value: "unbekannt", label: "Unknown" },
      ],
    },
    {
      id: "ausweis",
      title: "Is there an energy performance certificate for the building?",
      options: [
        { value: "bedarf", label: "Yes, an asset rating (Bedarfsausweis)" },
        { value: "verbrauch", label: "Yes, an operational rating (Verbrauchsausweis)" },
        { value: "keiner", label: "No" },
        { value: "unbekannt", label: "Not sure" },
      ],
    },
    {
      id: "eigentuemer",
      title: "Who owns the building?",
      options: [
        { value: "kommune", label: "Municipality, district or special-purpose association" },
        { value: "unternehmen", label: "Company" },
        { value: "verein", label: "Church, association or non-profit organisation" },
        { value: "privat", label: "Private individual" },
      ],
    },
  ],

  kennwerte: {
    title: "Size, consumption and heating output",
    help: "Optional. This lets us roughly classify the consumption. You will find it on the annual bill for gas, oil or district heating.",
    flaeche: "Heated floor area in m²",
    flaecheHint: "e.g. 1200",
    verbrauch: "Heat consumption in kWh per year",
    verbrauchHint: "e.g. 180000",
    leistung: "Rated output of the heating system",
    leistungHelp: "Shown on the type plate of the boiler or heat pump, or in the service report. Buildings with more than about 1,000 to 1,500 m² of heated floor area usually exceed 70 kW.",
    leistungOptions: [
      { value: "ueber70", label: "Above 70 kW" },
      { value: "bis70", label: "Up to 70 kW" },
      { value: "unbekannt", label: "Unknown" },
    ],
  },

  resultEyebrow: "Your first assessment",
  meaning: "What this means for you",
  deadlines: "Deadlines at a glance",
  deadlineHead: ["From", "Requirement for each individual building"],
  deadlineRows: [
    ["1 Jan 2027", "New energy certificates for non-residential buildings only as asset ratings"],
    ["End of 2029", "Building automation for heating systems above 70 kW rated output (Section 56 GModG)"],
    ["1 Jan 2030", "Primary energy demand at most 3.5 times the reference building (class G)"],
    ["1 Jan 2033", "Primary energy demand at most 2.95 times the reference building (class F)"],
  ],
  noPortfolio: "There is no balancing across a portfolio: each building must meet the threshold on its own.",
  nextSteps: "Next steps",
  kennwertLabel: "Heat consumption",
  kennwertHigh: "For most non-residential buildings this is a high value. It is only an indication: what counts is the calculated primary energy demand, not the measured consumption.",
  kennwertLow: "This value is only a rough indication. What counts is the calculated primary energy demand, not the measured consumption.",
  restart: "Restart the check",
  ctaContact: "Send details and arrange a first call",

  levels: {
    wohn: {
      label: "Not affected",
      title: "The renovation obligation under Section 40 GModG only applies to non-residential buildings.",
      text: "There is currently no comparable renovation obligation for existing purely residential buildings.",
    },
    kirche: {
      label: "Not affected",
      title: "Buildings dedicated to worship or other religious purposes are outside the scope of the Building Modernisation Act.",
      text: "Under Section 2 (2) no. 7 GModG, neither the renovation obligation under Section 40 nor the requirements for asset ratings or building automation apply to them.",
    },
    ausgenommen: {
      label: "Likely exempt",
      title: "The law provides an exemption for {name}.",
      text: "The exemption should be documented so that you can prove it if needed.",
    },
    gering: {
      label: "Low risk",
      title: "Your building is likely to meet the minimum standards.",
      text: "Buildings from 1996 onwards, or with thermal insulation at the 1995 standard, that are mainly heated by heat pump, biomass or district heating are deemed to comply under the law.",
    },
    pruefen: {
      label: "Check recommended",
      title: "Your building is probably not among the worst-performing, but a check is advisable.",
      textModern: "The thermal insulation speaks for your building. With fossil heating, the result depends on the calculated primary energy demand.",
      textErneuerbar: "The heating system speaks for your building. With an older, barely renovated envelope, the result depends on the calculated primary energy demand.",
    },
    erhoeht: {
      label: "Elevated risk",
      title: "Your building could miss the minimum standards from 2030 or 2033.",
      text: "Whether it belongs to the worst 16 % (deadline 2030) or 26 % (deadline 2033) can only be determined reliably with a demand calculation.",
    },
    hoch: {
      label: "High risk",
      title: "Your building could be one of those that must be renovated by 2030.",
      text: "Year of construction, renovation status and heating are typical of buildings that miss the minimum standards without measures. Little time remains until 2030 for planning, funding and implementation.",
    },
  },
  exceptionNames: {
    denkmal: "listed monuments",
    abriss: "buildings scheduled for demolition",
    betrieb: "operational buildings with low energy demand",
    klein: "detached buildings under 50 m²",
  },
  notes: {
    wohnIsfp: "For residential buildings, an individual refurbishment roadmap (iSFP) is the right starting point. It is a prerequisite for additional funding for individual measures.",
    wohnWeg: "For owners' associations and apartment buildings, we also advise on implementation in the owners' meeting.",
    betrieb: "What counts as “low energy demand” should be checked case by case. Heated office or staff rooms in the same building can change the classification.",
    abriss: "The exemption requires that demolition is actually planned. If it is postponed, the obligation can apply again.",
    denkmal: "Even for listed buildings it is worth looking at measures compatible with heritage protection, for example on heating or building services.",
    kircheAndere: "The exemption only covers the place of worship itself. Parish halls, parish offices, nurseries, youth centres or administrative buildings are ordinary non-residential buildings and can be subject to the renovation obligation.",
    kircheWidmung: "What counts is the dedication. A deconsecrated church that is now used differently is no longer exempt, although the exemption for listed monuments often applies instead.",
    baujahr: "The year of construction matters for the classification. It is often in the building file or land register.",
    strom: "Direct electric heating has a high primary energy factor and worsens the classification significantly.",
    fossil: "Switching to a heat pump or connecting to a heating network can improve the classification considerably. Check whether your municipal heat plan foresees a heating network nearby.",
    verbrauchsausweis: "An operational rating is not sufficient for the assessment because it does not show the calculated demand. From 2027, only asset ratings will be issued for non-residential buildings.",
    keinAusweis: "Without an asset rating, the classification cannot be determined bindingly. From 2027, only asset ratings will be issued for non-residential buildings.",
    bedarfsausweis: "Your existing asset rating contains the primary energy demand, so we can check the classification quickly. Older certificates may need to be converted to the new efficiency classes.",
    automation: "Building automation: non-residential buildings with a heating system above 70 kW rated output must be equipped with a building automation and control system by the end of 2029 (Section 56 GModG). Among other things, it must monitor energy consumption and detect efficiency losses. This obligation applies regardless of the renovation obligation.",
    automationUnknown: "Building automation: if the rated output of your heating system exceeds 70 kW, the building must be equipped with a building automation and control system by the end of 2029 (Section 56 GModG). Given the size of your building, this is likely.",
    foerderung: "Energy consulting for non-residential buildings is subsidised by the federal government (currently 50 % of the fee). Funding programmes are available for individual measures and complete renovations.",
  },
  steps: {
    wohn: "Get advice on an individual refurbishment roadmap. Energy consulting is subsidised by the federal government.",
    kirche: "Run the check separately for the parish hall, parish office, nursery and other buildings of the parish.",
    dokumentieren: "Record the reason for the exemption in writing (e.g. monument list, demolition decision, description of use).",
    nachweise: "Keep the evidence: year of construction or renovation documents and type of heating.",
    ausweisPruefen: "Use an asset rating to determine the building's efficiency class.",
    ausweisZeitnah: "Have an asset rating prepared soon to clarify the classification.",
    ausweis: "Have an asset rating prepared to clarify the classification.",
    fahrplan2030: "On this basis, develop a renovation roadmap with costs, funding and the order of measures.",
    fahrplan2033: "If needed, develop a renovation roadmap that takes the 2033 deadline into account.",
    automation: "Check which building automation system has to be retrofitted by the end of 2029 and coordinate it with the renovation planning.",
    kwp: "Align the results with the municipal heat plan so that heating decisions fit planned heating networks.",
    arc: "Request feedback from ARC+: we review your details and suggest the right approach.",
  },

  formTitle: "Free feedback from ARC+",
  formIntro: "We review your details and get back to you personally with a professional assessment and a proposal for the next steps. Your answers from the check are sent along.",
  phone: "Phone",
  phonePlaceholder: "For questions",
  messagePlaceholder: "e.g. type of building, planned measures, questions",
  summaryHeading: "Details from the renovation obligation check",
  summaryResult: "Result",
  summaryArea: "Floor area",
  summaryConsumption: "Heat consumption",
  summaryKennwert: "Indicator",
  summaryOutput: "Rated heating output",
  noMessage: "(no message)",
  successText: "Thank you for your enquiry. We have received your details and will get back to you personally.",

  disclaimer: "Non-binding first assessment based on Section 40 of the German Building Modernisation Act (GModG), as of December 2026. It does not replace a calculation to DIN V 18599 or legal advice. Whether a building meets the minimum standards can only be determined bindingly with an asset rating.",
};

export const sanierungspflicht = (lang: Lang): Copy => (lang === "de" ? de : en);
export type SanierungspflichtCopy = Copy;
