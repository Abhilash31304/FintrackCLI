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

export default function DebtManager() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    date: new Date().toISOString().split('T')[0],
    category: "",
    paymentMethod: "",
    dueDate: "",
  });

  // Mock data - todo: remove mock functionality
  const debts = [
    {
      id: "1",
      name: "Student Loan Provider",
      remaining: 11750,
      total: 25000,
      interestRate: 4.5,
      minPayment: 250,
      lastPayment: "Sep 29, 2025",
    },
    {
      id: "2",
      name: "Credit Card Company",
      remaining: 3050,
      total: 5000,
      interestRate: 18.99,
      minPayment: 150,
      lastPayment: "Sep 29, 2025",
    },
    {
      id: "3",
      name: "Auto Loan",
      remaining: 9000,
      total: 15000,
      interestRate: 3.25,
      minPayment: 320,
      lastPayment: "Jun 5, 2023",
    },
  ];

  const totalDebt = debts.reduce((sum, debt) => sum + debt.remaining, 0);
  const monthlyObligations = debts.reduce((sum, debt) => sum + debt.minPayment, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Add debt:', formData);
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
    });
  };

  const handleMakePayment = (id: string) => {
    console.log('Make payment for debt:', id);
    toast({
      title: "Payment Initiated",
      description: "Payment processing...",
    });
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {debts.map((debt) => (
            <DebtCard key={debt.id} {...debt} onMakePayment={handleMakePayment} />
          ))}
        </div>
      </div>
    </div>
  );
}
