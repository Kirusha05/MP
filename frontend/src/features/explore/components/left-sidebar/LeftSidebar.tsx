import { Layers } from "lucide-react";
import { useIsAdmin } from "@/features/common/auth/hooks/useIsAdmin";
import { useGetPlaces } from "../../hooks/useGetPlaces";
import { AddPlaceDialog } from "./AddPlaceDialog";

interface IProps {
  selectedPlaceId: string | null;
  setSelectedPlaceId(id: string | null): void;
}

export const LeftSidebar = ({ selectedPlaceId, setSelectedPlaceId }: IProps) => {
  const isAdmin = useIsAdmin();
  const { data: places, isLoading, isError } = useGetPlaces();

  return (
    <div className="flex h-full w-[400px] shrink-0 flex-col border-r bg-background p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Locuri</h2>
        {isAdmin && <AddPlaceDialog />}
      </div>

      <div className="mt-4 min-h-0 flex-1 overflow-y-auto">
        {isLoading && (
          <p className="text-sm text-muted-foreground">Loading places...</p>
        )}
        {isError && (
          <p className="text-sm text-destructive">Failed to load places.</p>
        )}
        {places && places.length === 0 && (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="mb-3 rounded-full bg-muted p-3">
              <Layers className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="font-medium">Nu există locuri.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Adaugă un loc pentru a-l vedea pe hartă.
            </p>
          </div>
        )}
        {places && places.length > 0 && (
          <ul className="space-y-2">
            {places.map((place) => (
              <li
                key={place.id}
                onClick={() => setSelectedPlaceId(place.id)}
                className={`text-brand rounded-lg border ${selectedPlaceId == place.id ? "border-brand" : ""} px-3 py-2 cursor-pointer`}
              >
                <p className="font-medium">{place.name}</p>
                <p className="text-sm text-muted-foreground">{place.address}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
