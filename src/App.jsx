import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/layout/Header";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";
import { AnimatePresence } from "framer-motion";
import AddTransactionModal from "./components/modal/AddTransactionModal";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] =
    useState(null);
  const location = useLocation();
  function openAddModal() {
    setEditingTransaction(null);
    setIsModalOpen(true);
  }

  function closeModal() {
    setEditingTransaction(null);
    setIsModalOpen(false);
  }

  function handleEditTransaction(transaction) {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA]">

      <Header onAddTransaction={openAddModal} />

      <AnimatePresence mode="wait">

  <Routes
    location={location}
    key={location.pathname}
  >

    <Route
      path="/"
      element={
        <Dashboard
          onEditTransaction={
            handleEditTransaction
          }
        />
      }
    />

    <Route
      path="/transactions"
      element={
        <Transactions
          onEditTransaction={
            handleEditTransaction
          }
        />
      }
    />

    <Route
      path="/insights"
      element={<Insights />}
    />

  </Routes>

</AnimatePresence>

      {isModalOpen && (
        <AddTransactionModal
          onClose={closeModal}
          editingTransaction={
            editingTransaction
          }
        />
      )}

    </div>
  );
}

export default App;