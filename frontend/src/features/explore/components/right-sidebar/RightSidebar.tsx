import { Button } from "@/components/ui";
import { useGetPlace } from "../../hooks/useGetPlace";
import { XIcon } from "lucide-react";
import PlaceDetails from "./PlaceDetails";

interface IProps {
  selectedPlaceId: string;
  setSelectedPlaceId(id: string | null): void;
}

export const RightSidebar = ({ selectedPlaceId, setSelectedPlaceId }: IProps) => {
  const { data: place, isLoading, isError } = useGetPlace(selectedPlaceId);

  const closeSidebarHandler = () => {
    setSelectedPlaceId(null);
  }

  return (
    <div className="flex h-full w-[400px] shrink-0 flex-col border-r bg-background p-4 pb-0 relative">
      <Button onClick={closeSidebarHandler} variant="ghost" className="absolute top-4 right-2" size="icon-sm">
        <XIcon />
      </Button>
      
      {isLoading && (
        <p className="text-sm text-muted-foreground">Se încarcă...</p>
      )}
      {isError && (
        <p className="text-sm text-destructive">
          Locul nu a putut fi încărcat...
        </p>
      )}
      {place && <PlaceDetails place={place} />}
    </div>
  );
};
