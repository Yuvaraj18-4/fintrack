import React from "react";

function BudgetProgress({ spent, budget, setBudget }) {
    const percentage = budget > 0 ? (spent / budget) * 100 : 0;
    const isOverBudget = spent > budget && budget > 0;
    const remaining = budget - spent;

    return (
        <div className={`glass-card p-4 h-100 animate-fade-in d-flex flex-column ${isOverBudget ? 'pulse-red-wave' : ''}`}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold mb-0">Monthly Budget</h5>
                <div className={`rounded-pill px-3 py-1 small fw-bold ${isOverBudget ? 'over-budget-pill' : 'bg-white bg-opacity-10'}`}>
                    {isOverBudget ? '⚠️ Alert: Over Budget' : '🎯 Goal'}
                </div>
            </div>

            <div className="mb-4">
                <h2 className="fw-bold mb-1">₹{budget.toLocaleString()}</h2>
                <div className="d-flex align-items-center gap-2">
                    <span className={`small ${isOverBudget ? 'text-danger' : 'text-success'}`}>
                        {isOverBudget ? '⚠️ Limit Exceeded' : '✨ On Track'}
                    </span>
                    <span className="text-white-50 small">• {percentage.toFixed(0)}% used</span>
                </div>
            </div>

            {/* PROGRESS BAR */}
            <div className={`mb-4 rounded-pill ${isOverBudget ? 'bg-danger' : 'bg-success'} bg-opacity-10`} style={{ height: "12px", overflow: "hidden", border: '1px solid rgba(255,255,255,0.05)' }}>
                <div 
                    className="h-100 rounded-pill" 
                    style={{ 
                        width: `${Math.min(percentage, 100)}%`, 
                        background: isOverBudget ? 'var(--danger)' : 'var(--success)',
                        boxShadow: `0 0 15px ${isOverBudget ? 'var(--danger-glow)' : 'var(--success-glow)'}`,
                        transition: "width 1s cubic-bezier(0.4, 0, 0.2, 1)"
                    }} 
                />
            </div>

            <div className="d-flex justify-content-between mb-4 small">
                <div className="text-muted">Spent: ₹{spent.toLocaleString()}</div>
                <div className="text-muted">Remaining: ₹{Math.max(remaining, 0).toLocaleString()}</div>
            </div>

            {/* QUICK ACTIONS */}
            <div className="mt-auto">
                <label className="text-muted small mb-2 d-block px-1">Adjust Budget</label>
                <div className="glass-panel px-3 py-2 d-flex align-items-center">
                    <span className="opacity-50 me-2">₹</span>
                    <input 
                        type="number" 
                        className="bg-transparent border-0 text-white w-100" 
                        style={{ outline: "none", fontSize: "0.9rem" }}
                        value={budget || ""}
                        onChange={(e) => setBudget(Number(e.target.value))}
                        placeholder="Enter amount..."
                    />
                </div>
            </div>

            <style>
                {`
                    .text-success { color: var(--success) !important; }
                    .text-danger { color: var(--danger) !important; }
                `}
            </style>
        </div>
    );
}

export default BudgetProgress;
