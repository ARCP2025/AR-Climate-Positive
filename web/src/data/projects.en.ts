// English versions of the projects in projects.ts, keyed by project id.
export interface ProjectEn {
  title: string;
  subtitle: string;
  intro: string;
  more: string;
  services: string[];
  /** Labels for the three "related services" links, in order. */
  links: [string, string, string];
}

export const groupsEn: Record<string, string> = {
  gebaeude: "Buildings",
  quartiere: "Districts and integrated development",
  staedte: "Strategic heat supply for cities",
  interkommunal: "Inter-municipal and municipal heat planning",
};

export const statusEn: Record<string, string> = {
  "In Bearbeitung": "In progress",
  Abgeschlossen: "Completed",
};

export const projectsEn: Record<string, ProjectEn> = {
  "wohnhaus-herzogtum-lauenburg": {
    title: "Energy refurbishment of a residential house",
    subtitle: "Individual refurbishment roadmap (iSFP) and energy refurbishment support | Herzogtum Lauenburg district",
    intro: "The house from the 1960s was extended in the 1990s and has so far been heated with an oil boiler. The aim of the project is the step-by-step improvement of the building’s energy quality and the switch to a future-proof heat supply.",
    more: "Based on an energy survey of the existing building, we prepare an individual refurbishment roadmap (iSFP) that shows coordinated refurbishment measures and their savings potential. In addition, we support the implementation of the refurbishment measures, including the heating replacement, and prepare an energy demand certificate.",
    services: [
      "Energy survey and building balance",
      "Individual refurbishment roadmap (iSFP)",
      "Advice and support for the energy refurbishment",
      "Specialist support for the heating replacement",
      "Preparation of an energy demand certificate",
    ],
    links: ["Energy consulting for residential buildings", "Individual refurbishment roadmap", "Discuss a building refurbishment"],
  },
  "herzberger-altstadt": {
    title: "Preliminary study on the heat supply of Herzberg’s old town",
    subtitle: "District supply and heat network preliminary study | Herzberg am Harz, Lower Saxony",
    intro: "Building on the municipal heat plan, the town of Herzberg am Harz is examining the options for a shared heat supply for the historic old town. The aim of the project is to assess the technical and economic feasibility of a heat network and to create a sound basis for decision-making for further project development.",
    more: "As part of the preliminary study, we analyse the building stock, heat demand and the property owners’ interest in connecting. Building on this, we examine possible heat sources, network routes and supply variants. A particular focus is the possible use of industrial waste heat from local paper production and the early involvement of potential heat suppliers and network operators.",
    services: [
      "Owner survey on building stock, heat demand and interest in connecting",
      "Examination of suitable heat sources, in particular industrial waste heat",
      "Development of possible network routes and supply variants",
      "Initial technical and economic assessment of the heat supply",
      "Involvement of and coordination with potential heat suppliers and network operators",
      "Recommendations for further project development and suitable funding options",
    ],
    links: ["Preliminary studies and participation", "Heating and cooling networks", "Discuss district supply"],
  },
  "kreativareal-regensburg": {
    title: "Urban and energy development of the Kreativareal Regensburg",
    subtitle: "Urban development funding and district development | Regensburg, Bavaria",
    intro: "In Regensburg’s port area, the former Stadtlagerhaus is to be developed together with adjacent halls into a new location for the creative industries. The conversion and energy refurbishment of the existing buildings are to be combined with a sustainable urban development of the whole area.",
    more: "We supported the preparation of an urban development funding area and examined the urban planning, energy and funding-law conditions. In doing so, we developed the basis for designating the area, coordinated funding options with the responsible state authorities and prepared recommendations for the next procedural steps.",
    services: [
      "Drafting the area boundary and urban development goals",
      "Development and coordination of urban development measures",
      "Placing the energy refurbishment of buildings within district development",
      "Review of funding eligibility and coordination with the responsible state authorities",
      "Preparation of a results report with recommendations for action",
      "Preparation of the initiating resolution for the formal designation of the area",
    ],
    links: ["Energy concepts", "Funding strategies", "Discuss district development"],
  },
  "kwp-pottenstein": {
    title: "Municipal heat planning as part of the urban development concept for Pottenstein",
    subtitle: "Municipal heat planning and integrated urban development | Pottenstein, Bavaria",
    intro: "The town of Pottenstein is developing an integrated urban development concept (ISEK) into which municipal heat planning is directly integrated. The aim is to bring the future heat supply into line with the town’s spatial development, building stock and urban planning goals.",
    more: "As part of the heat planning, we analyse the existing heat demand and supply structures as well as the potential of renewable energies and local heat sources. Building on this, we develop spatially differentiated supply strategies for the core town and the districts. The results are aligned with the urban development goals and feed into the joint planning of measures.",
    services: [
      "Content and spatial alignment of the heat planning with the ISEK",
      "Analysis of building stock, heat demand and existing supply structures",
      "Examination of renewable heat sources and local supply potential",
      "Suitability check and delineation of future heat supply areas",
      "Development of a target scenario for a climate-neutral heat supply",
      "Derivation of coordinated measures for the heat transition and urban development",
    ],
    links: ["Municipal heat planning", "Energy concepts", "Discuss heat planning"],
  },
  "kwp-passau": {
    title: "Municipal heat planning for the city of Passau",
    subtitle: "Municipal heat planning | Passau, Bavaria",
    intro: "For the city of Passau, with around 55,000 inhabitants, we prepared a municipal heat plan for the entire urban area together with PLANWERK Stadtentwicklung. Particular challenges arose from the historic old town, flood protection requirements, larger industrial sites and the location on the three rivers Danube, Inn and Ilz. The aim was to develop a long-term strategy for a greenhouse-gas-neutral heat supply by 2045.",
    more: "Based on a GIS-supported inventory and potential analysis, we examined the existing supply structures and the options for using renewable energies and industrial waste heat. In doing so, 75 supply areas were assessed for their suitability for decentralised and grid-based solutions. The results formed the basis for a spatially differentiated target scenario and a prioritised catalogue of measures.",
    services: [
      "GIS-supported survey and balance of the heat supply",
      "Division and assessment of 75 heat supply areas",
      "Examination of river heat, industrial waste heat, geothermal energy and other renewable heat sources",
      "Assessment of decentralised and grid-based supply options",
      "Development of a target scenario for a greenhouse-gas-neutral heat supply by 2045",
      "Preparation of a prioritised catalogue of measures for further implementation",
    ],
    links: ["Municipal heat planning", "Heating and cooling networks", "Discuss heat planning"],
  },
  "kwp-herzberg-am-harz": {
    title: "Municipal heat planning for the town of Herzberg am Harz",
    subtitle: "Municipal heat planning | Herzberg am Harz, Lower Saxony",
    intro: "For the town of Herzberg am Harz, we prepared a municipal heat plan for the core town and four districts together with PLANWERK Stadtentwicklung. A special feature was the high industrial heat demand, in particular from local paper production. The aim was to analyse the existing supply structures and to show suitable paths to a greenhouse-gas-neutral heat supply by 2040.",
    more: "As part of the GIS-supported inventory and potential analysis, we examined in particular the options for using industrial waste heat, with a recorded potential of more than 288 GWh per year. Building on this, we assessed 37 supply areas for their suitability for heat networks and decentralised supply solutions. The results fed into the development of a spatially differentiated target scenario and concrete implementation measures.",
    services: [
      "GIS-supported survey and balance of the heat supply",
      "Examination of industrial waste heat potential of more than 288 GWh per year",
      "Division and assessment of 37 heat supply areas",
      "Examination and assessment of decentralised and grid-based supply options",
      "Development of a target scenario for a greenhouse-gas-neutral heat supply by 2040",
      "Preparation of prioritised measures for further implementation",
    ],
    links: ["Municipal heat planning", "Preliminary studies and participation", "Discuss heat planning"],
  },
  "kwp-tangermuende": {
    title: "Municipal heat planning for the town of Tangermünde",
    subtitle: "Municipal heat planning | Tangermünde, Saxony-Anhalt",
    intro: "For the town of Tangermünde, we prepared a municipal heat plan with the aim of a greenhouse-gas-neutral heat supply by 2045. The historic old town with its listed building stock and the differing settlement structures placed particular demands on the future heat supply. One focus was the examination of renewable heat sources, in particular the possible use of river heat from the Elbe.",
    more: "Based on the inventory and potential analysis, we developed spatially differentiated supply strategies for the core town and the districts. The use of Elbe water as a heat source was examined in depth with regard to suitable locations, hydrological conditions and water-law requirements, and pre-agreed with the responsible water authority. The results fed into the target scenario and the development of concrete measures.",
    services: [
      "GIS-supported inventory and potential analysis for the entire urban area",
      "Examination of existing heat networks and future supply options",
      "In-depth potential analysis for the use of river heat from the Elbe",
      "Review of possible locations, discharge conditions and water-law framework conditions",
      "Technical pre-coordination with the responsible water authority",
      "Development of heat supply areas, target scenario and measure profiles",
    ],
    links: ["Municipal heat planning", "Heating and cooling networks", "Discuss heat planning"],
  },
  "kwp-gardelegen": {
    title: "Municipal heat planning for the Hanseatic city of Gardelegen",
    subtitle: "Municipal heat planning | Gardelegen, Saxony-Anhalt",
    intro: "For the Hanseatic city of Gardelegen, we prepared a municipal heat plan for the core town and the numerous districts. With an area of around 632 km² and predominantly rural settlement structures, the municipality placed particular demands on developing an economical and climate-friendly heat supply. The aim was to show suitable supply perspectives for the different settlement areas up to 2045.",
    more: "As part of the GIS-supported inventory and potential analysis, we examined the existing heat supply structures and renewable energy potential. A total of 90 supply areas were considered. While the core town focused on the options for a grid-based heat supply, the rural districts focused on decentralised solutions. For selected settlement areas, including Lindstedt and Hottendorf, possible local heating concepts were also examined in depth.",
    services: [
      "GIS-supported inventory and potential analysis for 90 heat supply areas",
      "Examination of the existing heat infrastructure and renewable heat sources",
      "Assessment of grid-based supply options in the core town",
      "In-depth examination of possible local heating solutions in Lindstedt and Hottendorf",
      "Development of decentralised supply scenarios for the rural districts",
      "Preparation of a target scenario and prioritised measures for the heat transition",
    ],
    links: ["Municipal heat planning", "Energy concepts", "Discuss heat planning"],
  },
  "kwp-amt-hohe-elbgeest": {
    title: "Municipal heat plans in the Amt Hohe Elbgeest",
    subtitle: "Municipal heat planning | Amt Hohe Elbgeest, Schleswig-Holstein",
    intro: "For six municipalities of the Amt Hohe Elbgeest, we prepared coordinated municipal heat plans in parallel. The differing settlement structures, heat demands and local energy potential placed individual demands on the future heat supply. The aim was to develop an independent strategy for a greenhouse-gas-neutral heat supply for each municipality while making use of possible synergies between them.",
    more: "Based on a shared GIS database and uniform balancing methods, we analysed the existing supply structures and the potential of renewable energies. Building on this, we developed municipality-specific supply areas and target scenarios. The results were brought together in six independent heat plans and supplemented by concrete measures and inter-municipal courses of action.",
    services: [
      "Preparation of six municipal heat plans on a shared data basis",
      "GIS-supported inventory and potential analyses using a uniform methodology",
      "Spatial division and assessment of future heat supply areas",
      "Examination of decentralised and grid-based supply options",
      "Development of municipality-specific target scenarios and measure programmes",
      "Identification of inter-municipal synergies and shared implementation opportunities",
    ],
    links: ["Municipal heat planning", "Energy concepts", "Discuss inter-municipal heat planning"],
  },
  "kwp-vg-baunach": {
    title: "Municipal heat plans for the Verwaltungsgemeinschaft Baunach",
    subtitle: "Municipal heat planning and convoy planning | Verwaltungsgemeinschaft Baunach, Bavaria",
    intro: "For the Verwaltungsgemeinschaft Baunach, we are preparing four municipal heat plans for the town of Baunach and the municipalities of Reckendorf, Lauter and Gerach, together with PLANWERK Stadtentwicklung. The differing settlement structures and local energy potential require individual supply perspectives for each municipality. The aim is to develop independent heat transition strategies while showing opportunities for cross-municipal cooperation.",
    more: "Based on a shared GIS database, we carry out municipality-specific inventory and potential analyses. Building on this, we examine the suitability of decentralised and grid-based supply solutions and develop spatially differentiated target scenarios. The results feed into four independent heat plans with coordinated measure programmes. An accompanying participation process involves the municipalities and other relevant stakeholders in the planning.",
    services: [
      "Building a shared GIS data basis for all four municipalities",
      "Municipality-by-municipality inventory and potential analyses using a uniform methodology",
      "Examination and assessment of decentralised and grid-based supply options",
      "Development of spatially differentiated supply areas and target scenarios",
      "Preparation of municipal measure programmes and cross-municipal courses of action",
      "Design and support of the participation process",
    ],
    links: ["Municipal heat planning", "Preliminary studies and participation", "Discuss joint heat planning"],
  },
  "kwp-veitsbronn": {
    title: "Municipal heat planning for the municipality of Veitsbronn",
    subtitle: "Municipal heat planning | Veitsbronn, Bavaria",
    intro: "For the municipality of Veitsbronn, we are preparing a municipal heat plan for the main villages Veitsbronn and Siegelsdorf and the other districts, together with PLANWERK Stadtentwicklung. The differing settlement and building structures require a differentiated look at the future heat supply. The aim is to show suitable supply perspectives for the entire municipal area and to create a sound basis for the municipal heat transition.",
    more: "As part of the GIS-supported inventory and potential analysis, we examine the existing heat demand, supply structures and the options for using renewable energies. Building on this, we assess decentralised and grid-based supply solutions and develop a spatially differentiated target scenario. A particular focus is the preparation of district profiles that clearly summarise the respective starting situations, development opportunities and recommended measures.",
    services: [
      "GIS-supported survey and balance of the heat supply",
      "Examination of renewable heat sources and local supply potential",
      "Assessment of decentralised and grid-based supply options",
      "Development of spatially differentiated heat supply areas and a target scenario",
      "Preparation of district profiles with individual recommendations for action",
      "Development of a municipal heat transition strategy and support of participation",
    ],
    links: ["Municipal heat planning", "Energy concepts", "Discuss heat planning"],
  },
  "kwp-krummennaab-reuth": {
    title: "Municipal heat plans for Krummennaab and Reuth bei Erbendorf",
    subtitle: "Municipal heat planning under the simplified procedure | Krummennaab and Reuth bei Erbendorf, Bavaria",
    intro: "For the municipalities of Krummennaab and Reuth bei Erbendorf, we prepared two municipal heat plans under the simplified procedure. Despite their spatial proximity, the conditions for the future heat supply differ considerably. While Krummennaab already has several heat networks and biogas plants, Reuth bei Erbendorf is predominantly characterised by decentralised heating systems. The aim was to develop economical and climate-friendly supply perspectives for both municipalities up to 2045.",
    more: "Based on a coordinated GIS database, we examined the existing heat demand, supply structures and renewable energy potential. In doing so, 40 sub-areas in Krummennaab and 39 in Reuth bei Erbendorf were assessed for their suitability for different supply solutions. Alongside decentralised heating systems, we looked in particular at the further development of existing heat networks and possible new supply clusters. The results fed into two independent heat plans with municipality-specific target scenarios and measure programmes.",
    services: [
      "Preparation of two municipal heat plans under the simplified procedure",
      "GIS-supported inventory and potential analyses for both municipal areas",
      "Suitability check of 40 sub-areas in Krummennaab and 39 sub-areas in Reuth bei Erbendorf",
      "Examination of existing heat networks and possible new supply clusters",
      "Assessment of local potential from biogas, biomass, solar thermal and ambient heat",
      "Development of municipality-specific target scenarios and measure programmes",
      "Identification of suitable focus areas for in-depth district studies",
    ],
    links: ["Municipal heat planning", "Preliminary studies and participation", "Discuss municipal heat planning"],
  },
};
