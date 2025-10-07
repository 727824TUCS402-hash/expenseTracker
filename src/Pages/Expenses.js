import React from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

function Expenses({ expenses, addExpense, removeExpense }) {
  return (
    <div className="expenses-page">
      <h2>Add New Expense</h2>
      <ExpenseForm addExpense={addExpense} />
      <h2>Expenses List</h2>
      <ExpenseList expenses={expenses} removeExpense={removeExpense} />
    </div>
  );
}

export default Expenses;
