import React from "react";

function FilterBar({
    searchTerm,
    setSearchTerm,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    sortBy,
    setSortBy,
    type,
    setType,
    onClear,
}) {
    return (
        <div className="glass-panel p-3 mb-4 animate-fade-in shadow-sm">
            <div className="row g-3 align-items-end">
                {/* SEARCH */}
                <div className="col-lg-3 col-md-6">
                    <label className="text-white small mb-2 d-block px-1 opacity-75">🔍 Search</label>
                    <div className="glass-panel px-3 py-1 d-flex align-items-center">
                        <input
                            type="text"
                            className="bg-transparent border-0 text-white w-100"
                            style={{ outline: "none", fontSize: "0.9rem" }}
                            placeholder="Transaction, amount..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* DATE RANGE */}
                <div className="col-lg-4 col-md-6">
                    <label className="text-white small mb-2 d-block px-1 opacity-75">📅 Date Range</label>
                    <div className="d-flex gap-2">
                        <div className="glass-panel px-2 py-1 flex-grow-1">
                            <input
                                type="date"
                                className="bg-transparent border-0 text-white w-100 small custom-date-input"
                                style={{ outline: "none" }}
                                value={fromDate}
                                onChange={(e) => setFromDate(e.target.value)}
                            />
                        </div>
                        <div className="glass-panel px-2 py-1 flex-grow-1">
                            <input
                                type="date"
                                className="bg-transparent border-0 text-white w-100 small custom-date-input"
                                style={{ outline: "none" }}
                                value={toDate}
                                onChange={(e) => setToDate(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* SORT */}
                <div className="col-lg-2 col-md-6">
                    <label className="text-white small mb-2 d-block px-1 opacity-75">🔃 Sort</label>
                    <div className="glass-panel px-2 py-1">
                        <select
                            className="bg-transparent border-0 text-white w-100 small"
                            style={{ outline: "none" }}
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="date" className="bg-dark">Newest</option>
                            <option value="amountHigh" className="bg-dark">Highest</option>
                            <option value="amountLow" className="bg-dark">Lowest</option>
                        </select>
                    </div>
                </div>

                {/* TYPE TOGGLE */}
                <div className="col-lg-3 col-md-6">
                    <div className="d-flex justify-content-between align-items-center mb-2 px-1">
                        <label className="text-white small mb-0 opacity-75">🏷️ Type</label>
                        <button className="btn btn-link p-0 text-white-50 small text-decoration-none hover-white" onClick={onClear}>Reset</button>
                    </div>
                    <div className="glass-panel p-1 d-flex gap-1">
                        {['all', 'income', 'expense'].map((t) => (
                            <button
                                key={t}
                                className={`btn btn-sm rounded-3 border-0 flex-grow-1 text-capitalize ${type === t ? 'bg-primary text-white shadow-sm' : 'text-white-50 opacity-50'}`}
                                style={{ fontSize: '0.75rem', transition: '0.3s' }}
                                onClick={() => setType(t)}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <style>
                {`
                    .custom-date-input::-webkit-calendar-picker-indicator {
                        filter: invert(1);
                        cursor: pointer;
                    }
                `}
            </style>
        </div>
    );
}

export default FilterBar;
