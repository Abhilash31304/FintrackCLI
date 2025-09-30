import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import DebtCard from "@/components/DebtCard";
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

export default function DebtManager() {
  const { toast } = useToast();
  const { debts, addDebt, makePayment } = useFinance();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    date: new Date().toISOString().split('T')[0],
    category: "",
    paymentMethod: "",
    dueDate: "",
    interestRate: "",
    minPayment: "",
  });

  const totalDebt = debts.reduce((sum, debt) => sum + debt.remaining, 0);
  const monthlyObligations = debts.reduce((sum, debt) => sum + debt.minPayment, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addDebt({
      name: formData.name,
      total: parseFloat(formData.amount),
      date: formData.date,
      category: formData.category,
      paymentMethod: formData.paymentMethod,
      dueDate: formData.dueDate,
      interestRate: parseFloat(formData.interestRate) || 0,
      minPayment: parseFloat(formData.minPayment) || 0,
    });

    toast({
      title: "Debt Added",
      description: `Successfully added debt: ${formData.name}`,
    });
    
    setOpen(false);
    setFormData({
      name: "",
      amount: "",
      date: new Date().toISOString().split('T')[0],
      category: "",
      paymentMethod: "",
      dueDate: "",
      interestRate: "",
      minPayment: "",
    });
  };

  const handleMakePayment = (id: string) => {
    const debt = debts.find(d => d.id === id);
    if (debt) {
      makePayment(id, debt.minPayment);
      toast({
        title: "Payment Made",
        description: `Payment of $${debt.minPayment} processed successfully`,
      });
    }
  };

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
            <div>
              <h1 className="text-2xl font-bold" data-testid="text-page-title">Debt Manager</h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                <Link href="/">
                  <span className="hover:underline">Dashboard</span>
                </Link>
                <span>&gt;</span>
                <span>Debt Manager</span>
              </div>
            </div>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-add-new-debt">Add New Debt</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Debt</DialogTitle>
                <DialogDescription>Enter the details of your new debt</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Debt Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Credit Card"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    data-testid="input-debt-name"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount *</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                      <Input
                        id="amount"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        className="pl-7"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        required
                        data-testid="input-debt-amount"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date">Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                      data-testid="input-debt-date"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="interestRate">Interest Rate *</Label>
                    <div className="relative">
                      <Input
                        id="interestRate"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={formData.interestRate}
                        onChange={(e) => setFormData({ ...formData, interestRate: e.target.value })}
                        required
                        data-testid="input-debt-interest"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minPayment">Min. Payment *</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                      <Input
                        id="minPayment"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        className="pl-7"
                        value={formData.minPayment}
                        onChange={(e) => setFormData({ ...formData, minPayment: e.target.value })}
                        required
                        data-testid="input-debt-min-payment"
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                    required
                  >
                    <SelectTrigger id="category" data-testid="select-debt-category">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="credit-card">Credit Card</SelectItem>
                      <SelectItem value="student-loan">Student Loan</SelectItem>
                      <SelectItem value="auto-loan">Auto Loan</SelectItem>
                      <SelectItem value="mortgage">Mortgage</SelectItem>
                      <SelectItem value="personal-loan">Personal Loan</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="paymentMethod">Payment Method *</Label>
                    <Select
                      value={formData.paymentMethod}
                      onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}
                      required
                    >
                      <SelectTrigger id="paymentMethod" data-testid="select-debt-payment-method">
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auto-pay">Auto Pay</SelectItem>
                        <SelectItem value="manual">Manual Payment</SelectItem>
                        <SelectItem value="transfer">Bank Transfer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dueDate">Due Date *</Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                      required
                      data-testid="input-debt-due-date"
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full" data-testid="button-submit-debt">
                  Add Debt
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <div className="w-8 h-8 rounded-full bg-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Debt Balance</p>
                <p className="text-2xl font-bold font-mono" data-testid="text-total-debt">${totalDebt.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-chart-2/10 text-chart-2">
                <div className="w-8 h-8 rounded-full bg-chart-2" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Obligations</p>
                <p className="text-2xl font-bold font-mono" data-testid="text-monthly-obligations">${monthlyObligations.toLocaleString()}</p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-muted/50 rounded-lg flex items-start gap-2">
            <div className="p-1 rounded bg-background">
              <div className="w-4 h-4 rounded-full border-2 border-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">
              Your debt-to-income ratio is an important factor in financial health. Aim to keep your monthly debt payments below 36% of your monthly income.
            </p>
          </div>
        </Card>

        {debts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {debts.map((debt) => (
              <DebtCard key={debt.id} {...debt} onMakePayment={handleMakePayment} />
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No debts yet. Add your first debt to start tracking.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
