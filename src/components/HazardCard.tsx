import { IllustratedAlertTriangle, IllustratedInfo, IllustratedCheckCircle } from "@/components/IllustratedIcons";
import type { Hazard } from "@/pages/Report";

const severityConfig = {
  high: {
    icon: IllustratedAlertTriangle,
    bg: "bg-danger/10",
    border: "border-danger/20",
    text: "text-danger",
    label: "High Risk",
  },
  medium: {
    icon: IllustratedInfo,
    bg: "bg-warning/10",
    border: "border-warning/20",
    text: "text-warning",
    label: "Medium Risk",
  },
  low: {
    icon: IllustratedCheckCircle,
    bg: "bg-success/10",
    border: "border-success/20",
    text: "text-success",
    label: "Low Risk",
  },
};

interface HazardCardProps {
  hazard: Hazard;
  rank?: number;
}

const HazardCard = ({ hazard, rank }: HazardCardProps) => {
  const config = severityConfig[hazard.severity];
  const Icon = config.icon;

  return (
    <div className={`rounded-xl border-2 ${config.border} ${config.bg} p-5`}>
      <div className="mb-2 flex items-start justify-between">
        <div className="flex items-center gap-2">
          {rank && (
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
              {rank}
            </span>
          )}
          <h3 className="font-display text-senior-lg font-bold text-foreground">{hazard.title}</h3>
        </div>
      <div className={`flex items-center gap-1 ${config.text}`}>
          <Icon size={20} />
          <span className="text-senior-sm font-semibold">{config.label}</span>
        </div>
      </div>
      <p className="mb-1 text-senior-sm text-muted-foreground">📍 {hazard.room}</p>
      <p className="mb-3 text-senior-base text-foreground">{hazard.description}</p>
      <div className="rounded-lg bg-background/60 p-3">
        <p className="text-senior-base font-medium text-primary">
          ✅ {hazard.recommendation}
        </p>
      </div>
    </div>
  );
};

export default HazardCard;
