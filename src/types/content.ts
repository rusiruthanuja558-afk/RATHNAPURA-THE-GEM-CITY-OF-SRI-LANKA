export type Language = 'en' | 'si';

export interface LocalizedText {
  en: string;
  si: string;
}

export interface GemstoneItem {
  id: string;
  name: LocalizedText;
  sinhalaSubtitle: string;
  mineralFamily: LocalizedText;
  mohsHardness: string;
  crystalSystem: LocalizedText;
  image: string;
  imageCredit: string;
  accentHex: string;
  description: LocalizedText;
  characteristics: LocalizedText;
  colourVariations: LocalizedText;
  historicalImportance: LocalizedText;
}

export type AttractionScope = 'city' | 'district';
export type AttractionCategory =
  | 'waterfall'
  | 'religious'
  | 'nature'
  | 'heritage'
  | 'town'
  | 'river';

export interface AttractionItem {
  id: string;
  name: LocalizedText;
  scope: AttractionScope;
  category: AttractionCategory;
  location: LocalizedText;
  distanceFromCity: LocalizedText;
  coordinates: [number, number]; // [lat, lng]
  image: string;
  imageCredit: string;
  summary: LocalizedText;
  details: LocalizedText;
  highlights: LocalizedText[];
  bestTime: LocalizedText;
  tips: LocalizedText;
  elevationOrSize?: LocalizedText;
}

export interface HistoryMilestone {
  id: string;
  era: LocalizedText;
  period: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  image?: string;
}

export interface ReligiousSite {
  id: string;
  tradition: 'buddhist' | 'devalaya' | 'hindu' | 'islamic' | 'christian';
  traditionLabel: LocalizedText;
  name: LocalizedText;
  location: LocalizedText;
  description: LocalizedText;
  festival: LocalizedText;
  image?: string;
  mapQuery: string;
}

export interface CultureItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  image?: string;
}

export interface FoodItem {
  id: string;
  category: 'meal' | 'sweet' | 'produce';
  name: LocalizedText;
  description: LocalizedText;
  image?: string;
}

export interface ItineraryDay {
  id: string;
  dayLabel: LocalizedText;
  title: LocalizedText;
  stops: {
    time: string;
    title: LocalizedText;
    note: LocalizedText;
  }[];
}

export interface BusinessCategory {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  guidance: LocalizedText;
  mapsSearchQuery: string;
}

export type GalleryCategory =
  | 'all'
  | 'gems'
  | 'waterfalls'
  | 'nature'
  | 'heritage'
  | 'culture'
  | 'food';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: LocalizedText;
  location: LocalizedText;
  image: string;
  credit: string;
  license: string;
  aspect: 'tall' | 'wide' | 'square';
}
