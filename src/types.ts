export type Lang = 'id' | 'en';

export type RoutePath =
  | '/'
  | '/menu'
  | '/roastery'
  | '/bantul'
  | '/wates'
  | '/about'
  | '/reserve';

export type BranchId = 'bantul' | 'wates';

export type PickerIntent = 'directions' | 'whatsapp';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface BranchFacility {
  key: string;
  confirmed: boolean;
  id: string;
  en: string;
}

export interface BranchPhotoSlot {
  id: string;
  label: LocalizedText;
  ratio: string;
}

export interface Branch {
  id: BranchId;
  slug: '/bantul' | '/wates';
  name: LocalizedText;
  shortName: string;
  role: LocalizedText;
  address: string;
  city: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappConfirmed: boolean;
  hours: {
    label: LocalizedText;
    openHour: number;
    closeHour: number;
    timezone: string;
  };
  googleRating: {
    score: string;
    reviews: number;
    reviewsFormattedId: string;
    reviewsFormattedEn: string;
    asOf: string;
  };
  typicalSpend: LocalizedText;
  coordinates: { lat: number; lng: number } | null;
  mapsUrl: string;
  delivery: {
    gofood: string | null;
    grabfood: string | null;
    shopeefood: string | null;
    note: LocalizedText;
  };
  facilities: BranchFacility[];
  photoSlots: BranchPhotoSlot[];
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  filterTags?: string[];
  bestSeller: boolean;
  priceDineIn: number | null;
  branches: BranchId[];
  description: LocalizedText;
  photo: string | null;
  photoCaption: LocalizedText;
}

export interface BagEntry {
  item: MenuItem;
  qty: number;
}
