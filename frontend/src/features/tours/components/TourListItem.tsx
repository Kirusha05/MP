import { useState } from "react";
import { Clock, Footprints, MoreVertical, Pencil, Route, Trash2 } from "lucide-react";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui";
import { useIsAdmin } from "@/features/common/auth/hooks/useIsAdmin";
import type { Tour } from "../types";
import { formatDistance, formatMinutes } from "../utils";
import { DeleteTourDialog } from "./DeleteTourDialog";

interface IProps {
  tour: Tour;
  isSelected: boolean;
  onSelect(id: string): void;
  onEdit(tour: Tour): void;
  onDeleted(tour: Tour): void;
}

export const TourListItem = ({ tour, isSelected, onSelect, onEdit, onDeleted }: IProps) => {
  const isAdmin = useIsAdmin();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  return (
    <>
      <li
        onClick={() => onSelect(tour.id)}
        className={`text-brand rounded-lg border ${isSelected ? "border-brand" : ""} px-3 py-2 cursor-pointer`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-start gap-3">
            <div className="mt-0.5 shrink-0 rounded-md bg-brand/10 p-2 text-brand">
              <Route className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="font-medium">{tour.name}</p>
              <p className="text-sm text-muted-foreground">
                {tour.place_ids.length} opriri · {formatDistance(tour.route.distance_m)}
              </p>
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1" title="Timp de mers pe jos">
                  <Footprints className="h-3.5 w-3.5" />
                  {formatMinutes(tour.route.duration_s / 60)}
                </span>
                {tour.duration_minutes && (
                  <span className="inline-flex items-center gap-1" title="Durata totală a turului">
                    <Clock className="h-3.5 w-3.5" />
                    {formatMinutes(tour.duration_minutes)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {isAdmin && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 cursor-pointer"
                  aria-label={`Opțiuni pentru ${tour.name}`}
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
                <DropdownMenuItem onSelect={() => onEdit(tour)}>
                  <Pencil />
                  Editează
                </DropdownMenuItem>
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
        <DeleteTourDialog
          tour={tour}
          open={isDeleteOpen}
          onOpenChange={setIsDeleteOpen}
          onDeleted={onDeleted}
        />
      )}
    </>
  );
};
