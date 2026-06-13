import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const TransactionContext = createContext();

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  function addTransaction(transaction) {
    setTransactions((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...transaction,
      },
    ]);
  }

  function deleteTransaction(id) {
    setTransactions((prev) =>
      prev.filter((item) => item.id !== id)
    );
  }

  function updateTransaction(updatedTransaction) {
  setTransactions((prev) =>
    prev.map((transaction) =>
      transaction.id === updatedTransaction.id
        ? updatedTransaction
        : transaction
    )
  );
}
  // -----------------------------
  // Derived Values
  // -----------------------------

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce(
      (sum, t) => sum + Number(t.amount),
      0
    );

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce(
      (sum, t) => sum + Number(t.amount),
      0
    );

  const balance = totalIncome - totalExpense;

  const savingsRate =
  totalIncome > 0
    ? ((balance / totalIncome) * 100).toFixed(1)
    : 0;

const totalTransactions = transactions.length;

  // -----------------------------
// Monthly Statistics
// -----------------------------

const monthlyStats = {};

transactions.forEach((transaction) => {
  const date = new Date(transaction.date);

  const month = date.toLocaleString("default", {
    month: "short",
  });

  if (!monthlyStats[month]) {
    monthlyStats[month] = {
      month,
      income: 0,
      expense: 0,
    };
  }

  if (transaction.type === "income") {
    monthlyStats[month].income += Number(
      transaction.amount
    );
  } else {
    monthlyStats[month].expense += Number(
      transaction.amount
    );
  }
});

const statisticsData =
  Object.values(monthlyStats);

  // -----------------------------
// Expense Category Data
// -----------------------------

const categoryTotals = {};

transactions.forEach((transaction) => {
  if (transaction.type === "expense") {
    const category = transaction.category;

    categoryTotals[category] =
      (categoryTotals[category] || 0) +
      Number(transaction.amount);
  }
});

const expenseCategoryData = Object.entries(categoryTotals).map(
  ([name, value]) => ({
    name,
    value,
  })
);
  const expenseByCategory = {};

transactions.forEach((transaction) => {
  if (transaction.type === "expense") {
    const category = transaction.category;

    expenseByCategory[category] =
      (expenseByCategory[category] || 0) +
      Number(transaction.amount);
  }
});

const topCategory =
  Object.entries(expenseByCategory).sort(
    (a, b) => b[1] - a[1]
  )[0]?.[0] || "No Expenses";
  const topCategoryAmount =
  Object.entries(expenseByCategory).sort(
    (a, b) => b[1] - a[1]
  )[0]?.[1] || 0;

const topCategoryPercentage =
  totalExpense > 0
    ? (
        (topCategoryAmount / totalExpense) *
        100
      ).toFixed(1)
    : 0;
  return (
    <TransactionContext.Provider
      value={{
  transactions,

  addTransaction,
  updateTransaction,
  deleteTransaction,

  totalIncome,
  totalExpense,
  balance,

  topCategory,
  topCategoryAmount,
  topCategoryPercentage,

  statisticsData,
  expenseCategoryData,

  savingsRate,
  totalTransactions,
}}
    >
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  return useContext(TransactionContext);
}