import { Switch, Route, Link, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Wallet, Plus, Bell } from "lucide-react";
import Dashboard from "@/pages/Dashboard";
import Expenses from "@/pages/Expenses";
import DebtManager from "@/pages/DebtManager";
import BudgetAlerts from "@/pages/BudgetAlerts";
import NotFound from "@/pages/not-found";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { FinanceProvider } from "@/contexts/FinanceContext";

function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard" },
    { path: "/expenses", label: "Expenses" },
    { path: "/debt-manager", label: "Debt Manager" },
    { path: "/budget-alerts", label: "Budget Alerts" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer" data-testid="link-home">
            <div className="p-2 bg-primary/10 text-primary rounded-lg">
              <Wallet className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold">FinTrack</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <Button
                variant={location === item.path ? "default" : "ghost"}
                size="sm"
                data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" data-testid="button-notifications">
            <Bell className="w-5 h-5" />
          </Button>
          <Avatar data-testid="avatar-user">
            <AvatarFallback className="bg-primary text-primary-foreground">JD</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/expenses" component={Expenses} />
      <Route path="/debt-manager" component={DebtManager} />
      <Route path="/budget-alerts" component={BudgetAlerts} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [location, setLocation] = useLocation();

  const handleQuickAddExpense = () => {
    setLocation("/expenses");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <FinanceProvider>
          <div className="min-h-screen bg-background">
            <Navigation />
            <Router />
            
            {/* Floating Action Button */}
            {location === "/" && (
              <Button
                size="lg"
                className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg"
                onClick={handleQuickAddExpense}
                data-testid="button-fab-add-expense"
              >
                <Plus className="w-6 h-6" />
              </Button>
            )}
          </div>
          <Toaster />
        </FinanceProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
