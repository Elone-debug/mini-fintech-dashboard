import RecentTransactions from "../components/dashboard/RecentTransactions";
import PageTransition from "../components/layout/PageTransition";

function Transactions({ onEditTransaction }) {
  return (
    <PageTransition>

      <main className="px-8 py-8">

        <div className="mb-6">

          <h1 className="text-3xl font-bold">
            Transactions
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all your income and expense transactions.
          </p>

        </div>

        <RecentTransactions
          onEditTransaction={onEditTransaction}
        />

      </main>

    </PageTransition>
  );
}

export default Transactions;