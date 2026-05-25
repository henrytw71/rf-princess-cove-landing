import type { IconName } from "@/lib/i18n/types";

/** Flaticon Uicons — https://www.flaticon.com/uicons */
const ICON_CLASS: Record<IconName, string> = {
  water: "fi-rr-water-ladder",
  map: "fi-rr-marker",
  chart: "fi-rr-chart-line-up",
  bed: "fi-rr-bed",
  pool: "fi-rr-swimmer",
  gym: "fi-rr-dumbbell",
  walk: "fi-rr-person-walking",
  shield: "fi-rr-shield-check",
  shop: "fi-rr-shopping-bag",
  parking: "fi-rr-parking",
  tennis: "fi-rr-tennis",
  tree: "fi-rr-trees",
  bridge: "fi-rr-bridge",
  train: "fi-rr-train",
  building: "fi-rr-building",
  marina: "fi-rr-ship",
};

type FlaticonProps = {
  name: IconName;
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizeClass = {
  sm: "text-lg",
  md: "text-2xl",
  lg: "text-3xl",
};

export function Flaticon({ name, className = "", size = "md" }: FlaticonProps) {
  return (
    <i
      className={`fi ${ICON_CLASS[name]} ${sizeClass[size]} text-accent ${className}`}
      aria-hidden
    />
  );
}
