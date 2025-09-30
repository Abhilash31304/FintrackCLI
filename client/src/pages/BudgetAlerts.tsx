import { useState } from "react";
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

export default function BudgetAlerts() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    category: "",
    threshold: "",
  });

  // Mock data - todo: remove mock functionality
  const [alerts, setAlerts] = useState([
    {
      id: "1",
      category: "Dining",
      threshold: 300,
      currentSpending: 220,
      severity: 'warning' as const,
      isActive: true,
    },
    {
      id: "2",
      category: "Entertainment",
      threshold: 150,
      currentSpending: 145,
      severity: 'critical' as const,
      isActive: true,
    },
    {
      id: "3",
      category: "Shopping",
      threshold: 500,
      currentSpending: 320,
      severity: 'safe' as const,
      isActive: false,
    },
  ]);

  const handleToggle = (id: string, value: boolean) => {
    console.log('Toggle alert:', id, value);
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, isActive: value } : alert
    ));
    toast({
      title: value ? "Alert Enabled" : "Alert Disabled",
      description: `Budget alert has been ${value ? 'enabled' : 'disabled'}`,
    });
  };

  const handleEdit = (id: string) => {
    console.log('Edit alert:', id);
    toast({
      title: "Edit Alert",
      description: "Edit functionality coming soon",
    });
  };

  const handleDelete = (id: string) => {
    console.log('Delete alert:', id);
    setAlerts(alerts.filter(alert => alert.id !== id));
    toast({
      title: "Alert Deleted",
      description: "Budget alert has been removed",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Add alert:', formData);
    toast({
      title: "Alert Added",
      description: `Budget alert for ${formData.category} created successfully`,
    });
    setOpen(false);
    setFormData({ category: "", threshold: "" });
  };

  const activeAlerts = alerts.filter(a => a.isActive).length;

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
              Your Budget Alerts ({activeAlerts}/{alerts.length})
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

          <div className="space-y-2">
            <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-6 items-center pb-4 border-b text-sm font-medium text-muted-foreground">
              <div>Category</div>
              <div className="w-32 text-right">Threshold</div>
              <div className="w-48">Current Spending</div>
              <div>Severity</div>
              <div className="w-28 text-center">Actions</div>
            </div>

            {alerts.map((alert) => (
              <BudgetAlertRow
                key={alert.id}
                {...alert}
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
