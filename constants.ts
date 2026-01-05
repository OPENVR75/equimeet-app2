
import { TransportMode } from './types';

export const TRANSPORT_OPTIONS = [
  { id: TransportMode.DRIVING, name: 'Driving', icon: '🚗' },
  { id: TransportMode.WALKING, name: 'Walking', icon: '🚶' },
  { id: TransportMode.BICYCLING, name: 'Bicycling', icon: '🚲' },
  { id: TransportMode.TRANSIT, name: 'Transit', icon: '🚌' },
];

export const PLACE_TYPES = [
  'restaurant', 'bar', 'cafe', 'park', 'library', 'museum'
];
