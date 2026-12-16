import React from "react";
import {
  Code2,
  Globe,
  Layers,
  Smartphone,
  BrainCircuit,
  CloudCog,
  Palette,
  Compass,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

export function ServiceIcon({
  icon,
  className = "h-6 w-6",
}: {
  icon: ServiceIconKey;
  className?: string;
}) {
  switch (icon) {
    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "brain":
      return <BrainCircuit className={className} aria-hidden="true" />;
    case "cloud":
      return <CloudCog className={className} aria-hidden="true" />;
    case "palette":
      return <Palette className={className} aria-hidden="true" />;
    case "compass":
      return <Compass className={className} aria-hidden="true" />;
  }
}
