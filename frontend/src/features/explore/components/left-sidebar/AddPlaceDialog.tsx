import { useState } from "react";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  Textarea,
} from "@/components/ui";
import { PlaceStatus, type CreatePlaceRequest } from "../../types";
import { useCreatePlace } from "../../hooks/useCreatePlace";
import { useIsPickingOnMap } from "../../stores/useMapPickStore";
import { PickOnMapButton } from "./PickOnMapButton";

const INITIAL_FORM = {
  name: "",
  address: "",
  latitude: "",
  longitude: "",
  category: "",
  architecturalStyle: "",
  status: PlaceStatus.AT_RISK,
  yearBuilt: "",
  shortDescription: "",
  fullHistory: "",
  photoUrls: "",
};

const parsePhotoUrls = (value: string) =>
  value
    .split(/[\n,]/)
    .map((url) => url.trim())
    .filter(Boolean);

const validate = (form: typeof INITIAL_FORM): string | null => {
  if (!form.name.trim()) return "Name is required.";
  if (!form.address.trim()) return "Address is required.";
  if (!form.latitude.trim()) return "Latitude is required.";
  if (!form.longitude.trim()) return "Longitude is required.";
  if (!form.category.trim()) return "Category is required.";
  if (!form.architecturalStyle.trim()) return "Architectural style is required.";
  if (!form.status.trim()) return "Status is required.";
  if (!form.yearBuilt.trim()) return "Year built is required.";
  if (!form.shortDescription.trim()) return "Short description is required.";
  if (!form.fullHistory.trim()) return "Full history is required.";

  const latitude = Number(form.latitude);
  const longitude = Number(form.longitude);
  const yearBuilt = Number(form.yearBuilt);

  if (Number.isNaN(latitude)) return "Latitude must be a number.";
  if (Number.isNaN(longitude)) return "Longitude must be a number.";
  if (!Number.isInteger(yearBuilt)) return "Year built must be a whole number.";

  if (!form.photoUrls.length) return "Must include at least one photo URL.";

  return null;
};

const buildPayload = (form: typeof INITIAL_FORM): CreatePlaceRequest => ({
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

export function AddPlaceDialog() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const { mutate, isPending } = useCreatePlace();
  const isPicking = useIsPickingOnMap();

  const updateField = (field: keyof typeof INITIAL_FORM, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setForm(INITIAL_FORM);
    }
  };

  const handleCreate = () => {
    const error = validate(form);
    if (error) {
      toast.error(error);
      return;
    }

    mutate(buildPayload(form), {
      onSuccess: () => {
        toast.success("Locul a fost creat");
        setForm(INITIAL_FORM);
        setOpen(false);
      },
      onError: () => {},
    });
  };

  return (
    <Dialog open={open && !isPicking} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-brand cursor-pointer hover:bg-brand-hover">
          <Plus className="h-4 w-4" />
          Adaugă
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Adaugă un nou loc</DialogTitle>
          <DialogDescription>
            Completează detaliile despre loc pentru a-l adăuga pe hartă.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="place-name">Nume</Label>
            <Input
              id="place-name"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="e.g. Muzeul Național"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="place-address">Adresă</Label>
            <Input
              id="place-address"
              value={form.address}
              onChange={(e) => updateField("address", e.target.value)}
              placeholder="e.g. 31 August 1989 St."
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="place-latitude">Latitudine</Label>
              <Input
                id="place-latitude"
                value={form.latitude}
                onChange={(e) => updateField("latitude", e.target.value)}
                placeholder="47.0105"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="place-longitude">Longitudine</Label>
              <Input
                id="place-longitude"
                value={form.longitude}
                onChange={(e) => updateField("longitude", e.target.value)}
                placeholder="28.8322"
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
            <Label htmlFor="place-category">Categorie</Label>
            <Input
              id="place-category"
              value={form.category}
              onChange={(e) => updateField("category", e.target.value)}
              placeholder="e.g. muzeu"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="place-style">Stil arhitectural</Label>
            <Input
              id="place-style"
              value={form.architecturalStyle}
              onChange={(e) => updateField("architecturalStyle", e.target.value)}
              placeholder="e.g. neoclasicism"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="place-status">Status</Label>
              <select
                id="place-status"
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
              <Label htmlFor="place-year">Anul construcției</Label>
              <Input
                id="place-year"
                value={form.yearBuilt}
                onChange={(e) => updateField("yearBuilt", e.target.value)}
                placeholder="1890"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="place-short">Descriere scurtă</Label>
            <Textarea
              id="place-short"
              value={form.shortDescription}
              onChange={(e) => updateField("shortDescription", e.target.value)}
              placeholder="Un scurt rezumat..."
              rows={2}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="place-history">Descrierea/istoria completă</Label>
            <Textarea
              id="place-history"
              value={form.fullHistory}
              onChange={(e) => updateField("fullHistory", e.target.value)}
              placeholder="Întreaga istorie a acestui loc..."
              rows={4}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="place-photos">Photo URLs</Label>
            <Textarea
              id="place-photos"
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
          <Button onClick={handleCreate} disabled={isPending} className="bg-brand hover:bg-brand-hover">
            {isPending ? "Se creează..." : "Creează"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
