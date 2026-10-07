import { useState } from "react";
import { Layers } from "lucide-react";
import { useIsAdmin } from "@/features/common/auth/hooks/useIsAdmin";
import { useGetPlaces } from "../../hooks/useGetPlaces";
import type { Place } from "../../types";
import { AddPlaceDialog } from "./AddPlaceDialog";
import { EditPlaceDialog } from "./EditPlaceDialog";
import { PlaceListItem } from "./PlaceListItem";
import { ProjectFormDialog } from "@/features/projects/components/ProjectFormDialog";
import { FiltersDialog } from "./FiltersDialog";
import { usePlaceApiFilters } from "../../stores/usePlaceFiltersStore";

interface IProps {
  selectedPlaceId: string | null;
  setSelectedPlaceId(id: string | null): void;
}

export const LeftSidebar = ({ selectedPlaceId, setSelectedPlaceId }: IProps) => {
  const isAdmin = useIsAdmin();
  const filters = usePlaceApiFilters();
  const { data: places, isLoading, isError } = useGetPlaces(filters);
  const [editingPlace, setEditingPlace] = useState<Place | null>(null);
  const [projectPlace, setProjectPlace] = useState<Place | null>(null);

  return (
    <div className="flex h-full w-[400px] shrink-0 flex-col border-r bg-background p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Locuri</h2>
        <div className="flex items-center gap-2">
          <FiltersDialog />
          {isAdmin && <AddPlaceDialog />}
        </div>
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
              Nu am putut găsi locuri relevante.
            </p>
          </div>
        )}
        {places && places.length > 0 && (
          <ul className="space-y-2">
            {places.map((place) => (
              <PlaceListItem
                key={place.id}
                place={place}
                isSelected={selectedPlaceId === place.id}
                onSelect={setSelectedPlaceId}
                onEdit={setEditingPlace}
                onCreateProject={setProjectPlace}
                onDeleted={(deleted) => {
                  if (deleted.id === selectedPlaceId) setSelectedPlaceId(null);
                }}
              />
            ))}
          </ul>
        )}
      </div>

      {isAdmin && projectPlace && (
        <ProjectFormDialog
          key={projectPlace.id}
          placeId={projectPlace.id}
          open
          onOpenChange={(open) => {
            if (!open) setProjectPlace(null);
          }}
        />
      )}

      {isAdmin && editingPlace && (
        <EditPlaceDialog
          key={editingPlace.id}
          place={editingPlace}
          open
          onOpenChange={(open) => {
            if (!open) setEditingPlace(null);
          }}
        />
      )}
    </div>
  );
};
