import { useState } from "react";
import { toast } from "sonner";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Textarea,
} from "@/components/ui";
import { PlaceStatus, type Place, type UpdatePlaceRequest } from "../../types";
import { useUpdatePlace } from "../../hooks/useUpdatePlace";
import { useIsPickingOnMap } from "../../stores/useMapPickStore";
import { PickOnMapButton } from "./PickOnMapButton";

type FormState = {
  name: string;
  address: string;
  latitude: string;
  longitude: string;
  category: string;
  architecturalStyle: string;
  status: string;
  yearBuilt: string;
  shortDescription: string;
  fullHistory: string;
  photoUrls: string;
};

const placeToForm = (place: Place): FormState => ({
  name: place.name,
  address: place.address,
  latitude: String(place.latitude),
  longitude: String(place.longitude),
  category: place.category,
  architecturalStyle: place.architecturalStyle,
  status: place.status,
  yearBuilt: String(place.yearBuilt),
  shortDescription: place.shortDescription,
  fullHistory: place.fullHistory,
  photoUrls: place.photo_urls.join("\n"),
});

const parsePhotoUrls = (value: string) =>
  value
    .split(/[\n,]/)
    .map((url) => url.trim())
    .filter(Boolean);

const validate = (form: FormState): string | null => {
  if (!form.name.trim()) return "Name is required.";
  if (!form.address.trim()) return "Address is required.";
  if (!form.latitude.trim()) return "Latitude is required.";
  if (!form.longitude.trim()) return "Longitude is required.";
  if (!form.category.trim()) return "Category is required.";
  if (!form.architecturalStyle.trim()) return "Architectural style is required.";
  if (!form.yearBuilt.trim()) return "Year built is required.";
  if (!form.shortDescription.trim()) return "Short description is required.";
  if (!form.fullHistory.trim()) return "Full history is required.";

  if (Number.isNaN(Number(form.latitude))) return "Latitude must be a number.";
  if (Number.isNaN(Number(form.longitude))) return "Longitude must be a number.";
  if (!Number.isInteger(Number(form.yearBuilt))) return "Year built must be a whole number.";

  if (!parsePhotoUrls(form.photoUrls).length) return "Must include at least one photo URL.";

  return null;
};

const buildPayload = (form: FormState): UpdatePlaceRequest => ({
  name: form.name.trim(),
  address: form.address.trim(),
  latitude: Number(form.latitude),
  longitude: Number(form.longitude),
  category: form.category.trim(),
  architecturalStyle: form.architecturalStyle.trim(),
  status: form.status,
  yearBuilt: Number(form.yearBuilt),
  shortDescription: form.shortDescription.trim(),
  fullHistory: form.fullHistory.trim(),
  photo_urls: parsePhotoUrls(form.photoUrls),
});

interface IProps {
  place: Place;
  open: boolean;
  onOpenChange(open: boolean): void;
}

export function EditPlaceDialog({ place, open, onOpenChange }: IProps) {
  const [form, setForm] = useState<FormState>(() => placeToForm(place));
  const { mutate, isPending } = useUpdatePlace();
  const isPicking = useIsPickingOnMap();

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleOpenChange = (nextOpen: boolean) => {
    // Re-sync with the latest place data every time the dialog opens or closes.
    setForm(placeToForm(place));
    onOpenChange(nextOpen);
  };

  const handleSave = () => {
    const error = validate(form);
    if (error) {
      toast.error(error);
      return;
    }

    mutate(
      { placeId: place.id, body: buildPayload(form) },
      {
        onSuccess: () => {
          toast.success("Locul a fost actualizat");
          onOpenChange(false);
        },
        onError: () => {
          toast.error("Nu s-a putut actualiza locul");
        },
      },
    );
  };

  return (
    <Dialog open={open && !isPicking} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Editează locul</DialogTitle>
          <DialogDescription>Modifică detaliile locului selectat.</DialogDescription>
        </DialogHeader>

        <div className="grid gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="edit-place-name">Nume</Label>
            <Input
              id="edit-place-name"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-place-address">Adresă</Label>
            <Input
              id="edit-place-address"
              value={form.address}
              onChange={(e) => updateField("address", e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="edit-place-latitude">Latitudine</Label>
              <Input
                id="edit-place-latitude"
                value={form.latitude}
                onChange={(e) => updateField("latitude", e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-place-longitude">Longitudine</Label>
              <Input
                id="edit-place-longitude"
                value={form.longitude}
                onChange={(e) => updateField("longitude", e.target.value)}
              />
            </div>
          </div>
          <PickOnMapButton
            onPick={({ latitude, longitude }) =>
              setForm((current) => ({
                ...current,
                latitude: String(latitude),
                longitude: String(longitude),
              }))
            }
          />
          <div className="space-y-1.5">
            <Label htmlFor="edit-place-category">Categorie</Label>
            <Input
              id="edit-place-category"
              value={form.category}
              onChange={(e) => updateField("category", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-place-style">Stil arhitectural</Label>
            <Input
              id="edit-place-style"
              value={form.architecturalStyle}
              onChange={(e) => updateField("architecturalStyle", e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="edit-place-status">Status</Label>
              <select
                id="edit-place-status"
                className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm"
                value={form.status}
                onChange={(e) => updateField("status", e.target.value)}
              >
                {Object.values(PlaceStatus).map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-place-year">Anul construcției</Label>
              <Input
                id="edit-place-year"
                value={form.yearBuilt}
                onChange={(e) => updateField("yearBuilt", e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-place-short">Descriere scurtă</Label>
            <Textarea
              id="edit-place-short"
              value={form.shortDescription}
              onChange={(e) => updateField("shortDescription", e.target.value)}
              rows={2}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-place-history">Descrierea/istoria completă</Label>
            <Textarea
              id="edit-place-history"
              value={form.fullHistory}
              onChange={(e) => updateField("fullHistory", e.target.value)}
              rows={4}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-place-photos">Photo URLs</Label>
            <Textarea
              id="edit-place-photos"
              value={form.photoUrls}
              onChange={(e) => updateField("photoUrls", e.target.value)}
              placeholder="O adresă URL per linie"
              rows={2}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            Anulează
          </Button>
          <Button
            onClick={handleSave}
            disabled={isPending}
            className="bg-brand hover:bg-brand-hover"
          >
            {isPending ? "Se salvează..." : "Salvează"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
