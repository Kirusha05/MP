import { Route } from "lucide-react";
import { useGetTours } from "../hooks/useGetTours";
import { useTourEditorStore } from "../stores/useTourEditorStore";
import { TourListItem } from "./TourListItem";

interface IProps {
  selectedTourId: string | null;
  setSelectedTourId(id: string | null): void;
}

export const TourList = ({ selectedTourId, setSelectedTourId }: IProps) => {
  const { data: tours, isLoading, isError } = useGetTours();
  const startEdit = useTourEditorStore((state) => state.startEdit);

  return (
    <>
      {isLoading && (
        <p className="text-sm text-muted-foreground">Se încarcă tururile...</p>
      )}
      {isError && (
        <p className="text-sm text-destructive">Tururile nu au putut fi încărcate.</p>
      )}
      {tours && tours.length === 0 && (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="mb-3 rounded-full bg-muted p-3">
            <Route className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="font-medium">Nu există tururi.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Încă nu a fost creat niciun tur.
          </p>
        </div>
      )}
      {tours && tours.length > 0 && (
        <ul className="space-y-2">
          {tours.map((tour) => (
            <TourListItem
              key={tour.id}
              tour={tour}
              isSelected={selectedTourId === tour.id}
              onSelect={(id) => setSelectedTourId(id === selectedTourId ? null : id)}
              onEdit={(tour) => {
                setSelectedTourId(tour.id);
                startEdit(tour);
              }}
              onDeleted={(deleted) => {
                if (deleted.id === selectedTourId) setSelectedTourId(null);
              }}
            />
          ))}
        </ul>
      )}
    </>
  );
};
