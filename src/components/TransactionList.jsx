import React from "react";

function TransactionList({
    transactions,
    setEditId,
    deleteTransaction,
}) {
    // 🎨 Category Icons Mapping
    const getIcon = (category) => {
        const cat = category.toLowerCase();
        if (cat.includes("salary") || cat.includes("income")) return "💰";
        if (cat.includes("food") || cat.includes("groceries")) return "🛒";
        if (cat.includes("rent") || cat.includes("housing")) return "🏠";
        if (cat.includes("uber") || cat.includes("transport") || cat.includes("travel")) return "🚗";
        if (cat.includes("spotify") || cat.includes("netflix") || cat.includes("entertainment")) return "🎵";
        if (cat.includes("shopping")) return "🛍️";
        if (cat.includes("utilit")) return "⚡";
        return "📦";
    };

    return (
        <div className="glass-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold mb-0">Recent Transactions</h5>
                <button className="btn btn-sm text-muted opacity-50 p-0 fs-4">•••</button>
            </div>

            {transactions.length === 0 ? (
                <div className="text-center py-5 opacity-50">
                    <p>No transactions found.</p>
                </div>
            ) : (
                <div className="d-flex flex-column gap-3">
                    {transactions.slice(0, 10).map((t) => (
                        <div key={t.id} className="d-flex align-items-center justify-content-between p-2 rounded-4 transaction-row">
                            <div className="d-flex align-items-center gap-3">
                                <div className="icon-container glass-panel d-flex align-items-center justify-content-center fs-5 shadow-sm" style={{ width: "48px", height: "48px", borderRadius: "16px" }}>
                                    {getIcon(t.category)}
                                </div>
                                <div>
                                    <div className="fw-bold">{t.category}</div>
                                    <div className="text-muted small">{new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                                </div>
                            </div>
                            <div className="d-flex align-items-center gap-3">
                                <div className={`fw-bold ${t.type === "income" ? "text-success" : "text-main"}`}>
                                    {t.type === "income" ? "+" : "-"}₹{t.amount.toLocaleString()}
                                </div>
                                <div className="action-buttons d-flex gap-1">
                                    <button className="btn btn-sm text-muted p-1 opacity-50 hover-opacity-100" onClick={() => setEditId(t.id)}>✏️</button>
                                    <button className="btn btn-sm text-muted p-1 opacity-50 hover-opacity-100" onClick={() => deleteTransaction(t.id)}>🗑️</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <style>
                {`
                    .transaction-row {
                        transition: all 0.2s ease;
                        cursor: default;
                    }
                    .transaction-row:hover {
                        background: rgba(255, 255, 255, 0.05);
                    }
                    .text-success {
                        color: var(--success) !important;
                    }
                    .hover-opacity-100:hover {
                        opacity: 1 !important;
                    }
                `}
            </style>
        </div>
    );
}

export default TransactionList;
