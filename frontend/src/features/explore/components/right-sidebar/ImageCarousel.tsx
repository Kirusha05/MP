import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface IProps {
  photoUrls: string[];
  alt: string;
}

const ImageCarousel = ({ photoUrls, alt }: IProps) => {
  const [index, setIndex] = useState(0);

  if (photoUrls.length === 0) {
    return (
      <div className="w-full aspect-video rounded-xl bg-slate-100 flex items-center justify-center text-sm text-muted-foreground">
        No photo available
      </div>
    );
  }

  const goPrev = () =>
    setIndex((i) => (i === 0 ? photoUrls.length - 1 : i - 1));

  const goNext = () =>
    setIndex((i) => (i === photoUrls.length - 1 ? 0 : i + 1));

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-100">
      <img
        src={photoUrls[index]}
        alt={`${alt} (${index + 1} of ${photoUrls.length})`}
        className="w-full h-full object-cover"
        loading="lazy"
      />

      {photoUrls.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photo"
            className="absolute left-3 top-6 -translate-y-1/2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/70 text-slate-800 shadow-md hover:bg-white transition-colors"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next photo"
            className="absolute right-3 top-6 -translate-y-1/2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/70 text-slate-800 shadow-md hover:bg-white transition-colors"
          >
            <ChevronRight size={20} />
          </button>

          <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
            {index + 1} / {photoUrls.length}
          </span>
        </>
      )}
    </div>
  );
};

export default ImageCarousel;