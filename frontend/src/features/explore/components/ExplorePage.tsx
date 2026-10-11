import { LeftSidebar, type SidebarMode } from "./left-sidebar/LeftSidebar";
import { RightSidebar } from "./right-sidebar/RightSidebar";
import { PlacesMap } from "./map/PlacesMap";
import { useEffect, useState } from "react";
import { useTourEditorStore } from "@/features/tours/stores/useTourEditorStore";
import { useMapPickStore } from "../stores/useMapPickStore";

export function ExplorePage() {
  const [mode, setMode] = useState<SidebarMode>("places");
  const [selectedPlaceId, setSelectedPlaceId] = useState<null | string>(null);
  const [selectedTourId, setSelectedTourId] = useState<null | string>(null);
  const closeTourEditor = useTourEditorStore((state) => state.close);
  const cancelPicking = useMapPickStore((state) => state.cancel);

  // Leaving the page mid-pick would leave the map in pick mode on return
  useEffect(() => cancelPicking, [cancelPicking]);

  const changeMode = (next: SidebarMode) => {
    setMode(next);
    cancelPicking(); // the place dialogs live in the places view
    if (next === "places") {
      setSelectedTourId(null);
      closeTourEditor();
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] w-full overflow-hidden relative flex">
      <LeftSidebar
        mode={mode}
        setMode={changeMode}
        selectedPlaceId={selectedPlaceId}
        setSelectedPlaceId={setSelectedPlaceId}
        selectedTourId={selectedTourId}
        setSelectedTourId={setSelectedTourId}
      />
      <PlacesMap
        mode={mode}
        selectedPlaceId={selectedPlaceId}
        setSelectedPlaceId={setSelectedPlaceId}
        selectedTourId={selectedTourId}
      />
      {(selectedPlaceId || selectedTourId) && (
        <RightSidebar
          selectedPlaceId={selectedPlaceId}
          setSelectedPlaceId={setSelectedPlaceId}
          selectedTourId={selectedTourId}
          setSelectedTourId={setSelectedTourId}
        />
      )}
    </div>
  );
}
