import React, { useMemo, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { calculateSummary } from "../services/financeService";

ChartJS.register(ArcElement, Tooltip, Legend);

function CategoryBreakdown({ transactions, filter = "currentMonth" }) {
    const [type, setType] = useState("expense");

    const summary = useMemo(() => calculateSummary(transactions, filter), [transactions, filter]);
    const categories = type === "expense" ? summary.expenseCategories : summary.incomeCategories;
    const totalAmount = type === "expense" ? summary.expense : summary.income;

    // 🎨 Vibrant Glowing Colors
    const colors = type === "expense" ? [
        "#ff5271", "#8126ff", "#ff9d2e", "#00d285", "#5271ff", "#20e3b2"
    ] : [
        "#00d285", "#20e3b2", "#5271ff", "#8126ff", "#00f2fe", "#ffb800"
    ];

    const chartData = {
        labels: categories.map((c) => c.name),
        datasets: [
            {
                data: categories.map((c) => c.amount),
                backgroundColor: colors,
                borderWidth: 0,
                hoverOffset: 10,
                cutout: '75%',
                borderRadius: 5
            },
        ],
    };

    const chartOptions = {
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(15, 18, 24, 0.95)',
                titleFont: { family: 'Outfit', size: 14, weight: 'bold' },
                bodyFont: { family: 'Plus Jakarta Sans', size: 12 },
                padding: 12,
                cornerRadius: 12,
                displayColors: true,
                borderColor: 'rgba(255,255,255,0.1)',
                borderWidth: 1,
                bodyColor: '#ffffff',
                titleColor: '#ffffff'
            }
        },
        maintainAspectRatio: false,
    };

    if (categories.length === 0) {
        return (
            <div className="glass-card p-4 h-100 d-flex flex-column align-items-center justify-content-center text-center animate-fade-in">
                <div className="mb-3 opacity-20">
                    <span style={{ fontSize: '4rem' }}>📊</span>
                </div>
                <h5 className="text-white fw-bold">No Records Found</h5>
                <p className="text-white-50 small px-3">Start adding transactions to see your financial breakdown here.</p>
                <div className="btn-group glass-panel p-1 mt-3">
                    <button className={`btn btn-xs rounded-pill px-3 py-1 ${type === 'expense' ? 'bg-primary text-white' : 'text-light-dim'}`} onClick={() => setType('expense')}>Expenses</button>
                    <button className={`btn btn-xs rounded-pill px-3 py-1 ${type === 'income' ? 'bg-primary text-white' : 'text-light-dim'}`} onClick={() => setType('income')}>Income</button>
                </div>
            </div>
        );
    }

    return (
        <div className="glass-card p-4 h-100 animate-fade-in shadow-lg">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="text-white fw-bold mb-0">Spending Categories</h5>
                <div className="btn-group glass-panel p-1">
                    <button 
                        className={`btn btn-xs rounded-pill px-3 py-1 ${type === 'expense' ? 'bg-primary text-white' : 'text-light-dim'}`}
                        style={{ fontSize: '0.75rem', transition: '0.3s' }}
                        onClick={() => setType('expense')}
                    >
                        Expenses
                    </button>
                    <button 
                        className={`btn btn-xs rounded-pill px-3 py-1 ${type === 'income' ? 'bg-primary text-white' : 'text-light-dim'}`}
                        style={{ fontSize: '0.75rem', transition: '0.3s' }}
                        onClick={() => setType('income')}
                    >
                        Income
                    </button>
                </div>
            </div>

            <div className="position-relative mb-4" style={{ height: "240px" }}>
                <Doughnut data={chartData} options={chartOptions} />
                <div className="position-absolute top-50 start-50 translate-middle text-center">
                    <div className="text-white-50 small opacity-75">Total</div>
                    <div className="text-white fw-bold fs-4">₹{totalAmount.toLocaleString()}</div>
                </div>
            </div>

            <div className="list-unstyled d-flex flex-column gap-2">
                {categories.slice(0, 5).map((c, i) => (
                    <div key={c.name} className="d-flex align-items-center justify-content-between p-2 rounded-3 hover-bg-white-5" style={{ transition: '0.2s' }}>
                        <div className="d-flex align-items-center gap-2">
                            <div className="rounded-circle" style={{ width: "8px", height: "8px", backgroundColor: colors[i % colors.length], boxShadow: `0 0 10px ${colors[i % colors.length]}88` }}></div>
                            <span className="small text-capitalize text-white">{c.name}</span>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                            <span className="small fw-bold text-white">₹{c.amount.toLocaleString()}</span>
                            <span className="text-white-50" style={{ fontSize: '0.7rem' }}>{c.percentage}%</span>
                        </div>
                    </div>
                ))}
            </div>

            <style>
                {`
                    .btn-xs { padding: 0.25rem 0.5rem; font-size: 0.75rem; border: none; outline: none !important; }
                    .hover-bg-white-5:hover { background: rgba(255,255,255,0.05); transform: translateX(5px); }
                    .text-light-dim { color: #94a3b8 !important; }
                `}
            </style>
        </div>
    );
}

export default CategoryBreakdown;
