import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, MousePointerClick, Plus, X } from "lucide-react";
import {
  Button,
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Textarea,
} from "@/components/ui";
import { useGetPlaces } from "@/features/explore/hooks/useGetPlaces";
import { hasConsecutiveDuplicates, useTourEditorStore, type TourDraft } from "../stores/useTourEditorStore";
import { useCreateTour } from "../hooks/useCreateTour";
import { useUpdateTour } from "../hooks/useUpdateTour";
import type { CreateTourRequest, Tour } from "../types";

const validate = (draft: TourDraft): string | null => {
  if (!draft.name.trim()) return "Numele turului este obligatoriu.";
  if (draft.stopIds.length < 2) return "Un tur are nevoie de cel puțin 2 opriri.";
  if (hasConsecutiveDuplicates(draft.stopIds))
    return "Același loc nu poate fi două opriri consecutive.";
  if (draft.durationMinutes.trim()) {
    const duration = Number(draft.durationMinutes);
    if (!Number.isInteger(duration) || duration <= 0)
      return "Durata trebuie să fie un număr întreg de minute.";
  }
  return null;
};

const buildPayload = (draft: TourDraft): CreateTourRequest => ({
  name: draft.name.trim(),
  description: draft.description.trim(),
  duration_minutes: draft.durationMinutes.trim() ? Number(draft.durationMinutes) : null,
  place_ids: draft.stopIds,
});

interface IProps {
  draft: TourDraft;
  onSaved(tour: Tour): void;
}

export function TourEditor({ draft, onSaved }: IProps) {
  const { setField, addStop, removeStop, moveStop, close } = useTourEditorStore();
  const { data: places } = useGetPlaces({});
  const createTour = useCreateTour();
  const updateTour = useUpdateTour();
  const isPending = createTour.isPending || updateTour.isPending;
  const [pickerOpen, setPickerOpen] = useState(false);

  const placesById = useMemo(
    () => new Map((places ?? []).map((place) => [place.id, place])),
    [places],
  );

  const handleAddStop = (placeId: string) => {
    if (!addStop(placeId)) toast.error("Locul este deja ultima oprire.");
    setPickerOpen(false);
  };

  const handleSubmit = () => {
    const error = validate(draft);
    if (error) {
      toast.error(error);
      return;
    }

    const body = buildPayload(draft);
    const onSuccess = (tour: Tour) => {
      toast.success(draft.tourId ? "Turul a fost actualizat" : "Turul a fost creat");
      close();
      onSaved(tour);
    };
    // Errors (e.g. 502 when the route can't be computed) are toasted by the query client.
    if (draft.tourId) {
      updateTour.mutate({ tourId: draft.tourId, body }, { onSuccess });
    } else {
      createTour.mutate(body, { onSuccess });
    }
  };

  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
        <h3 className="font-semibold">{draft.tourId ? "Editează turul" : "Tur nou"}</h3>

        <div className="space-y-1.5">
          <Label htmlFor="tour-name">Nume</Label>
          <Input
            id="tour-name"
            value={draft.name}
            onChange={(e) => setField("name", e.target.value)}
            placeholder="e.g. Centrul istoric"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="tour-description">Descriere</Label>
          <Textarea
            id="tour-description"
            value={draft.description}
            onChange={(e) => setField("description", e.target.value)}
            placeholder="Despre ce este acest tur..."
            rows={3}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="tour-duration">Durata totală (minute)</Label>
          <Input
            id="tour-duration"
            inputMode="numeric"
            value={draft.durationMinutes}
            onChange={(e) => setField("durationMinutes", e.target.value)}
            placeholder="e.g. 120"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label>Opriri</Label>
            <Popover open={pickerOpen} onOpenChange={setPickerOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="cursor-pointer">
                  <Plus className="h-4 w-4" />
                  Adaugă oprire
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-72 p-0" align="end">
                <Command>
                  <CommandInput placeholder="Caută un loc..." />
                  <CommandList>
                    <CommandEmpty>Niciun loc găsit.</CommandEmpty>
                    {places?.map((place) => (
                      <CommandItem
                        key={place.id}
                        value={`${place.name} ${place.address} ${place.id}`}
                        onSelect={() => handleAddStop(place.id)}
                      >
                        <div className="min-w-0">
                          <p className="truncate">{place.name}</p>
                          <p className="truncate text-xs text-muted-foreground">{place.address}</p>
                        </div>
                      </CommandItem>
                    ))}
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>

          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MousePointerClick className="h-3.5 w-3.5" />
            Apasă pe un loc de pe hartă pentru a-l adăuga ca următoarea oprire.
          </p>

          {draft.stopIds.length === 0 ? (
            <p className="rounded-lg border border-dashed px-3 py-6 text-center text-sm text-muted-foreground">
              Nicio oprire adăugată.
            </p>
          ) : (
            <ol className="space-y-1.5">
              {draft.stopIds.map((placeId, index) => {
                const place = placesById.get(placeId);
                const isRepeat = index > 0 && draft.stopIds[index - 1] === placeId;
                return (
                  <li
                    key={`${placeId}-${index}`}
                    className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${isRepeat ? "border-destructive" : ""}`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {place?.name ?? "Loc necunoscut"}
                      </p>
                      {place && (
                        <p className="truncate text-xs text-muted-foreground">{place.address}</p>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Mută mai sus"
                      disabled={index === 0}
                      onClick={() => moveStop(index, -1)}
                    >
                      <ArrowUp />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Mută mai jos"
                      disabled={index === draft.stopIds.length - 1}
                      onClick={() => moveStop(index, 1)}
                    >
                      <ArrowDown />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Elimină oprirea"
                      onClick={() => removeStop(index)}
                    >
                      <X />
                    </Button>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-2 border-t pt-3">
        <Button variant="outline" onClick={close} disabled={isPending}>
          Anulează
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={isPending}
          className="bg-brand hover:bg-brand-hover"
        >
          {isPending ? "Se calculează ruta..." : "Vezi traseul"}
        </Button>
      </div>
    </div>
  );
}
