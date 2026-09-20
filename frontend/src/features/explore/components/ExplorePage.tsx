import { LeftSidebar } from "./left-sidebar/LeftSidebar";
import { RightSidebar } from "./right-sidebar/RightSidebar";
import { PlacesMap } from "./map/PlacesMap";
import { useState } from "react";

export function ExplorePage() {
  const [selectedPlaceId, setSelectedPlaceId] = useState<null | string>(null);

  return (
    <div className="h-[93vh] w-full overflow-hidden relative flex">
      <LeftSidebar
        selectedPlaceId={selectedPlaceId}
        setSelectedPlaceId={setSelectedPlaceId}
      />
      <PlacesMap
        selectedPlaceId={selectedPlaceId}
        setSelectedPlaceId={setSelectedPlaceId}
      />
      {selectedPlaceId && (
        <RightSidebar
          selectedPlaceId={selectedPlaceId}
          setSelectedPlaceId={setSelectedPlaceId}
        />
      )}
    </div>
  );
}
