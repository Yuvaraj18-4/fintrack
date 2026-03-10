import React from "react";
import { useTransactions } from "../hooks/useTransactions";
import { exportToCSV } from "../utils/exportUtils";

function Settings() {
    const { transactions, budget, setBudget, resetData } = useTransactions();

    const handleExport = () => {
        exportToCSV(transactions, "fintrack_backup");
    };

    const handleReset = () => {
        if (window.confirm("Are you sure you want to clear all data? This cannot be undone.")) {
            resetData();
            window.location.reload(); // 🔄 Force a fresh start
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="mb-5">
                <h1 className="fw-bold display-6 mb-1">Account Settings</h1>
                <p className="text-muted">Personalize your experience and manage your financial data.</p>
            </div>

            <div className="row g-4">
                {/* 💰 Budget Configuration */}
                <div className="col-md-6">
                    <div className="glass-card p-4 h-100 d-flex flex-column">
                        <div className="d-flex align-items-center mb-4">
                            <div className="bg-primary bg-opacity-10 rounded-pill p-2 me-3 fs-5">🎯</div>
                            <h5 className="mb-0 fw-bold">Financial Goals</h5>
                        </div>
                        <p className="text-white small mb-4 opacity-75">
                            Set a monthly spending limit to track your progress and stay on top of your financial goals.
                        </p>

                        <div className="mt-auto">
                            <label className="text-white small mb-2 d-block px-1 opacity-75">Monthly Budget Plan</label>
                            <div className="glass-panel px-3 py-2 d-flex align-items-center mb-2">
                                <span className="opacity-50 me-2">₹</span>
                                <input
                                    type="number"
                                    className="bg-transparent border-0 text-white w-100"
                                    style={{ outline: "none", fontSize: "1rem" }}
                                    value={budget === 0 ? "" : budget}
                                    onChange={(e) => setBudget(Number(e.target.value))}
                                    placeholder="0.00"
                                />
                            </div>
                            <div className="text-white-50 small px-1 opacity-75">
                                Current configuration: <strong className="text-white">₹{budget.toLocaleString()}</strong>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 🛠️ Data Management */}
                <div className="col-md-6">
                    <div className="glass-card p-4 h-100 d-flex flex-column">
                        <div className="d-flex align-items-center mb-4">
                            <div className="bg-danger bg-opacity-10 rounded-pill p-2 me-3 fs-5">⚙️</div>
                            <h5 className="mb-0 fw-bold">Data Control</h5>
                        </div>
                        <p className="text-white small mb-4 opacity-75">
                            Your data resides locally on your device. You can download a copy or purge all records here.
                        </p>

                        <div className="d-grid gap-3 mt-auto">
                            <button className="btn btn-outline-primary rounded-pill py-2 fw-bold" onClick={handleExport}>
                                📤 Download Data Backup
                            </button>
                            <button className="btn btn-outline-danger rounded-pill py-2 fw-bold" onClick={handleReset}>
                                🗑️ Purge Local Database
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Settings;
