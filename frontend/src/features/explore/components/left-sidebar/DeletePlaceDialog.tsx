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
import type { Place } from "../../types";
import { useDeletePlace } from "../../hooks/useDeletePlace";

interface IProps {
  place: Place;
  open: boolean;
  onOpenChange(open: boolean): void;
  onDeleted(place: Place): void;
}

export function DeletePlaceDialog({ place, open, onOpenChange, onDeleted }: IProps) {
  const { mutate, isPending } = useDeletePlace();

  const handleDelete = () => {
    mutate(place.id, {
      onSuccess: () => {
        toast.success("Locul a fost șters");
        onOpenChange(false);
        onDeleted(place);
      },
      onError: (error) => {
        toast.error(error.message || "Nu s-a putut șterge locul");
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !isPending && onOpenChange(next)}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Șterge locul</DialogTitle>
          <DialogDescription>
            Sigur vrei să ștergi „{place.name}”? Această acțiune nu poate fi anulată.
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
