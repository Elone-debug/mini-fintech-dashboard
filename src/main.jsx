import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import App from "./App";

import { TransactionProvider } from "./context/TransactionContext";
import ScrollToTop from "./components/layout/ScrollToTop";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>

  <ScrollToTop />

  <TransactionProvider>
    <App />
  </TransactionProvider>

</BrowserRouter>
);