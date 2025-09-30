import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface DebtCardProps {
  id: string;
  name: string;
  remaining: number;
  total: number;
  interestRate: number;
  minPayment: number;
  lastPayment?: string;
  onMakePayment: (id: string) => void;
}

export default function DebtCard({
  id,
  name,
  remaining,
  total,
  interestRate,
  minPayment,
  lastPayment,
  onMakePayment,
}: DebtCardProps) {
  const percentPaid = ((total - remaining) / total) * 100;

  return (
    <Card className="p-6" data-testid={`card-debt-${id}`}>
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold" data-testid={`text-debt-name-${id}`}>{name}</h3>
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
            percentPaid >= 70 ? 'bg-primary/10 text-primary' :
            percentPaid >= 40 ? 'bg-chart-3/10 text-chart-3' :
            'bg-destructive/10 text-destructive'
          }`}>
            {Math.round(percentPaid)}% Paid Off
          </div>
        </div>

        <Progress value={percentPaid} className="h-2" data-testid={`progress-debt-${id}`} />

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Remaining</p>
            <p className="font-semibold font-mono" data-testid={`text-debt-remaining-${id}`}>${remaining.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Total Amount</p>
            <p className="font-semibold font-mono" data-testid={`text-debt-total-${id}`}>${total.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Interest Rate</p>
            <p className="font-semibold font-mono" data-testid={`text-debt-interest-${id}`}>{interestRate}%</p>
          </div>
          <div>
            <p className="text-muted-foreground">Min. Payment</p>
            <p className="font-semibold font-mono" data-testid={`text-debt-payment-${id}`}>${minPayment}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t">
          <p className="text-xs text-muted-foreground">
            {lastPayment && `Last payment: ${lastPayment}`}
          </p>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onMakePayment(id)}
            data-testid={`button-make-payment-${id}`}
          >
            Make Payment
          </Button>
        </div>
      </div>
    </Card>
  );
}
