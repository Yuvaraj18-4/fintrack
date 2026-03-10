import React from "react";

function Summary({ income, expense, balance, trends }) {
  const cardData = [
    {
      title: "Income",
      amount: income,
      trend: trends?.income,
      icon: "📈",
      color: "var(--success)",
      id: "summary-income"
    },
    {
      title: "Expense",
      amount: expense,
      trend: trends?.expense,
      icon: "📉",
      color: "var(--danger)",
      inverse: true,
      id: "summary-expense"
    },
    {
      title: "Balance",
      amount: balance,
      trend: trends?.balance,
      icon: "💰",
      color: "var(--primary)",
      id: "summary-balance"
    }
  ];

  const renderTrend = (value, isInverse = false) => {
    if (!value && value !== 0) return <small className="text-muted opacity-50">--</small>;
    const isPositive = value > 0;
    const colorClass = (isPositive && !isInverse) || (!isPositive && isInverse) ? "text-success" : "text-danger";
    const arrow = isPositive ? "↑" : "↓";
    return (
      <div className={`small fw-bold ${colorClass} animate-fade-in`}>
        {arrow} {Math.abs(value)}% 
        <span className="text-muted fw-normal ms-1 opacity-50">vs last period</span>
      </div>
    );
  };

  return (
    <div className="row g-4 mb-4">
      {cardData.map((card) => (
        <div key={card.title} className="col-12 col-md-4">
          <div 
            id={card.id}
            className="glass-card p-4 h-100 d-flex flex-column justify-content-between position-relative overflow-hidden cursor-pointer"
            style={{ transition: '0.3s' }}
          >
            <div className="d-flex justify-content-between align-items-start mb-3">
              <div>
                <h6 className="text-white text-uppercase small fw-bold mb-1 opacity-50" style={{ letterSpacing: '1px' }}>{card.title}</h6>
                <h2 className="text-white fw-bold mb-0">₹{card.amount.toLocaleString()}</h2>
              </div>
              <div className="fs-3 glass-panel p-2 d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                {card.icon}
              </div>
            </div>
            
            <div className="mt-auto">
              {renderTrend(card.trend, card.inverse)}
            </div>

            {/* Decorative Glow */}
            <div 
              className="position-absolute" 
              style={{ 
                top: '-20px', 
                right: '-20px', 
                width: '100px', 
                height: '100px', 
                background: card.color, 
                filter: 'blur(60px)', 
                opacity: '0.1',
                pointerEvents: 'none'
              }}
            ></div>
          </div>
        </div>
      ))}
      <style>
          {`
            .cursor-pointer { cursor: pointer; }
            .glass-card:hover { transform: translateY(-8px); border-color: rgba(255,255,255,0.15) !important; }
          `}
      </style>
    </div>
  );
}

export default Summary;
