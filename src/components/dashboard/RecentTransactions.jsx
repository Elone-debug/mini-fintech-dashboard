import ConfirmationModal from "../modal/ConfirmationModal";
import { useMemo, useState } from "react";
import { Trash2, Pencil, Search, Folder, Wallet } from "lucide-react";
import { useTransactions } from "../../context/TransactionContext";
import { Link } from "react-router-dom";

function RecentTransactions({ onEditTransaction, limit, showViewAll = false }) {
  const {
    transactions,
    deleteTransaction,
  } = useTransactions();

  const [transactionToDelete, setTransactionToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  
  const filteredTransactions = useMemo(() => {
  return transactions.filter((transaction) => {
    const matchesSearch =
      transaction.description
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      transaction.category
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      transaction.category === selectedCategory;

    const matchesType =
      selectedType === "All" ||
      transaction.type === selectedType;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesType
    );
  });
}, [
  transactions,
  searchTerm,
  selectedCategory,
  selectedType,
]);

const predefinedCategories = [
  "Food",
  "Drinks",
  "Groceries",
  "Shopping",
  "Transport",
  "Bills",
  "Entertainment",
  "Health",
  "Education",
  "Travel",
  "Rent",
  "Utilities",
  "Insurance",
  "Subscriptions",
  "Personal Care",
  "Salary",
  "Freelance",
  "Business",
  "Bonus",
  "Investment",
];

const categories = [
  "All",
  ...new Set([
    ...predefinedCategories,
    ...transactions.map(
      (transaction) => transaction.category
    ),
  ]),
];

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">

      <h2 className="text-2xl font-semibold mb-6">
        Recent Transactions
      </h2>
    
    <div className="flex flex-wrap gap-4 mb-6">

  {/* Search */}

  <div className="relative flex-1 min-w-[250px]">

    <Search
      size={18}
      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
    />

    <input
      type="text"
      placeholder="Search transactions..."
      value={searchTerm}
      onChange={(e) =>
        setSearchTerm(e.target.value)
      }
      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
    />

  </div>

  {/* Category */}

  <div className="relative">

    <Folder
      size={18}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
    />

    <select
      value={selectedCategory}
      onChange={(e) =>
        setSelectedCategory(e.target.value)
      }
      className="pl-10 pr-6 py-3 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-green-500"
    >
      {categories.map((category) => (
        <option
          key={category}
          value={category}
        >
          {category}
        </option>
      ))}
    </select>

  </div>

  {/* Type */}

  <div className="relative">

    <Wallet
      size={18}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
    />

    <select
      value={selectedType}
      onChange={(e) =>
        setSelectedType(e.target.value)
      }
      className="pl-10 pr-6 py-3 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-green-500"
    >
      <option value="All">
        All Types
      </option>

      <option value="income">
        Income
      </option>

      <option value="expense">
        Expense
      </option>

    </select>

  </div>

</div>
      {filteredTransactions.length === 0 ? (

      <div className="flex flex-col items-center justify-center py-16">

  <div className="text-6xl mb-4">
    📊
  </div>

  <h3 className="text-2xl font-semibold text-gray-800">
    No Transactions Yet
  </h3>

  <p className="text-gray-500 mt-2 text-center max-w-sm">
    Start tracking your finances by adding your
    first income or expense transaction.
  </p>

</div>

      ) : (

        <table className="w-full">

          <thead>

            <tr className="text-left text-gray-500 border-b">

              <th className="pb-3">
                Description
              </th>

              <th className="pb-3">
                Category
              </th>

              <th className="pb-3">
                Date
              </th>

              <th className="pb-3">
                Amount
              </th>

              <th className="pb-3">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

           {filteredTransactions
  .slice()
  .reverse()
  .slice(
    0,
    limit || filteredTransactions.length
  )
  .map((item) => (

                <tr
                  key={item.id}
                  className="border-b"
                >

                  <td className="py-4">
                    {item.description}
                  </td>

                  <td>
                    {item.category}
                  </td>

                  <td className="text-gray-600">
  {new Date(item.date).toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  )}
</td>

                  <td
                    className={
                      item.type === "income"
                        ? "text-green-600 font-semibold"
                        : "text-red-500 font-semibold"
                    }
                  >
                    {item.type === "income"
                      ? "+"
                      : "-"}

                    ₹{Number(item.amount).toLocaleString()}
                  </td>

                  <td>

                    <div className="flex items-center gap-3">

  <button
    onClick={() => onEditTransaction(item)}
  >
    <Pencil
      size={18}
      className="text-blue-500 hover:text-blue-700"
    />
  </button>

  <button
  onClick={() => setTransactionToDelete(item)}
>
  <Trash2
    size={18}
    className="text-red-500 hover:text-red-700"
  />
</button>

</div>

                  </td>

                </tr>

              ))}

          </tbody>

        </table>

      )}

      {transactionToDelete && (
  <ConfirmationModal
    title="Delete Transaction?"
    message={`Are you sure you want to delete "${transactionToDelete.description}"?`}
    onCancel={() => setTransactionToDelete(null)}
    onConfirm={() => {
      deleteTransaction(transactionToDelete.id);
      setTransactionToDelete(null);
    }}
  />
)}

{showViewAll &&
  filteredTransactions.length > (limit || 0) && (

    <div className="flex justify-center mt-6">

      <Link
        to="/transactions"
        className="text-green-600 font-semibold hover:underline"
      >
        View All Transactions →
      </Link>

    </div>

)}
    </div>
  );
}

export default RecentTransactions;