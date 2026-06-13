import SmartInsight from "../components/dashboard/SmartInsight";
import PageTransition from "../components/layout/PageTransition";
import { useTransactions } from "../context/TransactionContext";

function Insights() {
  const {
    totalIncome,
    totalExpense,
    balance,
    savingsRate,
    totalTransactions,
    topCategory,
    topCategoryAmount,
    topCategoryPercentage,
  } = useTransactions();

  return (
    <PageTransition>

      <main className="px-8 py-8 space-y-6">

        {/* Page Title */}

        <div>

          <h1 className="text-3xl font-bold">
            Financial Insights
          </h1>

          <p className="text-gray-500 mt-2">
            Gain a deeper understanding of your
            spending habits and financial health.
          </p>

        </div>

        {/* Smart Insight */}

        <SmartInsight showButton={false} />

        {/* Insight Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {/* Highest Spending */}

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">

            <p className="text-gray-500 text-sm">
              Highest Spending Category
            </p>

            <h2 className="text-2xl font-bold mt-3 text-purple-600">
              {topCategory}
            </h2>

            <p className="mt-2 text-lg font-semibold">
              ₹{topCategoryAmount.toLocaleString()}
            </p>

            <p className="text-gray-500 mt-2">
              {topCategoryPercentage}% of your total expenses
            </p>

          </div>

          {/* Savings Rate */}

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">

            <p className="text-gray-500 text-sm">
              Savings Rate
            </p>

            <h2 className="text-2xl font-bold mt-3 text-green-600">
              {savingsRate}%
            </h2>

            <p className="text-gray-500 mt-2">
              Based on your current income and expenses.
            </p>

          </div>

          {/* Total Transactions */}

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">

            <p className="text-gray-500 text-sm">
              Total Transactions
            </p>

            <h2 className="text-2xl font-bold mt-3">
              {totalTransactions}
            </h2>

            <p className="text-gray-500 mt-2">
              Recorded in your finance tracker.
            </p>

          </div>

          {/* Total Income */}

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">

            <p className="text-gray-500 text-sm">
              Total Income
            </p>

            <h2 className="text-2xl font-bold mt-3 text-green-600">
              ₹{totalIncome.toLocaleString()}
            </h2>

          </div>

          {/* Total Expense */}

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">

            <p className="text-gray-500 text-sm">
              Total Expenses
            </p>

            <h2 className="text-2xl font-bold mt-3 text-red-500">
              ₹{totalExpense.toLocaleString()}
            </h2>

          </div>

          {/* Current Balance */}

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">

            <p className="text-gray-500 text-sm">
              Current Balance
            </p>

            <h2
              className={`text-2xl font-bold mt-3 ${
                balance >= 0
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              ₹{balance.toLocaleString()}
            </h2>

          </div>

        </div>

      </main>

    </PageTransition>
  );
}

export default Insights;