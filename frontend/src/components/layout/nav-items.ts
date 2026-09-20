import { CalendarIcon, TicketIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  // the item shoould only be shown to authenticated users
  authRequired: boolean;
  // the item shoould only be shown to admin users
  adminRequired?: boolean;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { to: "/", label: "Acasă", icon: CalendarIcon, authRequired: false },
  { to: "/projects", label: "Proiecte", icon: TicketIcon, authRequired: false },
  // { to: "/sales", label: "Sales", icon: CircleDollarSignIcon, authRequired: true, adminRequired: true }
] as const;
