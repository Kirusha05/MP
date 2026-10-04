import { useState } from "react";
import { Building2, Calendar, MapPin } from "lucide-react";
import type { Place } from "../../types";
import { PlaceStatus } from "../../types";
import ImageCarousel from "./ImageCarousel";
import { ProjectFundingSummary } from "@/features/projects/components/ProjectFundingSummary";

interface IProps {
  place: Place;
}

// Maps a place's preservation status to a color treatment.
// Falls back to a neutral style for anything unrecognized.
const STATUS_STYLES: Record<PlaceStatus, string> = {
  [PlaceStatus.RESTORED]:
    "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  [PlaceStatus.AT_RISK]: "bg-red-500/10 text-red-700 dark:text-red-400",
  [PlaceStatus.PLANNED]: "bg-sky-500/10 text-sky-700 dark:text-sky-400",
};

const getStatusStyle = (status: string) =>
  STATUS_STYLES[status as PlaceStatus] ?? "bg-muted text-muted-foreground";

const STATUS_ROMANIAN: Record<PlaceStatus, string> = {
    "at risk": "în pericol",
    "planned": "renovare planificată",
    "restored": "restaurat"
}

const HISTORY_PREVIEW_LENGTH = 320;

const PlaceDetails = ({ place }: IProps) => {
  const [historyExpanded, setHistoryExpanded] = useState(false);

  const hasLongHistory =
    place.fullHistory && place.fullHistory.length > HISTORY_PREVIEW_LENGTH;
  const historyText =
    hasLongHistory && !historyExpanded
      ? `${place.fullHistory.slice(0, HISTORY_PREVIEW_LENGTH).trimEnd()}…`
      : place.fullHistory;

  return (
    <div className="overflow-y-auto pb-4">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-3xl font-bold leading-tight">{place.name}</h2>
      </div>

      <div className="mt-1 mb-3 flex items-center gap-1 text-xs text-brand">
        <MapPin size={16} />
        <p className="font-semibold">{place.address}</p>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 border-r pr-2 capitalize">
          <Building2 size={15} />
          {place.category}
        </span>
        <span className="inline-flex items-center gap-1.5 border-r pr-2">
          {place.architecturalStyle}
        </span>
        <span className="inline-flex items-center gap-1.5 border-r pr-2">
          <Calendar size={15} />
          {place.yearBuilt}
        </span>
        <span
          className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
            place.status,
          )}`}
        >
          {STATUS_ROMANIAN[place.status]}
        </span>
      </div>

      <ImageCarousel
        photoUrls={place.photo_urls}
        alt={`${place.name}, ${place.architecturalStyle} building`}
      />

      {place.project && <ProjectFundingSummary project={place.project} />}

      <p className="mt-6 text-base leading-relaxed text-muted-foreground">
        {place.shortDescription}
      </p>

      {place.fullHistory && (
        <div className="mt-5 border-t border-border pt-5">
          <h3 className="mb-2 text-sm font-semibold text-foreground">
            Istorie
          </h3>
          <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
            {historyText}
          </p>
          {hasLongHistory && (
            <button
              type="button"
              onClick={() => setHistoryExpanded((expanded) => !expanded)}
              className="mt-2 text-sm font-semibold text-brand hover:underline"
            >
              {historyExpanded ? "Arată mai puțin" : "Citește mai mult"}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default PlaceDetails;
