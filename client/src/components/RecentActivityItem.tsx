import { ShoppingCart, CreditCard, Home, Utensils, LucideIcon } from "lucide-react";

interface RecentActivityItemProps {
  title: string;
  date: string;
  amount: number;
  category: string;
}

const categoryIcons: Record<string, { icon: LucideIcon; color: string }> = {
  shopping: { icon: ShoppingCart, color: "bg-primary/10 text-primary" },
  salary: { icon: CreditCard, color: "bg-chart-2/10 text-chart-2" },
  dining: { icon: Utensils, color: "bg-chart-3/10 text-chart-3" },
  utilities: { icon: Home, color: "bg-chart-4/10 text-chart-4" },
};

export default function RecentActivityItem({ title, date, amount, category }: RecentActivityItemProps) {
  const categoryInfo = categoryIcons[category.toLowerCase()] || categoryIcons.shopping;
  const Icon = categoryInfo.icon;
  const isPositive = amount >= 0;

  return (
    <div className="flex items-center gap-3 py-3" data-testid={`activity-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className={`p-2 rounded-lg ${categoryInfo.color}`}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" data-testid={`text-activity-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </p>
        <p className="text-xs text-muted-foreground" data-testid={`text-activity-date-${date}`}>
          {date}
        </p>
      </div>
      <p
        className={`text-sm font-semibold font-mono ${isPositive ? 'text-primary' : 'text-destructive'}`}
        data-testid={`text-activity-amount-${amount}`}
      >
        {isPositive ? '+' : '-'}${Math.abs(amount).toFixed(2)}
      </p>
    </div>
  );
}
