/**
 * Service content data — Hydrofix Company Limited.
 * Service descriptions based on the company-provided materials.
 * No invented specifications, guarantees, prices or certifications.
 */

export interface ServiceDetail {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  purpose: string[];
  benefits: string[];
  process: string[];
  relatedServices: string[];
  iconSvg: string; // filename of outline SVG in /icons/
}

export const serviceDetails: Record<string, ServiceDetail> = {
  'geophysical-survey': {
    slug: 'geophysical-survey',
    title: 'Geophysical Survey',
    shortDescription:
      'Ground assessment and subsurface investigation to identify optimal borehole locations using resistivity and electromagnetic methods.',
    fullDescription:
      'Hydrofix provides geophysical survey services to assess subsurface conditions before drilling. Using electrical resistivity and electromagnetic methods, our team maps aquifer locations, estimates depth to water-bearing formations, and identifies the most viable drilling targets. This scientific approach reduces the risk of dry boreholes and optimises drilling costs.',
    purpose: [
      'Locate optimal borehole sites with highest yield potential',
      'Determine depth to water-bearing formations',
      'Map aquifer extent and characteristics',
      'Assess ground conditions for drilling method selection',
      'Reduce risk of unsuccessful drilling',
    ],
    benefits: [
      'Evidence-based site selection reduces dry-borehole risk',
      'Optimises drilling depth and cost',
      'Identifies multiple potential sites for comparison',
      'Provides data for regulatory and permitting requirements',
    ],
    process: [
      'Desk study: review of geological maps, hydrogeological data and existing borehole records',
      'Field reconnaissance: site access, topography and infrastructure assessment',
      'Survey deployment: electrical resistivity tomography (ERT) and/or electromagnetic profiling along traverses',
      'Data processing: inversion modelling to generate 2D/3D subsurface resistivity sections',
      'Interpretation: correlation of resistivity anomalies with aquifer zones, fracture systems and geological boundaries',
      'Reporting: site recommendations with coordinates, estimated depths, expected yields and confidence levels',
    ],
    relatedServices: ['borehole-drilling', 'pump-installation', 'water-treatment'],
    iconSvg: '/icons/geophysical-survey.svg',
  },
  'borehole-drilling': {
    slug: 'borehole-drilling',
    title: 'Water Borehole Drilling',
    shortDescription:
      'Professional borehole drilling using maintained rigs suited to local geology, with casing, screen installation and development.',
    fullDescription:
      'Hydrofix drills water boreholes using a maintained fleet of rigs matched to the geology encountered. From weathered overburden to hard rock formations, we select the appropriate drilling method: rotary, percussion, or down-the-hole hammer. This achieves the required depth and diameter. Each borehole is cased, screened where appropriate, gravel-packed and developed to ensure clean, sustainable water production.',
    purpose: [
      'Create new groundwater abstraction points for domestic, agricultural, commercial and institutional supply',
      'Replace failed or depleted existing boreholes',
      'Supply water for irrigation, livestock, construction and industrial processes',
    ],
    benefits: [
      'Rigs and methods matched to local ground conditions',
      'Full casing and screen installation to prevent collapse',
      'Borehole development for optimal yield and water quality',
      'Experienced drilling crew with knowledge of regional geology',
    ],
    process: [
      'Site setup: rig positioning, containment and safety measures',
      'Drilling: progressive penetration with method suited to formation (rotary air/mud, DTH hammer, percussion)',
      'Geological logging: chip samples recorded at intervals for strata identification',
      'Casing installation: uPVC or steel casing to prevent borehole collapse',
      'Screen placement: slotted screens positioned opposite aquifer zones',
      'Gravel pack: graded filter media placed around screens',
      'Borehole development: air-lift or surge pumping to clean the formation and stabilise yield',
      'Test pumping: step-drawdown and constant-rate tests to determine sustainable yield',
      'Sanitary seal and cap: protection against surface contamination',
    ],
    relatedServices: ['geophysical-survey', 'pump-installation', 'borehole-repair', 'water-treatment'],
    iconSvg: '/icons/borehole-drilling.svg',
  },
  'pump-installation': {
    slug: 'pump-installation',
    title: 'Water Pump Installation',
    shortDescription:
      'Pump selection, installation, testing and commissioning for new and existing borehole systems: submersible and surface pumps.',
    fullDescription:
      'Hydrofix installs water pumping systems for new and existing boreholes. Pumps are selected based on borehole yield, depth, water quality and client demand profile. Installation includes pump, motor, drop pipe/column, cables, control panel, pressure vessels and all fittings. Each system is tested, commissioned and handed over with operating instructions.',
    purpose: [
      'Equip new boreholes with appropriately sized pumping systems',
      'Replace failed or undersized pumps on existing boreholes',
      'Upgrade pumping capacity for increased demand',
      'Install booster and surface pumps for distribution networks',
    ],
    benefits: [
      'Pump selection matched to borehole yield and client requirements',
      'Quality components from reputable manufacturers',
      'Professional installation with proper alignment and sealing',
      'Electrical controls and protection included',
      'Commissioning tests verify performance before handover',
    ],
    process: [
      'Pump sizing: analysis of borehole test data, static/dynamic water levels, yield and demand',
      'Pump selection: submersible or surface pump matched to duty point and water quality',
      'Procurement: pump, motor, drop pipe/column, cables, control panel, fittings',
      'Installation: pump lowered to design depth, pipework assembled, electrical connections made',
      'Control panel setup: motor protection, level control, pressure switch or VFD configuration',
      'Commissioning: start-up, performance verification, flow and pressure measurement',
      'Client handover: operating instructions, maintenance schedule, warranty documentation',
    ],
    relatedServices: ['borehole-drilling', 'borehole-repair', 'water-treatment', 'hydrofracture'],
    iconSvg: '/icons/pump-installation.svg',
  },
  'borehole-repair': {
    slug: 'borehole-repair',
    title: 'Borehole Repair & Maintenance',
    shortDescription:
      'Repair and rehabilitation of old boreholes and water pumps: casing repair, screen cleaning, pump replacement, and system diagnostics.',
    fullDescription:
      'Hydrofix restores and maintains existing borehole installations. Common issues include declining yield, pump failure, sand/silt production, casing collapse, screen blockage and water quality deterioration. Our team diagnoses the problem, recommends the most cost-effective intervention and executes repairs using appropriate equipment and materials. Preventive maintenance contracts are available to extend system life.',
    purpose: [
      'Restore production from declining or failed boreholes',
      'Replace worn or failed pumps and motors',
      'Rehabilitate silted, corroded or collapsed boreholes',
      'Address water quality issues (iron, sediment, bacterial contamination)',
      'Provide scheduled maintenance to prevent unexpected failures',
    ],
    benefits: [
      'Diagnostic approach identifies root cause before intervention',
      'Rehabilitation often costs less than new drilling',
      'Pump and motor replacement with correctly sized equipment',
      'Chemical and mechanical cleaning methods available',
      'Maintenance scheduling reduces downtime and extends asset life',
    ],
    process: [
      'Initial assessment: client interview, visual inspection, basic water quality check',
      'Diagnostic testing: camera survey (CCTV), step-drawdown test, water quality analysis',
      'Root cause identification: pump wear, screen blockage, casing failure, aquifer decline',
      'Intervention planning: repair vs. replacement decision, method selection, cost estimate',
      'Execution: pump pull, mechanical/chemical cleaning, casing repair, screen jetting, pump replacement',
      'Re-commissioning: development, test pumping, water quality verification',
      'Documentation: as-built record, maintenance recommendations, schedule',
    ],
    relatedServices: ['pump-installation', 'hydrofracture', 'water-treatment', 'geophysical-survey'],
    iconSvg: '/icons/borehole-repair.svg',
  },
  'hydrofracture': {
    slug: 'hydrofracture',
    title: 'Hydrofracture Services',
    shortDescription:
      'Hydrofracturing to improve yield in low-producing boreholes by opening and extending fractures in the aquifer formation.',
    fullDescription:
      'Hydrofix offers hydrofracturing (hydrofracking) to enhance the yield of existing boreholes in fractured rock aquifers where natural fractures limit water inflow. The process involves isolating a section of the borehole using packers and injecting water at high pressure to open and extend existing fractures, creating improved hydraulic connectivity between the borehole and the aquifer. This technique can significantly increase yield without drilling a new borehole.',
    purpose: [
      'Increase yield of low-producing boreholes in fractured rock',
      'Avoid cost of drilling replacement boreholes',
      'Revitalise boreholes with declining production',
      'Enhance connectivity to fracture networks in the aquifer',
    ],
    benefits: [
      'Can substantially increase borehole yield in suitable formations',
      'Lower cost than drilling a new borehole',
      'Minimal surface disruption compared to new drilling',
      'Suitable for existing cased boreholes with adequate diameter',
    ],
    process: [
      'Candidate assessment: borehole log review, camera survey, test pumping data',
      'Suitability determination: fractured rock formations with identifiable fracture zones',
      'Equipment setup: double-packer system, high-pressure pump, flow monitoring',
      'Zone isolation: packers inflated to seal target fracture interval',
      'Pressure injection: water injected at controlled pressure to propagate fractures',
      'Monitoring: pressure, flow rate and volume recorded throughout',
      'Post-treatment development: air-lift or pumping to clean opened fractures',
      'Yield verification: test pumping to measure improvement',
    ],
    relatedServices: ['borehole-repair', 'borehole-drilling', 'pump-installation', 'geophysical-survey'],
    iconSvg: '/icons/hydrofracture.svg',
  },
  'water-treatment': {
    slug: 'water-treatment',
    title: 'Water Treatment Services',
    shortDescription:
      'Treatment for hard water, iron, fluoride, and other quality concerns: filtration, softening, disinfection, and reverse osmosis systems.',
    fullDescription:
      'Hydrofix provides water treatment solutions for borehole and municipal supplies with quality issues. Common problems include hardness (calcium/magnesium), iron and manganese, fluoride, salinity, bacterial contamination, turbidity, and taste/odour. Treatment systems are selected based on water analysis results and client requirements, from point-of-use filters to whole-house and commercial/industrial plants.',
    purpose: [
      'Remove hardness to prevent scaling in pipes, heaters and appliances',
      'Reduce iron, manganese and fluoride to acceptable levels',
      'Disinfect water for potable use',
      'Desalinate brackish water via reverse osmosis',
      'Improve taste, odour and clarity',
    ],
    benefits: [
      'Treatment designed around actual water analysis results',
      'Range of technologies: filtration, softening, UV, RO, oxidation, pH correction',
      'Systems sized for flow rate and contaminant load',
      'Installation includes pre-treatment, main unit, controls and bypass',
    ],
    process: [
      'Water sampling and laboratory analysis (client-arranged or Hydrofix-coordinated)',
      'Results interpretation: contaminants identified, concentrations compared to standards',
      'System design: technology selection, sizing, layout, power and drainage requirements',
      'Equipment procurement: vessels, media, membranes, dosing pumps, controllers, UV units',
      'Installation: pipework, valves, bypass, electrical, instrument connections',
      'Commissioning: start-up, performance validation, water quality verification',
      'Handover: operating manual, media replacement schedule, consumables list',
    ],
    relatedServices: ['borehole-drilling', 'pump-installation', 'borehole-repair', 'hydrofracture'],
    iconSvg: '/icons/water-treatment.svg',
  },
};

export const serviceSlugs = Object.keys(serviceDetails) as Array<keyof typeof serviceDetails>;

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return serviceDetails[slug];
}

export function getAllServiceDetails(): ServiceDetail[] {
  return Object.values(serviceDetails);
}