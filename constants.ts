
import type { Artist, Venue } from './types';

export const ARTISTS: Artist[] = [
  {
    id: 1,
    name: 'Luna Bloom',
    genre: 'Indie Soul',
    location: 'Brooklyn, NY',
    bio: 'Fusing soulful melodies with modern electronic beats. Featured on IndieWave Radio.',
    imageUrl: 'https://picsum.photos/seed/luna/400/400',
  },
  {
    id: 2,
    name: 'Static Void',
    genre: 'Synthwave',
    location: 'Los Angeles, CA',
    bio: 'Retro-futuristic soundscapes for late-night drives. Inspired by 80s sci-fi.',
    imageUrl: 'https://picsum.photos/seed/static/400/400',
  },
  {
    id: 3,
    name: 'Javier Rios',
    genre: 'Acoustic Folk',
    location: 'Austin, TX',
    bio: 'Heartfelt stories told with a guitar and a raw, honest voice. A modern-day troubadour.',
    imageUrl: 'https://picsum.photos/seed/javier/400/400',
  },
  {
    id: 4,
    name: 'The Crimson Tide',
    genre: 'Garage Rock',
    location: 'Chicago, IL',
    bio: 'High-energy riffs and anthemic choruses. Bringing back the raw power of rock.',
    imageUrl: 'https://picsum.photos/seed/crimson/400/400',
  },
];

export const VENUES: Venue[] = [
  {
    id: 1,
    name: 'Neon Horizon Records',
    type: 'Record Label',
    location: 'Miami, FL',
    description: 'Specializing in discovering and promoting synthwave and electronic artists.',
    imageUrl: 'https://picsum.photos/seed/neon/400/300',
    capacity: 0,
  },
  {
    id: 2,
    name: 'The Velvet Note Lounge',
    type: 'Lounge',
    location: 'New Orleans, LA',
    description: 'An intimate, upscale lounge perfect for jazz, soul, and acoustic performances.',
    imageUrl: 'https://picsum.photos/seed/velvet/400/300',
    capacity: 80,
  },
  {
    id: 3,
    name: "The Garage Bar",
    type: 'Bar',
    location: 'Detroit, MI',
    description: 'A gritty, no-frills bar for loud rock bands and a loyal local crowd.',
    imageUrl: 'https://picsum.photos/seed/garage/400/300',
    capacity: 150,
  },
  {
    id: 4,
    name: 'Starlight Club',
    type: 'Club',
    location: 'Las Vegas, NV',
    description: 'A high-energy dance club looking for top-tier DJs and electronic acts.',
    imageUrl: 'https://picsum.photos/seed/starlight/400/300',
    capacity: 500,
  },
];
