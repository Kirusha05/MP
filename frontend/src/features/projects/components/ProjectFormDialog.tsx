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
import { baniToMdl, mdlToBani } from "@/lib/money";
import { useCreateProject } from "../hooks/useCreateProject";
import { useUpdateProject } from "../hooks/useUpdateProject";
import type { Project, ProjectStatus, ProjectUpsertBody } from "../types";
import { PROJECT_STATUS_LABEL } from "../utils";

type FormState = {
  title: string;
  shortDescription: string;
  description: string;
  status: ProjectStatus;
  targetMdl: string;
  eurRate: string;
  rateDate: string;
  fundraisingStart: string;
  fundraisingDeadline: string;
  worksStart: string;
  worksEnd: string;
  durationMonths: string;
  extraJson: string;
};

const today = () => new Date().toISOString().slice(0, 10);
// Whole months between two YYYY-MM-DD dates (same rule as the backend), or null
const monthsBetween = (start: string, end: string) => {
  if (!start || !end || end <= start) return null;
  const days = (Date.parse(end) - Date.parse(start)) / 86_400_000;
  return Math.max(1, Math.round(days / 30.4375));
};

const isoToDate = (iso: string | null) => (iso ? iso.slice(0, 10) : "");

const emptyForm = (): FormState => ({
  title: "",
  shortDescription: "",
  description: "",
  status: "fundraising",
  targetMdl: "",
  eurRate: "",
  rateDate: today(),
  fundraisingStart: today(),
  fundraisingDeadline: "",
  worksStart: "",
  worksEnd: "",
  durationMonths: "",
  extraJson: "",
});

const projectToForm = (project: Project): FormState => ({
  title: project.title,
  shortDescription: project.short_description,
  description: project.description,
  status: project.status,
  targetMdl: String(baniToMdl(project.target_amount)),
  eurRate: String(project.eur_rate),
  rateDate: project.rate_date,
  fundraisingStart: isoToDate(project.fundraising_starts_at),
  fundraisingDeadline: isoToDate(project.fundraising_deadline),
  worksStart: isoToDate(project.works_planned_start),
  worksEnd: isoToDate(project.works_planned_end),
  durationMonths: project.estimated_duration_months?.toString() ?? "",
  extraJson: "",
});

/** The JSON box holds the list fields (budget_categories, funding_sources, ...). */
const parseExtraJson = (value: string): ProjectUpsertBody | string => {
  if (!value.trim()) return {};
  try {
    const parsed = JSON.parse(value);
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      return "JSON-ul trebuie să fie un obiect.";
    }
    return parsed;
  } catch {
    return "JSON invalid.";
  }
};

const validate = (form: FormState): string | null => {
  if (!form.title.trim()) return "Titlul este obligatoriu.";
  const target = Number(form.targetMdl.replace(",", "."));
  if (!(target > 0)) return "Ținta trebuie să fie un număr pozitiv.";
  if (!(Number(form.eurRate.replace(",", ".")) > 0)) return "Cursul EUR trebuie să fie pozitiv.";
  if (!form.rateDate) return "Data cursului este obligatorie.";
  if (!form.fundraisingStart || !form.fundraisingDeadline) {
    return "Datele colectării sunt obligatorii.";
  }
  if (form.fundraisingDeadline <= form.fundraisingStart) {
    return "Termenul limită trebuie să fie după data de start.";
  }
  if (form.worksStart && form.worksEnd && form.worksEnd <= form.worksStart) {
    return "Sfârșitul lucrărilor trebuie să fie după start.";
  }
  const derived = monthsBetween(form.worksStart, form.worksEnd);
  if (derived === null && form.durationMonths && !Number.isInteger(Number(form.durationMonths))) {
    return "Durata trebuie să fie un număr întreg de luni.";
  }
  return null;
};

const buildBody = (form: FormState, extra: ProjectUpsertBody): ProjectUpsertBody => ({
  ...extra,
  title: form.title.trim(),
  short_description: form.shortDescription.trim(),
  description: form.description.trim(),
  status: form.status,
  target_amount: mdlToBani(Number(form.targetMdl.replace(",", "."))),
  eur_rate: Number(form.eurRate.replace(",", ".")),
  rate_date: form.rateDate,
  fundraising_starts_at: `${form.fundraisingStart}T00:00:00Z`,
  fundraising_deadline: `${form.fundraisingDeadline}T23:59:59Z`,
  works_planned_start: form.worksStart ? `${form.worksStart}T00:00:00Z` : null,
  works_planned_end: form.worksEnd ? `${form.worksEnd}T00:00:00Z` : null,
  estimated_duration_months:
    monthsBetween(form.worksStart, form.worksEnd) ??
    (form.durationMonths ? Number(form.durationMonths) : null),
});

interface IProps {
  /** Create a project for this place... */
  placeId?: string;
  /** ...or edit this one. */
  project?: Project;
  open: boolean;
  onOpenChange(open: boolean): void;
}

