import React, { useMemo } from "react";
import Summary from "../components/Summary";
import Chart from "../components/Chart";
import BudgetProgress from "../components/BudgetProgress";
import TransactionList from "../components/TransactionList";
import CategoryBreakdown from "../components/CategoryBreakdown";
import { useTransactions } from "../hooks/useTransactions";
import { useAuth } from "../hooks/useAuth";
import { calculateSummary, calculateTrend } from "../services/financeService";

function Dashboard() {
    const { currentUser } = useAuth();
    const { transactions, budget, setBudget } = useTransactions();

    const currentMonthData = useMemo(() => calculateSummary(transactions, "currentMonth"), [transactions]);
    const lastMonthData = useMemo(() => calculateSummary(transactions, "lastMonth"), [transactions]);

    const trends = useMemo(() => ({
        income: calculateTrend(currentMonthData.income, lastMonthData.income),
        expense: calculateTrend(currentMonthData.expense, lastMonthData.expense),
        balance: calculateTrend(currentMonthData.balance, lastMonthData.balance),
    }), [currentMonthData, lastMonthData]);

    const firstName = currentUser?.name.split(" ")[0] || "User";

    return (
        <div className="animate-fade-in">
            {/* 🔍 TOP BAR: Search & User Profile */}
            <header className="d-flex justify-content-between align-items-center mb-5">
                <div className="search-mock glass-panel px-4 py-2 d-flex align-items-center gap-2" style={{ width: "400px" }}>
                    <span className="opacity-50">🔍</span>
                    <input
                        type="text"
                        placeholder="Search your finance..."
                        className="bg-transparent border-0 text-white w-100"
                        style={{ outline: "none", fontSize: "0.95rem" }}
                    />
                </div>
                <div className="d-flex align-items-center gap-3">
                    <button className="btn btn-link text-white opacity-75 p-0">🔔</button>
                    <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold small text-white">{currentUser?.name}</span>
                        <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center text-white fw-bold" style={{ width: "32px", height: "32px", fontSize: "0.8rem" }}>
                            {currentUser?.name.charAt(0)}
                        </div>
                    </div>
                </div>
            </header>

            {/* 👋 GREETING */}
            <div className="mb-5">
                <h1 className="fw-bold display-6 mb-1 text-white">Good Morning, {firstName}.</h1>
                <p className="text-muted">Here is what's happening with your money today.</p>
            </div>

            {/* 📊 SUMMARY VIBRANT CARDS */}
            <div className="mb-5">
                <Summary
                    income={currentMonthData.income}
                    expense={currentMonthData.expense}
                    balance={currentMonthData.balance}
                    trends={trends}
                />
            </div>

            <div className="row g-4">
                {/* 📈 MAIN TREND & PROGRESS */}
                <div className="col-lg-8">
                    <div className="glass-card p-4 h-100 d-flex flex-column">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <div>
                                <h5 className="fw-bold mb-1">Income vs Expense</h5>
                                <p className="text-muted small mb-0">Monthly cash flow trend</p>
                            </div>
                            <button className="btn btn-sm glass-panel text-white rounded-pill px-3">Monthly</button>
                        </div>
                        <div className="flex-grow-1">
                            <Chart income={currentMonthData.income} expense={currentMonthData.expense} />
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    <BudgetProgress
                        spent={currentMonthData.expense}
                        budget={budget}
                        setBudget={setBudget}
                    />
                </div>

                {/* 📝 RECENT TRANSACTIONS & CATEGORIES */}
                <div className="col-lg-7">
                    <TransactionList
                        transactions={transactions}
                        setEditId={() => { }}
                        deleteTransaction={() => { }}
                    />
                </div>

                <div className="col-lg-5">
                    <CategoryBreakdown transactions={transactions} filter="currentMonth" />
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
