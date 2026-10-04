import type { ProjectSummary } from "../projects/types";

export enum PlaceStatus {
  AT_RISK = "at risk",
  RESTORED = "restored",
  PLANNED = "planned",
}

export type PlaceCategory = "muzeu" | "bank" | "repair" | "school" | "conac";

export interface Place {
  id: string;
  name: string;

  address: string;
  latitude: number;
  longitude: number;

  category: string;
  architecturalStyle: string;
  status: PlaceStatus;

  yearBuilt: number;

  shortDescription: string;
  fullHistory: string;

  photo_urls: string[];

  project: ProjectSummary | null;

  created_at: string | null;
  updated_at: string | null;
}

export interface PlaceFilters {
  name?: string;
  address?: string;
  category?: string;
  architecturalStyle?: string;
  status?: string;
  yearBuilt?: number;
  yearFrom?: number;
  yearTo?: number;
}

export interface CreatePlaceRequest {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  category: string;
  architecturalStyle: string;
  status: string;
  yearBuilt: number;
  shortDescription: string;
  fullHistory: string;
  photo_urls: string[];
}

export interface UpdatePlaceRequest {
  name?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  category?: string;
  architecturalStyle?: string;
  status?: string;
  yearBuilt?: number;
  shortDescription?: string;
  fullHistory?: string;
  photo_urls?: string[];
}
