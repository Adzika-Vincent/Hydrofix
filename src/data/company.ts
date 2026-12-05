export interface CompanyLocation {
  name: string;
  region: string;
  address: string | null;
  officeHours: string | null;
  serviceCoverage: string[] | null;
}

export const company = {
  legalName: 'HYDROFIX COMPANY LIMITED',
  email: 'Hydrofixcompanylimited@gmail.com',
  phone: null as string | null,
  whatsapp: null as string | null,
  social: {
    handle: '@hydrofix_ltd',
    profileUrl: null as string | null,
  },
  profile: {
    establishedYear: null as number | null,
    mission: null as string | null,
    vision: null as string | null,
    milestones: null as string[] | null,
  },
  team: {
    summary: 'Experienced and qualified personnel for water-sector work.',
    members: null as string[] | null,
    qualifications: null as string[] | null,
  },
  equipment: {
    summary: 'A maintained fleet of rigs, plants and equipment for field operations.',
    specifications: null as string[] | null,
    fleetSize: null as number | null,
  },
  locations: [
    { name: 'Kwabenya', region: 'Accra', address: null, officeHours: null, serviceCoverage: null },
    { name: 'Hill Street', region: 'Accra', address: null, officeHours: null, serviceCoverage: null },
    { name: 'Ho', region: 'Volta Region', address: null, officeHours: null, serviceCoverage: null },
  ] satisfies CompanyLocation[],
};
