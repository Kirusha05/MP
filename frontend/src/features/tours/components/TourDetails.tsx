import { Clock, Footprints, Route } from "lucide-react";
import { useGetPlaces } from "@/features/explore/hooks/useGetPlaces";
import type { Tour } from "../types";
import { formatDistance, formatMinutes } from "../utils";

interface IProps {
  tour: Tour;
  onSelectPlace(id: string): void;
}

export const TourDetails = ({ tour, onSelectPlace }: IProps) => {
  const { data: places } = useGetPlaces({});
  const placesById = new Map((places ?? []).map((place) => [place.id, place]));

  return (
    <div className="overflow-y-auto pb-4">
      <h2 className="pr-8 text-3xl font-bold leading-tight">{tour.name}</h2>

      <div className="mt-2 mb-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 border-r pr-2">
          <Route size={15} />
          {formatDistance(tour.route.distance_m)}
        </span>
        <span className="inline-flex items-center gap-1.5 border-r pr-2" title="Timp de mers pe jos">
          <Footprints size={15} />
          {formatMinutes(tour.route.duration_s / 60)} de mers
        </span>
        {tour.duration_minutes && (
          <span className="inline-flex items-center gap-1.5" title="Durata totală a turului">
            <Clock size={15} />
            {formatMinutes(tour.duration_minutes)} în total
          </span>
        )}
      </div>

      {tour.description && (
        <p className="mb-4 whitespace-pre-line text-sm leading-relaxed">{tour.description}</p>
      )}

      <h3 className="mb-2 font-semibold">Opriri</h3>
      <ol className="space-y-1.5">
        {tour.place_ids.map((placeId, index) => {
          const place = placesById.get(placeId);
          return (
            <li
              key={`${placeId}-${index}`}
              onClick={() => onSelectPlace(placeId)}
              className="flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 hover:border-brand"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{place?.name ?? "Loc necunoscut"}</p>
                {place && (
                  <p className="truncate text-xs text-muted-foreground">{place.address}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
