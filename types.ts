
export enum TransportMode {
  DRIVING = 'DRIVING',
  WALKING = 'WALKING',
  BICYCLING = 'BICYCLING',
  TRANSIT = 'TRANSIT',
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Participant {
  id: string;
  name: string;
  transport: TransportMode;
  location: Coordinates;
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  rating?: number;
  location: Coordinates;
  votes: string[]; // Array of participant IDs who voted
}

export enum MeetingStatus {
  WAITING_FOR_PARTICIPANTS = 'WAITING_FOR_PARTICIPANTS',
  SEARCHING = 'SEARCHING',
  VOTING = 'VOTING',
  RESULT = 'RESULT',
}

export interface MeetingPreferences {
  placeType: string;
  minRating: number;
}

export interface Meeting {
  id: string;
  creatorId: string;
  createdAt: number; // timestamp
  participants: Participant[];
  preferences: MeetingPreferences;
  status: MeetingStatus;
  suggestedVenues: Venue[];
  midpoint?: Coordinates;
}
