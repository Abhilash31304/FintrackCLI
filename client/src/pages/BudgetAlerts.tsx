import { useState, useMemo } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import BudgetAlertRow from "@/components/BudgetAlertRow";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useFinance } from "@/contexts/FinanceContext";

export default function BudgetAlerts() {
  const { toast } = useToast();
  const { budgetAlerts, expenses, addBudgetAlert, updateBudgetAlert, deleteBudgetAlert } = useFinance();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    category: "",
    threshold: "",
  });

  // Calculate category spending
  const categorySpending = useMemo(() => {
    const spending: Record<string, number> = {};
    expenses.forEach(exp => {
      spending[exp.category] = (spending[exp.category] || 0) + exp.amount;
    });
    return spending;
  }, [expenses]);

  // Enrich alerts with current spending and severity
  const enrichedAlerts = useMemo(() => {
    return budgetAlerts.map(alert => {
      const currentSpending = categorySpending[alert.category] || 0;
      const percentage = (currentSpending / alert.threshold) * 100;
      
      let severity: 'safe' | 'warning' | 'critical';
      if (percentage >= 90) {
        severity = 'critical';
      } else if (percentage >= 70) {
        severity = 'warning';
      } else {
        severity = 'safe';
      }

      return {
        ...alert,
        currentSpending,
        severity,
      };
    });
  }, [budgetAlerts, categorySpending]);

  const handleToggle = (id: string, value: boolean) => {
    updateBudgetAlert(id, { isActive: value });
    toast({
      title: value ? "Alert Enabled" : "Alert Disabled",
      description: `Budget alert has been ${value ? 'enabled' : 'disabled'}`,
    });
  };

  const handleEdit = (id: string) => {
    toast({
      title: "Edit Alert",
      description: "Edit functionality coming soon",
    });
  };

  const handleDelete = (id: string) => {
    deleteBudgetAlert(id);
    toast({
      title: "Alert Deleted",
      description: "Budget alert has been removed",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addBudgetAlert({
      category: formData.category,
      threshold: parseFloat(formData.threshold),
      isActive: true,
    });

    toast({
      title: "Alert Added",
      description: `Budget alert for ${formData.category} created successfully`,
    });
    
    setOpen(false);
    setFormData({ category: "", threshold: "" });
  };

  const activeAlerts = budgetAlerts.filter(a => a.isActive).length;

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold" data-testid="text-page-title">Budget Alerts</h1>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-add-alert">Add Alert</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Budget Alert</DialogTitle>
                <DialogDescription>Set a spending threshold for a category</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                    required
                  >
                    <SelectTrigger id="category" data-testid="select-alert-category">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dining">Dining</SelectItem>
                      <SelectItem value="entertainment">Entertainment</SelectItem>
                      <SelectItem value="shopping">Shopping</SelectItem>
                      <SelectItem value="utilities">Utilities</SelectItem>
                      <SelectItem value="transportation">Transportation</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="threshold">Threshold Amount *</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="threshold"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      className="pl-7"
                      value={formData.threshold}
                      onChange={(e) => setFormData({ ...formData, threshold: e.target.value })}
                      required
                      data-testid="input-alert-threshold"
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full" data-testid="button-submit-alert">
                  Add Alert
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold" data-testid="text-alerts-count">
              Your Budget Alerts ({activeAlerts}/{budgetAlerts.length})
            </h2>
            <Select defaultValue="all">
              <SelectTrigger className="w-32" data-testid="select-filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All alerts</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {enrichedAlerts.length > 0 ? (
            <div className="space-y-2">
              <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-6 items-center pb-4 border-b text-sm font-medium text-muted-foreground">
                <div>Category</div>
                <div className="w-32 text-right">Threshold</div>
                <div className="w-48">Current Spending</div>
                <div>Severity</div>
                <div className="w-28 text-center">Actions</div>
              </div>

              {enrichedAlerts.map((alert) => (
                <BudgetAlertRow
                  key={alert.id}
                  {...alert}
                  onToggle={handleToggle}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>No budget alerts yet. Add your first alert to start tracking spending limits.</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
