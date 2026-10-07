import { formatEurApprox, formatMdl } from "@/lib/money";

interface IProps {
  bani: number;
  /** MDL per EUR; when given, an approximate EUR amount is shown underneath. */
  eurRate?: number;
  className?: string;
}

export const Money = ({ bani, eurRate, className = "" }: IProps) => (
  <span className={className}>
    {formatMdl(bani)}
    {eurRate && (
      <span className="block text-xs font-normal text-muted-foreground">
        {formatEurApprox(bani, eurRate)}
      </span>
    )}
  </span>
);
