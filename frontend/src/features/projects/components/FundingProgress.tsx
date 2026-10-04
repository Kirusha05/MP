import { clampPct } from "../utils";

interface IProps {
  pct: number;
  className?: string;
}

// Over 100% (overfunded) is clamped visually; the number next to it shows the real value.
export const FundingProgress = ({ pct, className = "" }: IProps) => (
  <div
    role="progressbar"
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={Math.round(clampPct(pct))}
    className={`h-2.5 w-full overflow-hidden rounded-full bg-brand/10 ${className}`}
  >
    <div
      className="h-full rounded-full bg-brand transition-all"
      style={{ width: `${clampPct(pct)}%` }}
    />
  </div>
);
