import { Project } from './Project';

export const MOCK_PROJECTS = [
  new Project({
    id: 1,
    hotelName: 'Harborview Boutique Hotel',
    hotelDescription:
      'Waterfront rooms with balcony views, complimentary breakfast, and a rooftop lounge.',
    imageUrl: '/assets/placeimg_500_300_arch2.jpg',
    pax: 2,
    startDate: '2026-06-12T14:00:00.000Z',
    endDate: '2026-06-15T11:00:00.000Z',
    pricePerNight: 189,
    isPaid: true,
  }),
  new Project({
    id: 2,
    hotelName: 'Cedar Peak Lodge',
    hotelDescription:
      'Mountain retreat with fireplace suites, spa access, and guided hiking packages.',
    imageUrl: '/assets/placeimg_500_300_arch3.jpg',
    pax: 4,
    startDate: '2026-07-03T15:00:00.000Z',
    endDate: '2026-07-10T11:00:00.000Z',
    pricePerNight: 245,
    isPaid: true,
  }),
  new Project({
    id: 3,
    hotelName: 'Metro Central Suites',
    hotelDescription:
      'Downtown studio suites near transit, coworking desks, and late checkout options.',
    imageUrl: '/assets/placeimg_500_300_arch6.jpg',
    pax: 2,
    startDate: '2026-08-14T14:00:00.000Z',
    endDate: '2026-08-16T11:00:00.000Z',
    pricePerNight: 129,
    isPaid: true,
  }),
  new Project({
    id: 4,
    hotelName: 'Palm Court Resort',
    hotelDescription:
      'Beachside resort with pool villas, all-day dining, and evening live entertainment.',
    imageUrl: '/assets/placeimg_500_300_arch7.jpg',
    pax: 6,
    startDate: '2026-09-05T15:00:00.000Z',
    endDate: '2026-09-12T11:00:00.000Z',
    pricePerNight: 320,
    isPaid: true,
  }),
  new Project({
    id: 5,
    hotelName: 'Old Town Heritage Inn',
    hotelDescription:
      'Restored historic inn with courtyard gardens, afternoon tea, and walkable museums.',
    imageUrl: '/assets/placeimg_500_300_arch8.jpg',
    pax: 3,
    startDate: '2026-10-18T14:00:00.000Z',
    endDate: '2026-10-20T11:00:00.000Z',
    pricePerNight: 165,
    isPaid: false,
  }),
  new Project({
    id: 6,
    hotelName: 'Skyline Business Hotel',
    hotelDescription:
      'High-floor rooms for travelers, meeting rooms on site, and airport shuttle service.',
    imageUrl: '/assets/placeimg_500_300_arch10.jpg',
    pax: 2,
    startDate: '2026-11-09T14:00:00.000Z',
    endDate: '2026-11-11T11:00:00.000Z',
    pricePerNight: 210,
    isPaid: true,
  }),
];
