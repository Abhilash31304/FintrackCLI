import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, AlertCircle } from "lucide-react";

interface BudgetAlertRowProps {
  id: string;
  category: string;
  threshold: number;
  currentSpending: number;
  severity: 'safe' | 'warning' | 'critical';
  isActive: boolean;
  onToggle: (id: string, value: boolean) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const severityConfig = {
  safe: { label: 'Safe', color: 'text-primary', bg: 'bg-primary/10' },
  warning: { label: 'Warning', color: 'text-chart-3', bg: 'bg-chart-3/10' },
  critical: { label: 'Critical', color: 'text-destructive', bg: 'bg-destructive/10' },
};

export default function BudgetAlertRow({
  id,
  category,
  threshold,
  currentSpending,
  severity,
  isActive,
  onToggle,
  onEdit,
  onDelete,
}: BudgetAlertRowProps) {
  const percentage = Math.min((currentSpending / threshold) * 100, 100);
  const config = severityConfig[severity];

  return (
    <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-6 items-center py-4 border-b last:border-0" data-testid={`row-budget-alert-${id}`}>
      <div>
        <p className="font-medium" data-testid={`text-category-${id}`}>{category}</p>
      </div>
      
      <div className="w-32 text-right">
        <p className="text-sm font-mono" data-testid={`text-threshold-${id}`}>${threshold}</p>
      </div>

      <div className="w-48">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-sm">
            <span className="font-mono" data-testid={`text-spending-${id}`}>${currentSpending}</span>
            <span className="text-muted-foreground">{Math.round(percentage)}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full ${
                severity === 'critical' ? 'bg-destructive' :
                severity === 'warning' ? 'bg-chart-3' :
                'bg-primary'
              }`}
              style={{ width: `${percentage}%` }}
              data-testid={`progress-spending-${id}`}
            />
          </div>
        </div>
      </div>

      <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${config.bg} ${config.color}`}>
        {severity === 'critical' && <AlertCircle className="w-3 h-3" />}
        {severity === 'warning' && <AlertCircle className="w-3 h-3" />}
        <span data-testid={`text-severity-${id}`}>{config.label}</span>
      </div>

      <div className="flex items-center gap-2">
        <Switch
          checked={isActive}
          onCheckedChange={(checked) => onToggle(id, checked)}
          data-testid={`switch-active-${id}`}
        />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onEdit(id)}
          data-testid={`button-edit-${id}`}
        >
          <Edit className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(id)}
          data-testid={`button-delete-${id}`}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
