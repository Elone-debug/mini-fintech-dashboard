import {
  Lightbulb,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
} from "lucide-react";

import { useTransactions } from "../../context/TransactionContext";
import { useNavigate } from "react-router-dom";

function SmartInsight({ showButton = true }) {
  const navigate = useNavigate();
  const {
    totalIncome,
    totalExpense,
    totalTransactions,
    savingsRate,
    topCategory,
    topCategoryPercentage,
  } = useTransactions();

  let title = "";
  let subtitle = "";
  let icon = null;
  let bgColor = "";

  if (totalTransactions === 0) {
    title = "Start tracking your finances.";
    subtitle =
      "Add your first transaction to unlock personalized financial insights.";

    icon = <Lightbulb size={24} />;
    bgColor = "from-blue-50 to-cyan-50";
  }

  else if (totalExpense === 0) {
    title = "Great start!";
    subtitle =
      "You haven't recorded any expenses yet. Keep tracking your finances.";

    icon = <CheckCircle size={24} />;
    bgColor = "from-green-50 to-emerald-50";
  }

  else if (totalExpense > totalIncome) {
    title = "Your expenses exceed your income.";
    subtitle =
      "Consider reducing unnecessary spending and reviewing your budget.";

    icon = <AlertTriangle size={24} />;
    bgColor = "from-red-50 to-orange-50";
  }

  else if (Number(savingsRate) >= 50) {
    title = `Excellent! You saved ${savingsRate}% of your income.`;

    subtitle =
      "Your saving habits are healthy. Keep maintaining this balance.";

    icon = <CheckCircle size={24} />;
    bgColor = "from-green-50 to-lime-50";
  }

  else {
    title = `You spent ${topCategoryPercentage}% of your expenses on ${topCategory}.`;

    subtitle =
      `${topCategory} is your highest spending category. Consider setting a monthly budget.`;

    icon = <TrendingUp size={24} />;
    bgColor = "from-yellow-50 to-green-50";
  }

  return (
    <div
      className={`rounded-3xl p-8 bg-gradient-to-r ${bgColor} border border-green-100 shadow-sm`}
    >
      <div className="flex items-start justify-between">

        <div className="max-w-2xl">

          <div className="flex items-center gap-2 mb-5">

            <div className="bg-white rounded-xl p-2 shadow-sm">
              {icon}
            </div>

            <span className="font-semibold text-gray-700">
              Smart Insight
            </span>

          </div>

          <h2 className="text-4xl font-bold leading-tight text-gray-900">

            {title}

          </h2>

          <p className="mt-4 text-lg text-gray-600">

            {subtitle}

          </p>

          {showButton && (
  <button
    onClick={() => navigate("/insights")}
    className="mt-8 px-5 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition"
  >
    Explore Insights →
  </button>
)}

        </div>

        <div className="hidden lg:flex items-center justify-center">

          <div className="w-40 h-40 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center shadow-lg">

            <Lightbulb
              size={70}
              className="text-green-600"
            />

          </div>

        </div>

      </div>
    </div>
  );
}

export default SmartInsight;