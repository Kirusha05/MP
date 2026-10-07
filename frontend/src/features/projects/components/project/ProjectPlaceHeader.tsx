import { Building2, Calendar, MapPin } from "lucide-react";
import type { Place } from "@/features/explore/types";
import ImageCarousel from "@/features/explore/components/right-sidebar/ImageCarousel";

interface IProps {
  place: Place;
}

export const ProjectPlaceHeader = ({ place }: IProps) => (
  <section>
    <h1 className="text-4xl font-bold leading-tight">{place.name}</h1>
    <div className="mt-2 flex items-center gap-1 text-sm font-semibold text-brand">
      <MapPin size={16} />
      {place.address}
    </div>
    <div className="mt-3 mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
      <span className="inline-flex items-center gap-1.5 capitalize">
        <Building2 size={15} />
        {place.category}
      </span>
      <span>{place.architecturalStyle}</span>
      <span className="inline-flex items-center gap-1.5">
        <Calendar size={15} />
        {place.yearBuilt}
      </span>
    </div>

    <ImageCarousel
      photoUrls={place.photo_urls}
      alt={`${place.name}, ${place.architecturalStyle} building`}
    />

    <p className="mt-5 text-base leading-relaxed text-muted-foreground">
      {place.shortDescription}
    </p>
    {place.fullHistory && (
      <details className="mt-3 text-sm text-muted-foreground">
        <summary className="cursor-pointer font-semibold text-brand">
          Istoria clădirii
        </summary>
        <p className="mt-2 whitespace-pre-line leading-relaxed">
          {place.fullHistory}
        </p>
      </details>
    )}
  </section>
);