export function ProjectFormDialog({ placeId, project, open, onOpenChange }: IProps) {
  const isEdit = !!project;
  const [form, setForm] = useState<FormState>(() =>
    project ? projectToForm(project) : emptyForm(),
  );
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const derivedMonths = monthsBetween(form.worksStart, form.worksEnd);
  const isPending = createProject.isPending || updateProject.isPending;

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setForm(project ? projectToForm(project) : emptyForm());
    onOpenChange(nextOpen);
  };

  const handleSave = () => {
    const error = validate(form);
    if (error) {
      toast.error(error);
      return;
    }
    const extra = parseExtraJson(form.extraJson);
    if (typeof extra === "string") {
      toast.error(extra);
      return;
    }
    const body = buildBody(form, extra);

    const callbacks = {
      onError: (e: Error) => toast.error(e.message),
    };

    if (project) {
      updateProject.mutate(
        { projectId: project.id, body },
        {
          ...callbacks,
          onSuccess: () => {
            toast.success("Proiectul a fost actualizat");
            onOpenChange(false);
          },
        },
      );
    } else if (placeId) {
      createProject.mutate(
        { ...body, place_id: placeId },
        {
          ...callbacks,
          onSuccess: () => {
            toast.success("Proiectul a fost creat");
            onOpenChange(false);
          },
        },
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Editează proiectul" : "Creează proiect de restaurare"}
          </DialogTitle>
          <DialogDescription>
            Sumele sunt în MDL. Suma strânsă se actualizează doar prin donații.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="project-title">Titlu</Label>
            <Input
              id="project-title"
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="project-short">Descriere scurtă</Label>
            <Textarea
              id="project-short"
              rows={2}
              value={form.shortDescription}
              onChange={(e) => updateField("shortDescription", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="project-description">Descriere</Label>
            <Textarea
              id="project-description"
              rows={4}
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="project-target">Ținta (MDL)</Label>
              <Input
                id="project-target"
                inputMode="decimal"
                value={form.targetMdl}
                onChange={(e) => updateField("targetMdl", e.target.value)}
              />
            </div>
            {isEdit && (
              <div className="space-y-1.5">
                <Label htmlFor="project-status">Status</Label>
                <select
                  id="project-status"
                  className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm"
                  value={form.status}
                  onChange={(e) => updateField("status", e.target.value as ProjectStatus)}
                >
                  {Object.entries(PROJECT_STATUS_LABEL).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="project-rate">Curs (MDL pentru 1 EUR)</Label>
              <Input
                id="project-rate"
                inputMode="decimal"
                placeholder="ex. 20,1669"
                value={form.eurRate}
                onChange={(e) => updateField("eurRate", e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="project-rate-date">Data cursului</Label>
              <Input
                id="project-rate-date"
                type="date"
                value={form.rateDate}
                onChange={(e) => updateField("rateDate", e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="project-fund-start">Colectare: start</Label>
              <Input
                id="project-fund-start"
                type="date"
                value={form.fundraisingStart}
                onChange={(e) => updateField("fundraisingStart", e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="project-fund-end">Colectare: termen limită</Label>
              <Input
                id="project-fund-end"
                type="date"
                value={form.fundraisingDeadline}
                onChange={(e) => updateField("fundraisingDeadline", e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="project-works-start">Lucrări: start</Label>
              <Input
                id="project-works-start"
                type="date"
                value={form.worksStart}
                onChange={(e) => updateField("worksStart", e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="project-works-end">Lucrări: final</Label>
              <Input
                id="project-works-end"
                type="date"
                value={form.worksEnd}
                onChange={(e) => updateField("worksEnd", e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="project-duration">Durată (luni)</Label>
              <Input
                id="project-duration"
                inputMode="numeric"
                disabled={derivedMonths !== null}
                title={derivedMonths !== null ? "Calculată din datele lucrărilor" : undefined}
                value={derivedMonths !== null ? String(derivedMonths) : form.durationMonths}
                onChange={(e) => updateField("durationMonths", e.target.value)}
              />
            </div>
          </div>

          <details className="rounded-lg border px-3 py-2 text-sm">
            <summary className="cursor-pointer font-medium">
              Avansat: buget, surse de finanțare, faze, riscuri (JSON)
            </summary>
            <p className="mt-2 text-xs text-muted-foreground">
              Un obiect JSON cu câmpuri precum <code>facts</code>,{" "}
              <code>scenarios</code>, <code>budget_categories</code>,{" "}
              <code>budget_adjustments</code>, <code>funding_sources</code>,{" "}
              <code>donation_tiers</code>, <code>phases</code>, <code>risks</code>,{" "}
              <code>sources</code>. {isEdit ? "Câmpurile trimise înlocuiesc complet listele existente; gol = neschimbat." : "Gol = proiect fără aceste secțiuni."}
            </p>
            <Textarea
              className="mt-2 font-mono text-xs"
              rows={6}
              value={form.extraJson}
              onChange={(e) => updateField("extraJson", e.target.value)}
              placeholder='{"budget_categories": [...]}'
            />
          </details>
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
            {isPending ? "Se salvează..." : isEdit ? "Salvează" : "Creează"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
