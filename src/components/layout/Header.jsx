import {
  Home,
  List,
  Lightbulb,
  Plus,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Header({ onAddTransaction }) {
  return (
    <header className="bg-white border-b border-gray-200 px-8 py-3 flex items-center">

      {/* Logo */}

      <div className="flex items-center gap-3">

        <div className="w-11 h-11 rounded-full bg-green-600 flex items-center justify-center">
          <div className="w-5 h-5 rounded-full bg-white"></div>
        </div>

        <div>
          <h1 className="text-xl font-bold">
            FinTrack
          </h1>

          <p className="text-sm text-gray-500">
            Personal Finance
          </p>
        </div>

      </div>

      {/* Navigation */}

      <nav className="ml-auto flex items-center gap-10 mr-10">

        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-2 pb-1 transition-all duration-300 ${
              isActive
                ? "text-green-600 font-semibold border-b-2 border-green-600"
                : "text-gray-500 hover:text-green-600"
            }`
          }
        >
          <Home size={18} />
          Overview
        </NavLink>

        <NavLink
          to="/transactions"
          className={({ isActive }) =>
            `flex items-center gap-2 pb-1 transition-all duration-300 ${
              isActive
                ? "text-green-600 font-semibold border-b-2 border-green-600"
                : "text-gray-500 hover:text-green-600"
            }`
          }
        >
          <List size={18} />
          Transactions
        </NavLink>

        <NavLink
          to="/insights"
          className={({ isActive }) =>
            `flex items-center gap-2 pb-1 transition-all duration-300 ${
              isActive
                ? "text-green-600 font-semibold border-b-2 border-green-600"
                : "text-gray-500 hover:text-green-600"
            }`
          }
        >
          <Lightbulb size={18} />
          Insights
        </NavLink>

      </nav>

      {/* Add Transaction Button */}

      <button
        onClick={onAddTransaction}
        className="bg-green-600 text-white px-5 py-3 rounded-xl flex items-center gap-2 font-medium hover:bg-green-700 transition-all duration-300 hover:scale-105"
      >
        <Plus size={18} />
        Add Transaction
      </button>

    </header>
  );
}

export default Header;