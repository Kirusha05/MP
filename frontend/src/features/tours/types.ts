export interface GeoJsonLineString {
  type: "LineString";
  coordinates: [number, number][]; // [lon, lat]
}

export interface TourRoute {
  geometry: GeoJsonLineString;
  distance_m: number;
  duration_s: number;
  profile: string;
  computed_at: string;
}

export interface Tour {
  id: string;
  name: string;
  description: string;
  duration_minutes: number | null;
  place_ids: string[]; // ordered: the visiting order
  route: TourRoute;
  created_at: string | null;
  updated_at: string | null;
}

export interface CreateTourRequest {
  name: string;
  description: string;
  duration_minutes: number | null;
  place_ids: string[];
}

export interface UpdateTourRequest {
  name?: string;
  description?: string;
  duration_minutes?: number | null;
  place_ids?: string[];
}
