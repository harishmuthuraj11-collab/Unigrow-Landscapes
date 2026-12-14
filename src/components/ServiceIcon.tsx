import {
  Sprout,
  Compass,
  Waves,
  Droplets,
  Scissors,
  Layers,
} from "lucide-react";
import type { ServiceItem } from "../data/services";

export function ServiceIcon({
  name,
  className = "h-7 w-7",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "sprout":
      return <Sprout className={className} strokeWidth={1.5} />;
    case "compass":
      return <Compass className={className} strokeWidth={1.5} />;
    case "waves":
      return <Waves className={className} strokeWidth={1.5} />;
    case "droplets":
      return <Droplets className={className} strokeWidth={1.5} />;
    case "scissors":
      return <Scissors className={className} strokeWidth={1.5} />;
    case "layers":
      return <Layers className={className} strokeWidth={1.5} />;
  }
}
