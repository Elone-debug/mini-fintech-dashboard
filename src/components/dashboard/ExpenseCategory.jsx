import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

import { useState } from "react";

import { useTransactions } from "../../context/TransactionContext";

const COLORS = [
  "#3B82F6",
  "#F97316",
  "#EF4444",
  "#22C55E",
  "#8B5CF6",
  "#FACC15",
];

function ExpenseCategory() {
  const { transactions } = useTransactions();
const [selectedMonth, setSelectedMonth] =
  useState("all");

  const availableMonths = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

  const filteredExpenseTransactions =
  transactions.filter((transaction) => {
  console.log(transactions);
  console.log(selectedMonth);
    if (transaction.type !== "expense") {
      return false;
    }

    if (selectedMonth === "all") {
      return true;
    }

    return (
      new Date(transaction.date).toLocaleString(
        "default",
        {
          month: "long",
        }
      ) === selectedMonth
    );
  });

const categoryTotals = {};

filteredExpenseTransactions.forEach(
  (transaction) => {

    categoryTotals[transaction.category] =
      (categoryTotals[
        transaction.category
      ] || 0) +
      Number(transaction.amount);

  }
);

const filteredExpenseCategoryData =
  Object.entries(categoryTotals).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

 const hasExpenseData =
  filteredExpenseCategoryData.length > 0;

  const totalExpense =
  filteredExpenseCategoryData.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const today = new Date();

// Daily and weekly expenses are only relevant when viewing "All Months"

 const dailyExpense = filteredExpenseTransactions
  .filter(
    (transaction) =>
      new Date(transaction.date).toDateString() ===
      today.toDateString()
  )
  .reduce(
    (sum, transaction) =>
      sum + Number(transaction.amount),
    0
  );

  const weeklyExpense =
  filteredExpenseTransactions
    .filter((transaction) => {
      const diff =
        (today -
          new Date(transaction.date)) /
        (1000 * 60 * 60 * 24);

      return diff <= 7;
    })
    .reduce(
      (sum, transaction) =>
        sum + Number(transaction.amount),
      0
    );

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 h-full">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-xl font-semibold">
          Expenses by Category
        </h2>

       <select
  value={selectedMonth}
  onChange={(e) =>
    setSelectedMonth(e.target.value)
  }
  className="border rounded-xl px-4 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
>

  <option value="all">
    All Months
  </option>

  {availableMonths.map((month) => (

    <option
      key={month}
      value={month}
    >
      {month}
    </option>

  ))}

</select>

      </div>

      {/* Summary */}

      <div className="grid grid-cols-3 gap-4 mb-6">

        <div>

          <p className="text-xs text-gray-500">
            Daily
          </p>

          <p className="font-bold text-lg">
            ₹{dailyExpense.toLocaleString()}
          </p>

        </div>

        <div>

          <p className="text-xs text-gray-500">
            Weekly
          </p>

          <p className="font-bold text-lg">
            ₹{weeklyExpense.toLocaleString()}
          </p>

        </div>

        <div>

          <p className="text-xs text-gray-500">
            Monthly
          </p>

          <p className="font-bold text-lg">
            ₹{totalExpense.toLocaleString()}
          </p>

        </div>

      </div>

      {!hasExpenseData ? (

        <div className="h-72 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center">

          <div className="text-6xl mb-4">
            🥧
          </div>

          <h3 className="text-xl font-semibold">
            No Expense Data
          </h3>

          <p className="text-center text-gray-500 mt-2 max-w-xs">
  {selectedMonth === "all"
    ? "Add an expense transaction to visualize your spending."
    : `You haven't added any expense transactions for ${selectedMonth} yet.`}
</p>

        </div>

      ) : (

        <div className="grid grid-cols-2 gap-4 items-center">

          {/* Chart */}

          <div className="h-60">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <PieChart>

                <Pie
                 data={filteredExpenseCategoryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={4}
                >

                 {filteredExpenseCategoryData.map(
                    (entry, index) => (

                      <Cell
                        key={index}
                        fill={
                          COLORS[
                            index %
                              COLORS.length
                          ]
                        }
                      />

                    )
                  )}

                </Pie>

              </PieChart>

            </ResponsiveContainer>

          </div>

          {/* Category List */}

          <div className="space-y-4">

            {filteredExpenseCategoryData.map(
              (item, index) => {

                const percentage =
                  (
                    (item.value /
                      totalExpense) *
                    100
                  ).toFixed(1);

                return (

                  <div
                    key={item.name}
                    className="flex justify-between items-center"
                  >

                    <div className="flex items-center gap-3">

                      <div
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor:
                            COLORS[
                              index %
                                COLORS.length
                            ],
                        }}
                      />

                      <span className="text-sm text-gray-700">

                        {item.name}

                      </span>

                    </div>

                    <div className="text-right">

                      <p className="font-semibold">

                        ₹
                        {item.value.toLocaleString()}

                      </p>

                      <p className="text-xs text-gray-500">

                        {percentage}%

                      </p>

                    </div>

                  </div>

                );
              }
            )}

          </div>

        </div>

      )}

    </div>
  );
}

export default ExpenseCategory;