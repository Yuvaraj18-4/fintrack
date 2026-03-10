import React, { useState } from "react";
import CategoryBreakdown from "../components/CategoryBreakdown";
import { useTransactions } from "../hooks/useTransactions";

function Analytics() {
    const { transactions } = useTransactions();
    const [filter, setFilter] = useState("currentMonth");

    return (
        <div className="animate-fade-in pb-5">
            <div className="d-flex justify-content-between align-items-end mb-5">
                <div>
                    <div className="d-flex align-items-center gap-2 mb-2 text-primary">
                        <div className="glass-panel p-2 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', fontSize: '1rem' }}>📊</div>
                        <span className="text-uppercase fw-bold small letter-spacing-1">Insights</span>
                    </div>
                    <h1 className="fw-bold display-6 mb-1 text-white">Financial Analytics</h1>
                    <p className="text-muted mb-0">Deep dive into your spending and income distribution.</p>
                </div>

                <div className="glass-panel p-1">
                    <select
                        className="form-select bg-transparent border-0 text-white shadow-none cursor-pointer"
                        style={{ width: "160px", outline: 'none' }}
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="currentMonth" className="bg-dark">📅 This Month</option>
                        <option value="lastMonth" className="bg-dark">⏮️ Last Month</option>
                        <option value="all" className="bg-dark">♾️ All Time</option>
                    </select>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-lg-8">
                    <CategoryBreakdown transactions={transactions} filter={filter} />
                </div>
                
                <div className="col-lg-4">
                    <div className="glass-card p-4 h-100 d-flex flex-column">
                        <h6 className="text-white fw-bold mb-4 opacity-75">Analysis Tips</h6>
                        <ul className="list-unstyled text-white-50 small d-flex flex-column gap-3 mb-0">
                            <li className="d-flex gap-2">
                                <span className="text-primary">💡</span>
                                <span className="text-white-50">Switch between <strong className="text-white">Expenses</strong> and <strong className="text-white">Income</strong> using the toggle inside the chart card.</span>
                            </li>
                            <li className="d-flex gap-2">
                                <span className="text-success">📅</span>
                                <span className="text-white-50">Use the date filter above to compare monthly performance.</span>
                            </li>
                            <li className="d-flex gap-2">
                                <span className="text-warning">✨</span>
                                <span className="text-white-50">Gaps in data? Add more transactions in the <strong className="text-white">Transactions</strong> tab to see live updates.</span>
                            </li>
                        </ul>
                        
                        <div className="mt-auto pt-4 text-center opacity-20">
                            <div className="display-4">💎</div>
                        </div>
                    </div>
                </div>
            </div>

            <style>
                {`
                    .letter-spacing-1 { letter-spacing: 1px; }
                    .cursor-pointer { cursor: pointer; }
                `}
            </style>
        </div>
    );
}

export default Analytics;
