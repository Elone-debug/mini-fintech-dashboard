import SummaryCards from "../components/dashboard/SummaryCards";
import SpendingOverview from "../components/dashboard/SpendingOverview";
import ExpenseCategory from "../components/dashboard/ExpenseCategory";
import SmartInsight from "../components/dashboard/SmartInsight";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import PageTransition from "../components/layout/PageTransition";

function Dashboard({ onEditTransaction }) {
  return (
    <PageTransition>

      <main className="px-8 py-8 space-y-6">

        <SummaryCards />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-stretch">

          <div className="xl:col-span-2">
            <SpendingOverview />
          </div>

          <div>
            <ExpenseCategory />
          </div>

        </div>

        <SmartInsight showButton={true} />

        <RecentTransactions
          onEditTransaction={onEditTransaction}
          limit={5}
          showViewAll={true}
        />

      </main>

    </PageTransition>
  );
}

export default Dashboard;