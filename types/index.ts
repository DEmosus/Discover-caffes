export interface CoffeeStore {
  id: string;
  name: string;
  address: string;
  locality: string;
  imgUrl: string;
  voting?: number;
  recordId?: string;
  websiteUrl?: string;
  categories?: string[];
  website?: string;
  tel?: string;
  hours?: string;
  hoursOpen?: boolean;
  rating?: number;
  price?: number;
  description?: string;
  latitude?: number;
  longitude?: number;
  tips?: string[];
  distance?: number;
}

export interface AirtableRecord {
  recordId: string;
  id: string;
  name: string;
  address: string;
  locality: string;
  imgUrl: string;
  voting: number;
}

export interface SearchParams {
  name?: string;
  address?: string;
  locality?: string;
  imgUrl?: string;
}
