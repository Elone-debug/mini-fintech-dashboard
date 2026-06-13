import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Trophy,
} from "lucide-react";

import SummaryCard from "../cards/SummaryCard";
import { useTransactions } from "../../context/TransactionContext";
function SummaryCards() {
    const {
  balance,
  totalIncome,
  totalExpense,
  transactions,
  topCategory,
} = useTransactions();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

     <SummaryCard
  icon={
    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
      <Wallet className="text-green-600" size={22} />
    </div>
  }
  title="My Balance"
  value={`₹${balance.toLocaleString()}`}
  valueColor="text-green-600"
/>

      <SummaryCard
        icon={<TrendingUp className="text-green-600" />}
        title="Monthly Income"
       value={`₹${totalIncome.toLocaleString()}`}
        valueColor="text-green-600"
      />

      <SummaryCard
        icon={<TrendingDown className="text-red-500" />}
        title="Monthly Expenses"
       value={`₹${totalExpense.toLocaleString()}`}
        valueColor="text-red-500"
      />

      <SummaryCard
        icon={<Trophy className="text-purple-600" />}
        title="Top Spending"
       value={topCategory}
        valueColor="text-purple-600"
      />

    </div>
  );
}

export default SummaryCards;