import type { PlaceCategory } from "./types";
import {
    Landmark,
    Building2,
    Wrench,
    GraduationCap,
    type LucideIcon,
} from "lucide-react";

const categoryIcons: Record<PlaceCategory, LucideIcon> = {
  muzeu: Landmark,
  bank: Building2,
  repair: Wrench,
  school: GraduationCap,
  conac: Building2
};

export const getCategoryIcon = (category: string) => {
    return categoryIcons[category as PlaceCategory] ?? Building2
}