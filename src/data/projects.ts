/**
 * Photo captions describe visible field work; locations and dates stay null
 * unless the company supplies them.
 */

export type ServiceType =
  | 'geophysical-survey'
  | 'borehole-drilling'
  | 'pump-installation'
  | 'borehole-repair'
  | 'hydrofracture'
  | 'water-treatment';

export interface Project {
  id: string;
  title: string | null;
  serviceType: ServiceType | null;
  serviceTypeLabel: string | null;
  location: string | null;
  description: string | null;
  imagePath: string;
  imageW: number;
  imageH: number;
  completedDate: string | null;
}

export const projects: Project[] = [
  {
    id: 'elevated-storage-tower',
    title: 'Elevated Water Storage Tower',
    serviceType: null,
    serviceTypeLabel: null,
    location: null,
    description: 'Elevated water storage and distribution tower installation.',
    imagePath: '/images/elevated-water-storage-tower.jpeg',
    imageW: 640,
    imageH: 640,
    completedDate: null,
  },
  {
    id: 'borehole-water-discharge',
    title: 'Borehole Water Discharge',
    serviceType: 'borehole-drilling',
    serviceTypeLabel: 'Borehole drilling',
    location: null,
    description: 'Water discharging from a blue borehole outlet pipe.',
    imagePath: '/images/borehole-water-discharge.jpeg',
    imageW: 960,
    imageH: 1280,
    completedDate: null,
  },
  {
    id: 'drilling-site-wide-view',
    title: 'Borehole Drilling Site – Wide View',
    serviceType: 'borehole-drilling',
    serviceTypeLabel: 'Borehole drilling',
    location: null,
    description: 'A wide view of a borehole drilling site showing workers and equipment.',
    imagePath: '/images/borehole-drilling-site-wide-view.jpeg',
    imageW: 1280,
    imageH: 720,
    completedDate: null,
  },
  {
    id: 'drilling-residential-site',
    title: 'Residential Borehole Drilling',
    serviceType: 'borehole-drilling',
    serviceTypeLabel: 'Borehole drilling',
    location: null,
    description: 'Borehole drilling equipment operating at a developed residential property.',
    imagePath: '/images/borehole-drilling-residential-site.jpeg',
    imageW: 1280,
    imageH: 960,
    completedDate: null,
  },
  {
    id: 'drilling-water-discharge',
    title: 'Drilling Water Discharge',
    serviceType: 'borehole-drilling',
    serviceTypeLabel: 'Borehole drilling',
    location: null,
    description: 'Water flowing from drilling equipment during borehole drilling.',
    imagePath: '/images/borehole-drilling-water-discharge.jpeg',
    imageW: 525,
    imageH: 525,
    completedDate: null,
  },
  {
    id: 'drilling-rig-closeup',
    title: 'Drilling Rig Water Flow – Close-up',
    serviceType: 'borehole-drilling',
    serviceTypeLabel: 'Borehole drilling',
    location: null,
    description: 'Close-up view of water flowing from borehole drilling equipment.',
    imagePath: '/images/drilling-rig-water-flow-closeup.jpeg',
    imageW: 720,
    imageH: 960,
    completedDate: null,
  },
  {
    id: 'pump-installation-base',
    title: 'Pump Installation Base',
    serviceType: 'pump-installation',
    serviceTypeLabel: 'Pump installation',
    location: null,
    description: 'Water pump installation mounted on a concrete base.',
    imagePath: '/images/borehole-pump-installation-base.jpeg',
    imageW: 403,
    imageH: 928,
    completedDate: null,
  },
  {
    id: 'pump-field-installation',
    title: 'Field Pump Installation',
    serviceType: 'pump-installation',
    serviceTypeLabel: 'Pump installation',
    location: null,
    description: 'Workers carrying out a pump installation at a borehole site.',
    imagePath: '/images/borehole-pump-field-installation.jpeg',
    imageW: 720,
    imageH: 960,
    completedDate: null,
  },
  {
    id: 'water-treatment-filtration',
    title: 'Water Treatment Filtration System',
    serviceType: 'water-treatment',
    serviceTypeLabel: 'Water treatment',
    location: null,
    description: 'Water treatment and filtration equipment installation.',
    imagePath: '/images/water-treatment-filtration-system.jpeg',
    imageW: 960,
    imageH: 1279,
    completedDate: null,
  },
  {
    id: 'geophysical-survey-results',
    title: 'Geophysical Survey Results',
    serviceType: 'geophysical-survey',
    serviceTypeLabel: 'Geophysical survey',
    location: null,
    description: 'Geophysical survey result charts showing Traverse A and Traverse B.',
    imagePath: '/images/geophysical-survey-results.jpeg',
    imageW: 1280,
    imageH: 705,
    completedDate: null,
  },
  {
    id: 'borehole-field-inspection',
    title: 'Borehole Field Inspection',
    serviceType: null,
    serviceTypeLabel: null,
    location: null,
    description: 'Workers inspecting or working around an existing borehole structure.',
    imagePath: '/images/borehole-field-inspection.jpeg',
    imageW: 1280,
    imageH: 720,
    completedDate: null,
  },
  {
    id: 'drilling-operation-workers',
    title: 'Drilling Operation – Workers',
    serviceType: 'borehole-drilling',
    serviceTypeLabel: 'Borehole drilling',
    location: null,
    description: 'Workers and drilling equipment during a borehole drilling operation.',
    imagePath: '/images/borehole-drilling-operation-workers.jpeg',
    imageW: 682,
    imageH: 909,
    completedDate: null,
  },
];

export function getProjects(): Project[] {
  return projects;
}

export function getProjectsByServiceType(serviceType: ServiceType): Project[] {
  return projects.filter((p) => p.serviceType === serviceType);
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}