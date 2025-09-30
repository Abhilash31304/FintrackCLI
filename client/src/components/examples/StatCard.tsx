import StatCard from '../StatCard';
import { DollarSign } from 'lucide-react';

export default function StatCardExample() {
  return (
    <div className="p-4">
      <StatCard
        title="Monthly Expenses"
        value="$2,450.75"
        subtitle="82% of monthly budget used"
        icon={DollarSign}
        iconColor="bg-primary/10 text-primary"
        progressValue={82}
        progressColor="bg-primary"
      />
    </div>
  );
}
