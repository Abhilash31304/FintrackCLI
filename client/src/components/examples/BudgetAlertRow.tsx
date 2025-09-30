import BudgetAlertRow from '../BudgetAlertRow';

export default function BudgetAlertRowExample() {
  return (
    <div className="p-4 bg-card rounded-lg">
      <BudgetAlertRow
        id="1"
        category="Dining"
        threshold={300}
        currentSpending={220}
        severity="warning"
        isActive={true}
        onToggle={(id, value) => console.log('Toggle alert:', id, value)}
        onEdit={(id) => console.log('Edit alert:', id)}
        onDelete={(id) => console.log('Delete alert:', id)}
      />
    </div>
  );
}
