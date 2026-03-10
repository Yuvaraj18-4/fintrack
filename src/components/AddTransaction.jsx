import React, { useState, useEffect } from "react";
import { useTransactions } from "../hooks/useTransactions";
import { validateTransaction, normalizeCategory } from "../services/financeService";

function AddTransaction({
  editId,
  setEditId,
}) {
  const { transactions, addTransaction, editTransaction } = useTransactions();

  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const [errors, setErrors] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (editId === null) {
      setDate(new Date().toISOString().split("T")[0]);
      setAmount("");
      setType("income");
      setCategory("");
    } else {
      const transaction = transactions.find((t) => t.id === editId);
      if (transaction) {
        setAmount(transaction.amount);
        setType(transaction.type);
        setCategory(transaction.category);
        setDate(transaction.date);
      }
    }
  }, [editId, transactions]);

  const resetForm = () => {
    setAmount("");
    setType("income");
    setDate(new Date().toISOString().split("T")[0]);
    setCategory("");
    setErrors([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const transactionData = {
      amount: Number(amount),
      type,
      category: normalizeCategory(category),
      date,
    };

    const { isValid, errors: validationErrors } = validateTransaction(transactionData);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    if (editId !== null) {
      editTransaction({ ...transactionData, id: editId });
      setEditId(null);
    } else {
      addTransaction(transactionData);
    }

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
    resetForm();
  };

  const handleCancel = () => {
    setEditId(null);
    resetForm();
  };

  const isFormValid = amount && Number(amount) > 0 && category && date;

  return (
    <form onSubmit={handleSubmit} className="glass-card p-4 mb-4 animate-fade-in">
      <h5 className="fw-bold mb-4">
        {editId !== null ? "Edit Transaction" : "New Transaction"}
      </h5>

      {showSuccess && (
        <div className="alert bg-success bg-opacity-10 text-success border-0 small text-center mb-4 animate-fade-in">
          ✨ Transaction {editId !== null ? "updated" : "added"} successfully!
        </div>
      )}

      {errors.length > 0 && (
        <div className="alert bg-danger bg-opacity-10 text-danger border-0 small mb-4">
          {errors.map((err, i) => <div key={i}>• {err}</div>)}
        </div>
      )}

      <div className="mb-4">
        <label className="text-white small mb-2 d-block px-1 opacity-75">Amount (₹)</label>
        <div className="glass-panel px-3 py-2 d-flex align-items-center">
          <span className="opacity-50 me-2">₹</span>
          <input
            type="number"
            className="bg-transparent border-0 text-white w-100 fw-bold"
            style={{ outline: "none", fontSize: "1.1rem" }}
            placeholder="0.00"
            value={amount}
            onChange={(e) => { setAmount(e.target.value); setErrors([]); }}
            required
            min="1"
          />
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6">
          <label className="text-white small mb-2 d-block px-1 opacity-75">Type</label>
          <div className="glass-panel p-1 d-flex gap-1" style={{ height: '42px' }}>
            <button
              type="button"
              className={`btn btn-sm flex-grow-1 border-0 rounded-3 ${type === 'income' ? 'bg-primary text-white shadow-sm' : 'text-white-50 opacity-50'}`}
              style={{ fontSize: '0.75rem', transition: '0.3s' }}
              onClick={() => setType('income')}
            >
              Income
            </button>
            <button
              type="button"
              className={`btn btn-sm flex-grow-1 border-0 rounded-3 ${type === 'expense' ? 'bg-primary text-white shadow-sm' : 'text-white-50 opacity-50'}`}
              style={{ fontSize: '0.75rem', transition: '0.3s' }}
              onClick={() => setType('expense')}
            >
              Expense
            </button>
          </div>
        </div>
        <div className="col-6">
          <label className="text-white small mb-2 d-block px-1 opacity-75">Date</label>
          <div className="glass-panel px-3 py-2" style={{ height: '42px' }}>
            <input
              type="date"
              className="bg-transparent border-0 text-white w-100 small custom-date-input"
              style={{ outline: "none" }}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              max={new Date().toISOString().split("T")[0]}
            />
          </div>
        </div>
      </div>

      <div className="mb-4">
        <label className="text-muted small mb-2 d-block px-1">Category</label>
        <div className="glass-panel px-3 py-2">
          <input
            type="text"
            className="bg-transparent border-0 text-white w-100"
            style={{ outline: "none", fontSize: "0.9rem" }}
            placeholder="e.g. Food, Rent, Salary"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="d-flex gap-2 pt-2">
        <button
          type="submit"
          className="btn btn-primary flex-grow-1 rounded-pill fw-bold py-2 shadow-glow"
          disabled={!isFormValid}
        >
          {editId !== null ? "Save Changes" : "Confirm"}
        </button>

        {editId !== null && (
          <button
            type="button"
            className="btn glass-panel text-white rounded-pill px-4 py-2"
            onClick={handleCancel}
          >
            Cancel
          </button>
        )}
      </div>

      <style>
        {`
            .shadow-glow { box-shadow: 0 0 15px var(--primary-glow); }
            .custom-date-input::-webkit-calendar-picker-indicator {
                filter: invert(1);
                cursor: pointer;
            }
          `}
      </style>
    </form>
  );
}

export default AddTransaction;
