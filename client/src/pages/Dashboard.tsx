import { useState, useMemo } from "react";
import { DollarSign, CreditCard, Bell, TrendingUp } from "lucide-react";
import StatCard from "@/components/StatCard";
import RecentActivityItem from "@/components/RecentActivityItem";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useFinance } from "@/contexts/FinanceContext";

export default function Dashboard() {
  const [timeFrame, setTimeFrame] = useState<'week' | 'month' | 'year'>('month');
  const { expenses, debts, budgetAlerts } = useFinance();

  const stats = useMemo(() => {
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const totalDebt = debts.reduce((sum, debt) => sum + debt.remaining, 0);
    const activeAlerts = budgetAlerts.filter(a => a.isActive).length;
    
    // Calculate category spending for budget alerts
    const categorySpending: Record<string, number> = {};
    expenses.forEach(exp => {
      categorySpending[exp.category] = (categorySpending[exp.category] || 0) + exp.amount;
    });
    
    const overBudgetCount = budgetAlerts.filter(alert => {
      const spending = categorySpending[alert.category] || 0;
      return spending > alert.threshold;
    }).length;

    // Calculate next payment due
    const sortedDebts = [...debts]
      .filter(d => d.dueDate && !isNaN(new Date(d.dueDate).getTime()))
      .sort((a, b) => 
        new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      );
    const nextPaymentDue = sortedDebts.length > 0 
      ? Math.ceil((new Date(sortedDebts[0].dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
      : null;

    // Mock savings goal
    const savingsGoal = 10000;
    const currentSavings = 5250;
    const savingsProgress = (currentSavings / savingsGoal) * 100;

    const budgetLimit = 3000;
    const budgetProgress = (totalExpenses / budgetLimit) * 100;

    return [
      {
        title: "Monthly Expenses",
        value: `$${totalExpenses.toFixed(2)}`,
        subtitle: `${Math.round(budgetProgress)}% of monthly budget used`,
        icon: DollarSign,
        iconColor: "bg-primary/10 text-primary",
        progressValue: budgetProgress,
        progressColor: "bg-primary",
      },
      {
        title: "Total Debt",
        value: `$${totalDebt.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        subtitle: nextPaymentDue !== null ? `Next payment due in ${nextPaymentDue} days` : "No payments due",
        icon: CreditCard,
        iconColor: "bg-chart-2/10 text-chart-2",
      },
      {
        title: "Budget Alerts",
        value: `${activeAlerts} Active`,
        subtitle: `${overBudgetCount} categories over budget`,
        icon: Bell,
        iconColor: "bg-chart-3/10 text-chart-3",
      },
      {
        title: "Savings Goal",
        value: `$${currentSavings.toLocaleString()}`,
        subtitle: `${Math.round(savingsProgress)}% of goal reached`,
        icon: TrendingUp,
        iconColor: "bg-primary/10 text-primary",
        progressValue: savingsProgress,
        progressColor: "bg-primary",
      },
    ];
  }, [expenses, debts, budgetAlerts]);

  const recentActivity = useMemo(() => {
    return expenses.slice(0, 4).map(exp => ({
      title: exp.description || exp.category,
      date: new Date(exp.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      amount: -exp.amount,
      category: exp.category,
    }));
  }, [expenses]);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-dashboard-title">Financial Dashboard</h1>
          <p className="text-muted-foreground" data-testid="text-dashboard-subtitle">September 2025</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold" data-testid="text-monthly-overview-title">Monthly Overview</h2>
                <div className="flex gap-2">
                  <Button
                    variant={timeFrame === 'week' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setTimeFrame('week')}
                    data-testid="button-timeframe-week"
                  >
                    Week
                  </Button>
                  <Button
                    variant={timeFrame === 'month' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setTimeFrame('month')}
                    data-testid="button-timeframe-month"
                  >
                    Month
                  </Button>
                  <Button
                    variant={timeFrame === 'year' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setTimeFrame('year')}
                    data-testid="button-timeframe-year"
                  >
                    Year
                  </Button>
                </div>
              </div>
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                <p>Monthly expense chart will appear here</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold" data-testid="text-recent-activity-title">Recent Activity</h2>
                <Button variant="ghost" size="sm" data-testid="button-view-all">
                  View all
                </Button>
              </div>
              {recentActivity.length > 0 ? (
                <div className="divide-y">
                  {recentActivity.map((activity, index) => (
                    <RecentActivityItem key={index} {...activity} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No expenses yet. Add your first expense to get started!</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
