import React from "react";
import {
  Briefcase,
  Building2,
  ClipboardCheck,
  Compass,
  DraftingCompass,
  Globe2,
  Hammer,
  HardHat,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
  Video,
  Wrench,
  Zap,
} from "lucide-react";

const ICON_MAP = {
  globe: Globe2,
  layers: Layers,
  "hard-hat": HardHat,
  compass: Compass,
  briefcase: Briefcase,
  "map-pin": MapPin,
  building: Building2,
  shield: ShieldCheck,
  zap: Zap,
  wrench: Wrench,
  hammer: Hammer,
  truck: Truck,
  users: Users,
  drafting: DraftingCompass,
  video: Video,
  clipboard: ClipboardCheck,
  cleaning: Sparkles,
} as const;

export type IconName = keyof typeof ICON_MAP;

interface IconTileProps {
  name: IconName;
  size?: "sm" | "md";
  surface?: "tint" | "white";
  className?: string;
}

export function IconTile({
  name,
  size = "sm",
  surface = "tint",
  className = "",
}: IconTileProps) {
  const Icon = ICON_MAP[name];
  const dims = size === "md" ? "w-12 h-12" : "w-10 h-10";
  const iconDims = size === "md" ? "w-6 h-6" : "w-5 h-5";
  const tone =
    surface === "white"
      ? "bg-white border-[#DCEADF]"
      : "bg-[#EFF4F0] border-[#DCEADF]";

  return (
    <div
      aria-hidden="true"
      className={`${dims} rounded-[6px] border text-[#185D33] flex items-center justify-center shrink-0 ${tone} ${className}`}
    >
      <Icon className={iconDims} />
    </div>
  );
}
