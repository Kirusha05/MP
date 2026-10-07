import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { FilePlus2, HandCoins, MoreVertical, Pencil, Trash2 } from "lucide-react";
import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui";
import type { Place } from "../../types";
import { useIsAdmin } from "@/features/common/auth/hooks/useIsAdmin";
import { getCategoryIcon } from "../../utils";
import { DeletePlaceDialog } from "./DeletePlaceDialog";

interface IProps {
  place: Place;
  isSelected: boolean;
  onSelect(id: string): void;
  onEdit(place: Place): void;
  onCreateProject(place: Place): void;
  onDeleted(place: Place): void;
}

export const PlaceListItem = ({
  place,
  isSelected,
  onSelect,
  onEdit,
  onCreateProject,
  onDeleted,
}: IProps) => {
  const isAdmin = useIsAdmin();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const CategoryIcon = getCategoryIcon(place.category);

  return (
    <>
      <li
        onClick={() => onSelect(place.id)}
        className={`text-brand rounded-lg border ${isSelected ? "border-brand" : ""} px-3 py-2 cursor-pointer`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex flex-col items-center gap-2">
              <div className="mt-0.5 shrink-0 rounded-md bg-brand/10 p-2 text-brand">
                <CategoryIcon className="h-5 w-5" />
              </div>
              <Badge className="bg-brand">{place.yearBuilt}</Badge>
            </div>
            <div className="min-w-0">
              <p className="font-medium">{place.name}</p>
              <p className="text-sm text-muted-foreground">{place.address}</p>
            </div>
          </div>

          {/* Options menu */}
          {isAdmin && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 cursor-pointer"
                  aria-label={`Opțiuni pentru ${place.name}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              {/* Portalled content still bubbles React events to the <li>, so stop them here */}
              <DropdownMenuContent
                align="end"
                className="w-auto min-w-48 text-foreground/70"
                onClick={(e) => e.stopPropagation()}
              >
                <DropdownMenuItem onSelect={() => onEdit(place)}>
                  <Pencil />
                  Editează
                </DropdownMenuItem>
                {place.project ? (
                  <DropdownMenuItem asChild>
                    <Link
                      to="/project/$projectId"
                      params={{ projectId: place.project.id }}
                    >
                      <HandCoins />
                      Vezi proiectul
                    </Link>
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem onSelect={() => onCreateProject(place)}>
                    <FilePlus2 />
                    Creează proiect
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem
                  variant="destructive"
                  onSelect={() => setIsDeleteOpen(true)}
                >
                  <Trash2 />
                  Șterge
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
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
