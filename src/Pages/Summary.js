import React from "react";

function Summary({ expenses }) {
  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);

  return (
    <div className="summary-page">
      <h2>Expense Summary</h2>
      <p className="total">Total Spending: ₹{total}</p>
      {expenses.length === 0 ? (
        <p>No expenses added yet!</p>
      ) : (
        <ul>
          {expenses.map((item) => (
            <li key={item.id}>
              {item.name} - ₹{item.amount}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Summary;
