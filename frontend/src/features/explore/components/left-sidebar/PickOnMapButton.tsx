import { MapPinned } from "lucide-react";
import { Button } from "@/components/ui";
import { useMapPickStore, type PickedCoordinates } from "../../stores/useMapPickStore";

// ~11 cm precision, plenty for a building
const round = (value: number) => Number(value.toFixed(6));

interface IProps {
  onPick(coordinates: PickedCoordinates): void;
}

export function PickOnMapButton({ onPick }: IProps) {
  const start = useMapPickStore((state) => state.start);

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="w-fit cursor-pointer"
      onClick={() =>
        start(({ latitude, longitude }) =>
          onPick({ latitude: round(latitude), longitude: round(longitude) }),
        )
      }
    >
      <MapPinned className="h-4 w-4" />
      Selectează pe hartă
    </Button>
  );
}
