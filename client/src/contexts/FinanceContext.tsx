import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Expense {
  id: string;
  amount: number;
  date: string;
  category: string;
  paymentMethod: string;
  description: string;
}

export interface Debt {
  id: string;
  name: string;
  remaining: number;
  total: number;
  interestRate: number;
  minPayment: number;
  lastPayment?: string;
  date: string;
  category: string;
  paymentMethod: string;
  dueDate: string;
}

export interface BudgetAlert {
  id: string;
  category: string;
  threshold: number;
  isActive: boolean;
}

interface FinanceContextType {
  expenses: Expense[];
  debts: Debt[];
  budgetAlerts: BudgetAlert[];
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;
  addDebt: (debt: Omit<Debt, 'id' | 'remaining'>) => void;
  deleteDebt: (id: string) => void;
  makePayment: (id: string, amount: number) => void;
  addBudgetAlert: (alert: Omit<BudgetAlert, 'id'>) => void;
  updateBudgetAlert: (id: string, updates: Partial<BudgetAlert>) => void;
  deleteBudgetAlert: (id: string) => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    try {
      const saved = localStorage.getItem('fintrack_expenses');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [debts, setDebts] = useState<Debt[]>(() => {
    try {
      const saved = localStorage.getItem('fintrack_debts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [budgetAlerts, setBudgetAlerts] = useState<BudgetAlert[]>(() => {
    try {
      const saved = localStorage.getItem('fintrack_alerts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('fintrack_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('fintrack_debts', JSON.stringify(debts));
  }, [debts]);

  useEffect(() => {
    localStorage.setItem('fintrack_alerts', JSON.stringify(budgetAlerts));
  }, [budgetAlerts]);

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense = { ...expense, id: Date.now().toString() };
    setExpenses(prev => [newExpense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const addDebt = (debt: Omit<Debt, 'id' | 'remaining'>) => {
    const newDebt = {
      ...debt,
      id: Date.now().toString(),
      remaining: debt.total,
    };
    setDebts(prev => [...prev, newDebt]);
  };

  const deleteDebt = (id: string) => {
    setDebts(prev => prev.filter(d => d.id !== id));
  };

  const makePayment = (id: string, amount: number) => {
    setDebts(prev =>
      prev.map(debt =>
        debt.id === id
          ? {
              ...debt,
              remaining: Math.max(0, debt.remaining - amount),
              lastPayment: new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              }),
            }
          : debt
      )
    );
  };

  const addBudgetAlert = (alert: Omit<BudgetAlert, 'id'>) => {
    const newAlert = { ...alert, id: Date.now().toString() };
    setBudgetAlerts(prev => [...prev, newAlert]);
  };

  const updateBudgetAlert = (id: string, updates: Partial<BudgetAlert>) => {
    setBudgetAlerts(prev =>
      prev.map(alert => (alert.id === id ? { ...alert, ...updates } : alert))
    );
  };

  const deleteBudgetAlert = (id: string) => {
    setBudgetAlerts(prev => prev.filter(a => a.id !== id));
  };

  return (
    <FinanceContext.Provider
      value={{
        expenses,
        debts,
        budgetAlerts,
        addExpense,
        deleteExpense,
        addDebt,
        deleteDebt,
        makePayment,
        addBudgetAlert,
        updateBudgetAlert,
        deleteBudgetAlert,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}
