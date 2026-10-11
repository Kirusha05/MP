import { useState } from "react";
import { Layers, Plus } from "lucide-react";
import { Button, ToggleGroup, ToggleGroupItem } from "@/components/ui";
import { useIsAdmin } from "@/features/common/auth/hooks/useIsAdmin";
import { useGetPlaces } from "../../hooks/useGetPlaces";
import type { Place } from "../../types";
import { AddPlaceDialog } from "./AddPlaceDialog";
import { EditPlaceDialog } from "./EditPlaceDialog";
import { PlaceListItem } from "./PlaceListItem";
import { ProjectFormDialog } from "@/features/projects/components/ProjectFormDialog";
import { FiltersDialog } from "./FiltersDialog";
import { usePlaceApiFilters } from "../../stores/usePlaceFiltersStore";
import { TourList } from "@/features/tours/components/TourList";
import { TourEditor } from "@/features/tours/components/TourEditor";
import { useTourEditorStore } from "@/features/tours/stores/useTourEditorStore";

export type SidebarMode = "places" | "tours";

interface IProps {
  mode: SidebarMode;
  setMode(mode: SidebarMode): void;
  selectedPlaceId: string | null;
  setSelectedPlaceId(id: string | null): void;
  selectedTourId: string | null;
  setSelectedTourId(id: string | null): void;
}

export const LeftSidebar = ({
  mode,
  setMode,
  selectedPlaceId,
  setSelectedPlaceId,
  selectedTourId,
  setSelectedTourId,
}: IProps) => {
  const isAdmin = useIsAdmin();
  const filters = usePlaceApiFilters();
  const { data: places, isLoading, isError } = useGetPlaces(filters);
  const [editingPlace, setEditingPlace] = useState<Place | null>(null);
  const [projectPlace, setProjectPlace] = useState<Place | null>(null);
  const tourDraft = useTourEditorStore((state) => state.draft);
  const startNewTour = useTourEditorStore((state) => state.startNew);

  return (
    <div className="flex h-full w-[400px] shrink-0 flex-col border-r bg-background p-4">
      <div className="flex items-center justify-between gap-3">
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={0}
          value={mode}
          // Radix sends "" when the active item is clicked again; keep the current mode
          onValueChange={(value) => value && setMode(value as SidebarMode)}
        >
          <ToggleGroupItem value="places" className="cursor-pointer px-3 data-[state=on]:bg-brand data-[state=on]:text-white data-[state=on]:hover:bg-brand-hover data-[state=on]:hover:text-white">
            Locuri
          </ToggleGroupItem>
          <ToggleGroupItem value="tours" className="cursor-pointer px-3 data-[state=on]:bg-brand data-[state=on]:text-white data-[state=on]:hover:bg-brand-hover data-[state=on]:hover:text-white">
            Tururi
          </ToggleGroupItem>
        </ToggleGroup>
        <div className="flex items-center gap-2">
          {mode === "places" && <FiltersDialog />}
          {mode === "places" && isAdmin && <AddPlaceDialog />}
          {mode === "tours" && isAdmin && !tourDraft && (
            <Button
              className="bg-brand cursor-pointer hover:bg-brand-hover"
              onClick={() => {
                setSelectedTourId(null);
                startNewTour();
              }}
            >
              <Plus className="h-4 w-4" />
              Adaugă
            </Button>
          )}
        </div>
      </div>

      {mode === "tours" && (
        <div className="mt-4 min-h-0 flex-1 overflow-y-auto">
          {isAdmin && tourDraft ? (
            <TourEditor
              draft={tourDraft}
              onSaved={(tour) => setSelectedTourId(tour.id)}
            />
          ) : (
            <TourList
              selectedTourId={selectedTourId}
              setSelectedTourId={setSelectedTourId}
            />
          )}
        </div>
      )}

      {mode === "places" && <div className="mt-4 min-h-0 flex-1 overflow-y-auto">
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
      </div>}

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
