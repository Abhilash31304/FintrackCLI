import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  iconColor: string;
  progressValue?: number;
  progressColor?: string;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColor,
  progressValue,
  progressColor
}: StatCardProps) {
  return (
    <Card className="p-6" data-testid={`card-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-1">
          <p className="text-sm text-muted-foreground" data-testid={`text-${title.toLowerCase().replace(/\s+/g, '-')}-label`}>
            {title}
          </p>
          <p className="text-2xl font-semibold font-mono" data-testid={`text-${title.toLowerCase().replace(/\s+/g, '-')}-value`}>
            {value}
          </p>
          {subtitle && (
            <p className="text-sm text-muted-foreground" data-testid={`text-${title.toLowerCase().replace(/\s+/g, '-')}-subtitle`}>
              {subtitle}
            </p>
          )}
          {progressValue !== undefined && (
            <div className="pt-2">
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full ${progressColor}`}
                  style={{ width: `${progressValue}%` }}
                  data-testid={`progress-${title.toLowerCase().replace(/\s+/g, '-')}`}
                />
              </div>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg ${iconColor}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </Card>
  );
}
