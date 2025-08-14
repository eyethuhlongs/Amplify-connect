
export interface Artist {
  id: number;
  name: string;
  genre: string;
  location: string;
  bio: string;
  imageUrl: string;
}

export interface Venue {
  id: number;
  name:string;
  type: 'Record Label' | 'Lounge' | 'Bar' | 'Club';
  location: string;
  description: string;
  imageUrl: string;
  capacity: number;
}

export type ViewType = 'insights' | 'artists' | 'venues';
