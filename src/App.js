import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import "./App.css";
import Summary from "./Pages/Summary";
import Expenses from "./Pages/Expenses";
import Home from "./Pages/Home";

function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    setExpenses([...expenses, { ...expense, id: Date.now() }]);
  };

  const removeExpense = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route
          path="/expenses"
          element={<Expenses expenses={expenses} addExpense={addExpense} removeExpense={removeExpense} />}
        />
        <Route path="/summary" element={<Summary expenses={expenses} />} />
      </Routes>
    </div>
  );
}

export default App;
