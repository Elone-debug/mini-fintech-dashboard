import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

import { useTransactions } from "../../context/TransactionContext";

function SpendingOverview() {
    const {
  statisticsData,
  totalIncome,
  totalExpense,
} = useTransactions();
const hasStatistics = statisticsData.length > 0;

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 h-full">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-xl font-semibold text-gray-900">
  Statistics
</h2>
      </div>

      {/* Chart */}

     {hasStatistics ? (

  <div className="h-80">

    <ResponsiveContainer
      width="100%"
      height="100%"
    >

      <LineChart
        data={statisticsData}
        margin={{
          top: 20,
          right: 20,
          left: 20,
          bottom: 10,
        }}
      >

        <XAxis
          dataKey="month"
          axisLine={false}
          tickLine={false}
          tick={{
            fill: "#6b7280",
            fontSize: 13,
          }}
        />

        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{
            fill: "#6b7280",
            fontSize: 13,
          }}
          tickFormatter={(value) =>
            `₹${value / 1000}k`
          }
        />

        <Tooltip />

        <ReferenceLine
          x="Jul"
          stroke="#d1d5db"
          strokeDasharray="4 4"
        />

        <Line
          type="natural"
          dataKey="income"
          stroke="#16a34a"
          strokeWidth={3}
          dot={false}
          activeDot={{
            r: 7,
            strokeWidth: 4,
            fill: "#16a34a",
            stroke: "#ffffff",
          }}
        />

        <Line
          type="natural"
          dataKey="expense"
          stroke="#f97316"
          strokeWidth={3}
          dot={false}
          activeDot={{
            r: 7,
            strokeWidth: 4,
            fill: "#f97316",
            stroke: "#ffffff",
          }}
        />

      </LineChart>

    </ResponsiveContainer>

  </div>

) : (

  <div className="h-72 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center">

    <div className="text-5xl mb-4">
      📈
    </div>

    <h3 className="text-lg font-semibold text-gray-700">
      No Statistics Available
    </h3>

    <p className="text-center text-gray-500 mt-1 max-w-sm">
      Add some income and expense transactions to
      generate monthly statistics and trends.
    </p>

  </div>

)}
      {/* Bottom Stats */}

      <div className="grid grid-cols-2 mt-6 border-t pt-6">

        <div>

          <p className="text-gray-500">
            Total Income
          </p>

          <h3 className="text-3xl font-bold text-green-600 mt-2">
  ₹{totalIncome.toLocaleString()}
          </h3>

        </div>

        <div>

          <p className="text-gray-500">
            TotalExpenses
          </p>

          <h3 className="text-3xl font-bold text-orange-500 mt-2">
             ₹{totalExpense.toLocaleString()}
          </h3>

        </div>

      </div>

    </div>
  );
}

export default SpendingOverview;