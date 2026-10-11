import { toast } from "sonner";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui";
import type { Tour } from "../types";
import { useDeleteTour } from "../hooks/useDeleteTour";

interface IProps {
  tour: Tour;
  open: boolean;
  onOpenChange(open: boolean): void;
  onDeleted(tour: Tour): void;
}

export function DeleteTourDialog({ tour, open, onOpenChange, onDeleted }: IProps) {
  const { mutate, isPending } = useDeleteTour();

  const handleDelete = () => {
    mutate(tour.id, {
      onSuccess: () => {
        toast.success("Turul a fost șters");
        onOpenChange(false);
        onDeleted(tour);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !isPending && onOpenChange(next)}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Șterge turul</DialogTitle>
          <DialogDescription>
            Sigur vrei să ștergi „{tour.name}”? Această acțiune nu poate fi anulată.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            Anulează
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={isPending}>
            {isPending ? "Se șterge..." : "Șterge"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
