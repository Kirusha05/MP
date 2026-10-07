// Money is stored as integer MDL bani (1 MDL = 100 bani). EUR is only an approximation
// derived from the exchange rate recorded on the project.

const mdlFormat = new Intl.NumberFormat("ro-RO", {
  style: "currency",
  currency: "MDL",
  maximumFractionDigits: 0,
});

const eurFormat = new Intl.NumberFormat("ro-RO", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const compactFormat = new Intl.NumberFormat("ro-RO", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export const baniToMdl = (bani: number) => bani / 100;
export const mdlToBani = (mdl: number) => Math.round(mdl * 100);

export const formatMdl = (bani: number) => mdlFormat.format(baniToMdl(bani));

export const formatCompactMdl = (bani: number) =>
  `${compactFormat.format(baniToMdl(bani))} MDL`;

/** "≈ 2.964.657 €" from MDL bani and the recorded MDL-per-EUR rate. */
export const formatEurApprox = (bani: number, mdlPerEur: number) =>
  `≈ ${eurFormat.format(baniToMdl(bani) / mdlPerEur)}`;

export const formatPercent = (value: number) =>
  `${new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 1 }).format(value)}%`;
