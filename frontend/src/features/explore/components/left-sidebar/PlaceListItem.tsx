import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui";
import type { Place } from "../../types";
import { useIsAdmin } from "@/features/common/auth/hooks/useIsAdmin";
import { DeletePlaceDialog } from "./DeletePlaceDialog";

interface IProps {
  place: Place;
  isSelected: boolean;
  onSelect(id: string): void;
  onEdit(place: Place): void;
  onDeleted(place: Place): void;
}

export const PlaceListItem = ({
  place,
  isSelected,
  onSelect,
  onEdit,
  onDeleted,
}: IProps) => {
  const isAdmin = useIsAdmin();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  return (
    <>
      <li
        onClick={() => onSelect(place.id)}
        className={`text-brand rounded-lg border ${isSelected ? "border-brand" : ""} px-3 py-2 cursor-pointer`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-medium">{place.name}</p>
            <p className="text-sm text-muted-foreground">{place.address}</p>
          </div>
          {isAdmin && (
            <div className="flex shrink-0 items-center">
              <Button
                variant="ghost"
                size="icon"
                className="cursor-pointer"
                aria-label={`Editează ${place.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(place);
                }}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="cursor-pointer text-destructive hover:text-destructive"
                aria-label={`Șterge ${place.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsDeleteOpen(true);
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </li>

      {isAdmin && (
        <DeletePlaceDialog
          place={place}
          open={isDeleteOpen}
          onOpenChange={setIsDeleteOpen}
          onDeleted={onDeleted}
        />
      )}
    </>
  );
};
