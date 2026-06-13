import { useEffect, useState } from "react";
import { useTransactions } from "../../context/TransactionContext";

function AddTransactionModal({ onClose, editingTransaction }) {
  const { addTransaction, updateTransaction } = useTransactions();

  const [formData, setFormData] = useState(
     editingTransaction || {
    type: "expense",
    amount: "",
    category: "",
    description: "",
    date: "",
  });

  useEffect(() => {
  if (editingTransaction) {
    setFormData(editingTransaction);
  } else {
    setFormData({
      type: "expense",
      amount: "",
      category: "",
      description: "",
      date: "",
    });
  }
}, [editingTransaction]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

 function handleSubmit(e) {
  e.preventDefault();

  if (
    !formData.amount ||
    !formData.category ||
    !formData.description ||
    !formData.date
  ) {
    alert("Please fill in all fields.");
    return;
  }

 if (editingTransaction) {
  updateTransaction(formData);
} else {
  addTransaction(formData);
}

setFormData({
  type: "expense",
  amount: "",
  category: "",
  description: "",
  date: "",
});

onClose();
}

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-3xl w-full max-w-xl p-8">

        <h2 className="text-2xl font-bold mb-6">
  {editingTransaction
    ? "Edit Transaction"
    : "Add Transaction"}
</h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Type */}

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          >
            <option value="income">
              Income
            </option>

            <option value="expense">
              Expense
            </option>
          </select>

          {/* Amount */}

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={formData.amount}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          {/* Category */}

         <select
  name="category"
  value={formData.category}
  onChange={handleChange}
  className="w-full border rounded-xl p-3"
>
  <option value="">Select Category</option>

  {formData.type === "income" ? (
    <>
      <option value="Salary">Salary</option>
      <option value="Freelance">Freelance</option>
      <option value="Business">Business</option>
      <option value="Bonus">Bonus</option>
      <option value="Investment">Investment</option>
      <option value="Other Income">Other Income</option>
    </>
  ) : (
    <>
      <option value="Food">Food</option>
<option value="Drinks">Drinks</option>
<option value="Groceries">Groceries</option>
<option value="Shopping">Shopping</option>
<option value="Transport">Transport</option>
<option value="Bills">Bills</option>
<option value="Entertainment">Entertainment</option>
<option value="Health">Health</option>
<option value="Education">Education</option>
<option value="Travel">Travel</option>
<option value="Rent">Rent</option>
<option value="Utilities">Utilities</option>
<option value="Insurance">Insurance</option>
<option value="Subscriptions">Subscriptions</option>
<option value="Personal Care">Personal Care</option>
<option value="Other">Other</option>
    </>
  )}
</select>

          {/* Description */}

          <input
            type="text"
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          {/* Date */}

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl border"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-green-600 text-white"
            >
              {editingTransaction
  ? "Update Transaction"
  : "Save Transaction"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default AddTransactionModal;