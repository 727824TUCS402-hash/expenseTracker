import React from "react";

function ExpenseList({ expenses, removeExpense }) {
  if (expenses.length === 0) return <p>No expenses added yet!</p>;

  return (
    <ul className="expense-list">
      {expenses.map((item) => (
        <li key={item.id}>
          {item.name} - ₹{item.amount}
          <button onClick={() => removeExpense(item.id)}>Remove</button>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;
