import { useEffect, useState } from "react";
import { Button } from "@/components/ui";
import { useGetPlace } from "../../hooks/useGetPlace";
import { XIcon } from "lucide-react";
import PlaceDetails from "./PlaceDetails";
import { useGetTour } from "@/features/tours/hooks/useGetTour";
import { TourDetails } from "@/features/tours/components/TourDetails";

const DEFAULT_WIDTH = 450;
const MIN_WIDTH = 400;
const MAX_WIDTH = 600;

const PlacePanel = ({ placeId }: { placeId: string }) => {
  const { data: place, isLoading, isError } = useGetPlace(placeId);

  return (
    <>
      {isLoading && (
        <p className="text-sm text-muted-foreground">Se încarcă...</p>
      )}
      {isError && (
        <p className="text-sm text-destructive">
          Locul nu a putut fi încărcat...
        </p>
      )}
      {place && <PlaceDetails place={place} />}
    </>
  );
};

interface TourPanelProps {
  tourId: string;
  onSelectPlace(id: string): void;
}

const TourPanel = ({ tourId, onSelectPlace }: TourPanelProps) => {
  const { data: tour, isLoading, isError } = useGetTour(tourId);

  return (
    <>
      {isLoading && (
        <p className="text-sm text-muted-foreground">Se încarcă...</p>
      )}
      {isError && (
        <p className="text-sm text-destructive">
          Turul nu a putut fi încărcat...
        </p>
      )}
      {tour && <TourDetails tour={tour} onSelectPlace={onSelectPlace} />}
    </>
  );
};

interface IProps {
  selectedPlaceId: string | null;
  setSelectedPlaceId(id: string | null): void;
  selectedTourId: string | null;
  setSelectedTourId(id: string | null): void;
}

// Shows the selected place; with no place selected, the selected tour.
export const RightSidebar = ({
  selectedPlaceId,
  setSelectedPlaceId,
  selectedTourId,
  setSelectedTourId,
}: IProps) => {
  const [width, setWidth] = useState(DEFAULT_WIDTH);
  const [isDragging, setIsDragging] = useState(false);

  // Disable text selection (and keep the resize cursor) across the whole page while dragging.
  useEffect(() => {
    if (!isDragging) return;

    const { userSelect, cursor } = document.body.style;
    document.body.style.userSelect = "none";
    document.body.style.cursor = "col-resize";

    return () => {
      document.body.style.userSelect = userSelect;
      document.body.style.cursor = cursor;
    };
  }, [isDragging]);

  // Closing a place goes back to the tour it was opened from, if any
  const closeSidebarHandler = () => {
    if (selectedPlaceId) setSelectedPlaceId(null);
    else setSelectedTourId(null);
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    // The sidebar is anchored to the right edge, so its width is the distance to it.
    const max = Math.min(MAX_WIDTH, window.innerWidth * 0.7);
    setWidth(Math.max(MIN_WIDTH, Math.min(max, window.innerWidth - e.clientX)));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.releasePointerCapture(e.pointerId);
    setIsDragging(false);
  };

  return (
    <div
      style={{ width }}
      className="flex h-full shrink-0 flex-col border-r bg-background p-4 pb-0 relative"
    >
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Redimensionează bara laterală"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className={`absolute inset-y-0 left-0 z-10 w-1.5 -translate-x-1/2 cursor-col-resize touch-none transition-colors hover:bg-brand/40 ${isDragging ? "bg-brand/60" : ""}`}
      />
      <Button onClick={closeSidebarHandler} variant="ghost" className="absolute top-4 right-2" size="icon-sm">
        <XIcon />
      </Button>

      {selectedPlaceId ? (
        <PlacePanel placeId={selectedPlaceId} />
      ) : (
        selectedTourId && (
          <TourPanel tourId={selectedTourId} onSelectPlace={setSelectedPlaceId} />
        )
      )}
    </div>
  );
};
