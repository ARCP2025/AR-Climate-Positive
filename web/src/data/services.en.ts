// English versions of the services in services.ts, keyed by area / service id.
// `links` (if any) and `cta` replace the German labels in order; hrefs stay as in the German data.
export interface ServiceEn {
  title: string;
  navLabel?: string;
  intro?: string;
  text?: string[];
  links?: string[];
  cta?: string;
}

export const servicesEn: Record<string, ServiceEn> = {
  energieberatung: {
    title: "Energy consulting and building assessment",
    intro: "A sound survey of the existing building provides the basis for sensible decisions. We assess the building envelope, building services and use as a whole and show which measures fit together technically, economically and in terms of timing.",
  },
  wohngebaeude: {
    title: "Energy consulting for residential buildings",
    navLabel: "Energy consulting for residential buildings",
    text: [
      "Do you want to improve the energy performance of your home or an apartment building? We look at the building envelope, heating and use together, compare suitable measures and explain savings potential and costs.",
      "This lets you decide which measures can be implemented in the short term and which steps make sense in the long term.",
    ],
    cta: "Request advice for a residential building",
  },
  isfp: {
    title: "Individual refurbishment roadmap",
    navLabel: "Individual refurbishment roadmap",
    text: [
      "An individual refurbishment roadmap (iSFP) shows how you can improve the energy performance of your residential building step by step. We record the current condition, develop coordinated measures and explain their recommended order.",
      "The refurbishment roadmap provides guidance for individual measures and supports the long-term development of the building.",
    ],
    cta: "Request an individual refurbishment roadmap",
  },
  "industrie-gewerbe": {
    title: "Energy consulting for industry and commerce",
    navLabel: "Energy consulting for industry and commerce",
    text: [
      "Office, commercial and industrial buildings place different demands on the building envelope, building services and heat supply depending on their use. We analyse the energy starting situation and develop suitable refurbishment and supply concepts.",
      "With the refurbishment report, companies and property holders receive a sound basis for prioritising measures, investments and possible funding routes.",
    ],
    links: ["Renovation obligation check: is your building affected?"],
    cta: "Request energy consulting for industry and commerce",
  },
  "oeffentliche-gebaeude": {
    title: "Energy consulting for public buildings",
    navLabel: "Energy consulting for public buildings",
    text: [
      "Schools, administrative buildings and other public properties have different usage times, technical requirements and decision-making paths. We assess the building envelope, building services and use as a whole.",
      "With the refurbishment report, municipalities and public institutions receive a comprehensible basis for prioritising refurbishment measures, supply solutions and investments step by step.",
    ],
    links: ["Renovation obligation check: is your building affected?"],
    cta: "Request energy consulting for a public building",
  },
  energieausweise: {
    title: "Energy performance certificates",
    navLabel: "Energy performance certificates",
    text: [
      "We prepare energy performance certificates for residential and non-residential buildings. Together we clarify which type of certificate is required and permitted for the building in question and which documents are needed.",
      "The energy performance certificate makes a building’s energy key figures visible. For specific refurbishment decisions, we recommend additional energy consulting.",
    ],
    cta: "Request an energy performance certificate",
  },
  "konzepte-baubegleitung": {
    title: "Energy concepts and construction support",
    intro: "We develop energy concepts and support their professional implementation. The focus is on the energy requirements, the interplay of measures and quality assurance. The detailed planning of building services and the execution planning are carried out by the relevant specialist planning offices and contractors.",
  },
  "heizung-waermeversorgung": {
    title: "Concepts for heating and heat supply",
    navLabel: "Concepts for heating and heat supply",
    text: [
      "Before a heating system is replaced, we examine the building’s heat demand and boundary conditions. We compare suitable supply solutions, also taking planned improvements to the building envelope into account.",
      "This allows the future heat supply to be matched to the building, its use and the long-term development of heat demand.",
    ],
    cta: "Request a heat supply concept",
  },
  "fachplanung-baubegleitung": {
    title: "Energy-related specialist planning and construction support",
    navLabel: "Energy-related specialist planning and construction support",
    text: [
      "We specify the energy requirements for the planned measures and support their implementation with the agreed checks.",
      "This can include coordinating energy-relevant details, on-site inspections and documentation for funding procedures. The scope and interfaces with specialist planning offices and contractors are defined together before the project starts.",
    ],
    cta: "Request specialist planning and construction support",
  },
  "foerderung-nachhaltigkeit": {
    title: "Funding and sustainability",
    intro: "Funding conditions and sustainability requirements should be considered early. We examine suitable funding routes, support technical evidence and, where needed, also look at the environmental impact over a building’s entire life cycle.",
  },
  foerderberatung: {
    title: "Funding advice and application support",
    navLabel: "Funding advice and application support",
    text: [
      "We examine which funding programmes generally suit your project and support the required technical evidence and application documents within the agreed scope of services.",
      "In doing so, we clarify early on the requirements and the necessary order of application, commissioning and implementation. The funding decision itself rests with the respective funding body.",
    ],
    cta: "Have funding options reviewed",
  },
  "lca-nachhaltigkeit": {
    title: "Life cycle assessment (LCA) and sustainability",
    navLabel: "Life cycle assessment and sustainability",
    text: [
      "A life cycle assessment (LCA) looks at a building’s environmental impact from the production of building materials through use to demolition.",
      "We compare variants and prepare life cycle assessments, for example within the Quality Seal for Sustainable Buildings (QNG). We coordinate required certifications with the responsible certification bodies.",
    ],
    cta: "Request sustainability consulting",
  },
  quartiere: {
    title: "Districts and municipalities",
    intro: "The heat transition requires solutions that go beyond individual buildings. We examine heat demand, infrastructure and local potential, develop strategic and technical concepts, and support municipalities and other stakeholders in preparing for implementation.",
  },
  energiekonzepte: {
    title: "Energy concepts",
    navLabel: "Energy concepts",
    text: [
      "Whether an existing district, a municipal building portfolio or a new development: we record energy demand, compare decentralised and shared supply options and assess their technical and economic conditions.",
      "From this we develop concepts for heat, cooling and electricity that bring together buildings, uses and local potential.",
    ],
    cta: "Request an energy concept",
  },
  sanierungsmanagement: {
    title: "Energy-efficient refurbishment management",
    navLabel: "Energy-efficient refurbishment management",
    text: [
      "Energy-efficient refurbishment management helps turn an existing district concept into concrete measures. We structure the next steps, coordinate stakeholders and support the preparation and further development of individual projects.",
      "This can include approaching property owners, preparing information offers, support with funding questions and documenting implementation progress.",
    ],
    cta: "Request refurbishment management",
  },
  "vorstudien-beteiligung": {
    title: "Preliminary studies and participation",
    navLabel: "Preliminary studies and participation",
    text: [
      "We examine early on whether a shared heat supply makes sense technically, economically and organisationally. To do so, we analyse heat demand, potential offtake volumes, possible heat sources, network structures and operator models.",
      "By involving property owners, companies and other stakeholders in a targeted way, for example through surveys and participation formats, we create a sound basis for decision-making for the next project steps.",
    ],
    cta: "Request a preliminary study",
  },
  "waerme-kaeltenetze": {
    title: "Heating and cooling networks",
    navLabel: "Heating and cooling networks",
    text: [
      "We support the development and further development of sustainable heating and cooling networks. Feasibility and transformation studies combine the analysis of heat sources and supply demand with technical supply concepts and economic assessments.",
      "In doing so, we develop and compare supply variants and lay the groundwork for subsequent planning and implementation.",
    ],
    cta: "Discuss a heat network project",
  },
  foerderstrategien: {
    title: "Funding strategies",
    navLabel: "Funding strategies",
    text: [
      "We identify suitable funding programmes for heating and cooling network projects and develop funding strategies tailored to them. In particular, we take into account the Federal Funding for Efficient Heat Networks (BEW) and other relevant funding options.",
      "We check funding requirements, support the application and align the next planning and implementation steps with the respective funding conditions.",
    ],
    cta: "Review funding options for a district project",
  },
  "kommunale-waermeplanung": {
    title: "Municipal heat planning",
    navLabel: "Municipal heat planning",
    text: [
      "Municipal heat planning provides orientation for a municipality’s future heat supply. We analyse the existing situation, examine local potential and develop supply scenarios and prioritised measures.",
      "This gives municipalities a strategic basis for further studies, concrete energy projects and the step-by-step implementation of the heat transition.",
    ],
    cta: "Discuss municipal heat planning",
  },
};
