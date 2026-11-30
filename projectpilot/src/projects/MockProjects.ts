import { Project } from './Project';

export const MOCK_PROJECTS = [
  new Project({
    id: 1,
    name: 'Harborview Boutique Hotel',
    description:
      'Waterfront rooms with balcony views, complimentary breakfast, and a rooftop lounge.',
    imageUrl: '/assets/placeimg_500_300_arch2.jpg',
    contractTypeId: 2,
    contractSignedOn: '2024-05-10T12:00:00.000Z',
    budget: 189,
    isActive: true,
  }),
  new Project({
    id: 2,
    name: 'Cedar Peak Lodge',
    description:
      'Mountain retreat with fireplace suites, spa access, and guided hiking packages.',
    imageUrl: '/assets/placeimg_500_300_arch3.jpg',
    contractTypeId: 3,
    contractSignedOn: '2023-09-18T09:30:00.000Z',
    budget: 245,
    isActive: true,
  }),
  new Project({
    id: 3,
    name: 'Metro Central Suites',
    description:
      'Downtown studio suites near transit, coworking desks, and late checkout options.',
    imageUrl: '/assets/placeimg_500_300_arch6.jpg',
    contractTypeId: 1,
    contractSignedOn: '2022-11-03T15:45:00.000Z',
    budget: 129,
    isActive: true,
  }),
  new Project({
    id: 4,
    name: 'Palm Court Resort',
    description:
      'Beachside resort with pool villas, all-day dining, and evening live entertainment.',
    imageUrl: '/assets/placeimg_500_300_arch7.jpg',
    contractTypeId: 5,
    contractSignedOn: '2025-01-22T10:10:00.000Z',
    budget: 320,
    isActive: true,
  }),
  new Project({
    id: 5,
    name: 'Old Town Heritage Inn',
    description:
      'Restored historic inn with courtyard gardens, afternoon tea, and walkable museums.',
    imageUrl: '/assets/placeimg_500_300_arch8.jpg',
    contractTypeId: 4,
    contractSignedOn: '2021-06-14T08:20:00.000Z',
    budget: 165,
    isActive: false,
  }),
  new Project({
    id: 6,
    name: 'Skyline Business Hotel',
    description:
      'High-floor rooms for travelers, meeting rooms on site, and airport shuttle service.',
    imageUrl: '/assets/placeimg_500_300_arch10.jpg',
    contractTypeId: 6,
    contractSignedOn: '2024-08-01T17:00:00.000Z',
    budget: 210,
    isActive: true,
  }),
];
