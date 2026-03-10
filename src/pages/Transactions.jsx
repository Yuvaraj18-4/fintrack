import React, { useState, useMemo } from "react";
import AddTransaction from "../components/AddTransaction";
import TransactionList from "../components/TransactionList";
import FilterBar from "../components/FilterBar";
import Summary from "../components/Summary";
import { useTransactions } from "../hooks/useTransactions";
import { filterTransactions, calculateSummary, calculateTrend } from "../services/financeService";
import { exportToCSV } from "../utils/exportUtils";

function Transactions() {
    const {
        transactions,
        addTransaction,
        editTransaction,
        deleteTransaction
    } = useTransactions();

    const [searchTerm, setSearchTerm] = useState("");
    const [type, setType] = useState("all");
    const [sortBy, setSortBy] = useState("date");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [editId, setEditId] = useState(null);

    const filteredTransactions = useMemo(() => {
        const filtered = filterTransactions(transactions, {
            type,
            searchTerm,
            fromDate,
            toDate,
        });

        return filtered.sort((a, b) => {
            if (sortBy === "date") {
                if (b.date !== a.date) return b.date.localeCompare(a.date);
                return (b.createdAt || 0) - (a.createdAt || 0);
            } else if (sortBy === "amountHigh") {
                return Number(b.amount) - Number(a.amount);
            } else if (sortBy === "amountLow") {
                return Number(a.amount) - Number(b.amount);
            }
            return 0;
        });
    }, [transactions, type, searchTerm, fromDate, toDate, sortBy]);

    const totals = useMemo(() => calculateSummary(filteredTransactions, "all"), [filteredTransactions]);
    const trends = useMemo(() => totals.trends, [totals]);

    return (
        <div className="animate-fade-in">
            <div className="mb-5">
                <h1 className="fw-bold display-6 mb-1">Transaction History</h1>
                <p className="text-muted">Manage and monitor all your financial activities in one place.</p>
            </div>

            <div className="mb-5">
                <Summary
                    income={totals.income}
                    expense={totals.expense}
                    balance={totals.balance}
                    trends={trends}
                />
            </div>

            <div className="row g-4">
                {/* 📝 LEFT: Management */}
                <div className="col-lg-4">
                    <div className="sticky-top" style={{ top: "20px", zIndex: 10 }}>
                        <AddTransaction
                            transactions={transactions}
                            editId={editId}
                            setEditId={setEditId}
                        />

                        {/* EXPORT CARD */}
                        <div className="glass-card p-4">
                            <h6 className="fw-bold mb-3 small text-uppercase opacity-50">Data Actions</h6>
                            <p className="text-muted small mb-4">Export your current filtered view as a CSV file for external reporting.</p>
                            <button
                                className="btn btn-outline-primary rounded-pill w-100 py-2 fw-bold"
                                onClick={() => exportToCSV(filteredTransactions, "fintrack_export")}
                                disabled={filteredTransactions.length === 0}
                            >
                                📥 Export Dataset
                            </button>
                        </div>
                    </div>
                </div>

                {/* 📋 RIGHT: List & Filters */}
                <div className="col-lg-8">
                    <FilterBar
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        type={type}
                        setType={setType}
                        fromDate={fromDate}
                        setFromDate={setFromDate}
                        toDate={toDate}
                        setToDate={setToDate}
                        sortBy={sortBy}
                        setSortBy={setSortBy}
                        onClear={() => {
                            setSearchTerm("");
                            setType("all");
                            setFromDate("");
                            setToDate("");
                            setSortBy("date");
                        }}
                    />

                    <div className="glass-card" style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}>
                        <TransactionList
                            transactions={filteredTransactions}
                            deleteTransaction={deleteTransaction}
                            setEditId={setEditId}
                        />

                        {transactions.length > filteredTransactions.length && (
                            <div className="text-center p-4">
                                <span className="glass-panel px-3 py-1 rounded-pill text-muted small">
                                    Displaying {filteredTransactions.length} of {transactions.length} matches
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Transactions;
