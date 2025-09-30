import { useState } from "react";
import { DollarSign, CreditCard, Bell, TrendingUp } from "lucide-react";
import StatCard from "@/components/StatCard";
import RecentActivityItem from "@/components/RecentActivityItem";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const [timeFrame, setTimeFrame] = useState<'week' | 'month' | 'year'>('month');

  // Mock data - todo: remove mock functionality
  const stats = [
    {
      title: "Monthly Expenses",
      value: "$2,450.75",
      subtitle: "82% of monthly budget used",
      icon: DollarSign,
      iconColor: "bg-primary/10 text-primary",
      progressValue: 82,
      progressColor: "bg-primary",
    },
    {
      title: "Total Debt",
      value: "$12,350.00",
      subtitle: "Next payment due in 5 days",
      icon: CreditCard,
      iconColor: "bg-chart-2/10 text-chart-2",
    },
    {
      title: "Budget Alerts",
      value: "2 Active",
      subtitle: "2 categories over budget",
      icon: Bell,
      iconColor: "bg-chart-3/10 text-chart-3",
    },
    {
      title: "Savings Goal",
      value: "$5,250.00",
      subtitle: "52% of goal reached",
      icon: TrendingUp,
      iconColor: "bg-primary/10 text-primary",
      progressValue: 52,
      progressColor: "bg-primary",
    },
  ];

  const recentActivity = [
    { title: "Grocery Shopping", date: "May 10", amount: -85.32, category: "shopping" },
    { title: "Monthly Salary", date: "May 5", amount: 3500.00, category: "salary" },
    { title: "Restaurant Dinner", date: "May 8", amount: -64.50, category: "dining" },
    { title: "Electricity Bill", date: "May 3", amount: -120.75, category: "utilities" },
  ];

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
              <div className="divide-y">
                {recentActivity.map((activity, index) => (
                  <RecentActivityItem key={index} {...activity} />
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
