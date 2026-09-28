import { useState } from "react";
import { toast } from "sonner";
import { SlidersHorizontal } from "lucide-react";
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
} from "@/components/ui";
import {
  EMPTY_FILTERS,
  countActiveFilters,
  usePlaceFiltersStore,
  type AppliedFilters,
} from "../../stores/usePlaceFiltersStore";

const isWholeNumber = (value: string) => /^\d+$/.test(value.trim());

const validate = (filters: AppliedFilters): string | null => {
  const from = filters.yearFrom.trim();
  const to = filters.yearTo.trim();

  if (from && !isWholeNumber(from)) return "Year from must be a whole number.";
  if (to && !isWholeNumber(to)) return "Year to must be a whole number.";
  if (from && to && Number(from) > Number(to)) {
    return "Year from can't be greater than year to.";
  }
  return null;
};

export function FiltersDialog() {
  const applied = usePlaceFiltersStore((state) => state.filters);
  const setFilters = usePlaceFiltersStore((state) => state.setFilters);

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<AppliedFilters>(applied);

  const activeCount = countActiveFilters(applied);

  const updateField = (field: keyof AppliedFilters, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const handleOpenChange = (nextOpen: boolean) => {
    // Always start from what's currently applied; unapplied edits are discarded.
    if (nextOpen) setDraft(applied);
    setOpen(nextOpen);
  };

  const handleApply = () => {
    const error = validate(draft);
    if (error) {
      toast.error(error);
      return;
    }

    setFilters(draft);
    setOpen(false);
  };

  const handleReset = () => {
    setDraft(EMPTY_FILTERS);
    setFilters(EMPTY_FILTERS);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" className="cursor-pointer">
          <SlidersHorizontal className="h-4 w-4" />
          Filtre
          {activeCount > 0 && (
            <span className="ml-1 rounded-full bg-brand px-1.5 text-xs text-white">
              {activeCount}
            </span>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Filtre</DialogTitle>
          <DialogDescription>
            Filtrează locurile afișate în listă și pe hartă.
          </DialogDescription>
        </DialogHeader>

        <form
          className="grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            handleApply();
          }}
        >
          <div className="space-y-1.5">
            <Label htmlFor="filter-name">Nume</Label>
            <Input
              id="filter-name"
              value={draft.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="e.g. Muzeul"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="filter-address">Stradă</Label>
            <Input
              id="filter-address"
              value={draft.address}
              onChange={(e) => updateField("address", e.target.value)}
              placeholder="e.g. 31 August"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="filter-year-from">Anul construcției de la</Label>
              <Input
                id="filter-year-from"
                inputMode="numeric"
                value={draft.yearFrom}
                onChange={(e) => updateField("yearFrom", e.target.value)}
                placeholder="1800"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="filter-year-to">până la</Label>
              <Input
                id="filter-year-to"
                inputMode="numeric"
                value={draft.yearTo}
                onChange={(e) => updateField("yearTo", e.target.value)}
                placeholder="1950"
              />
            </div>
          </div>
          {/* Lets Enter submit the form without a visible extra button */}
          <button type="submit" className="hidden" />
        </form>

        <DialogFooter>
          <Button variant="outline" onClick={handleReset}>
            Resetează
          </Button>
          <Button onClick={handleApply} className="bg-brand hover:bg-brand-hover">
            Aplică
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
