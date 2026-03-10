import { isInCurrentMonth, isInLastMonth, isFutureDate } from "../utils/dateUtils.js";

/**
 * 🏦 Finance Service
 * Single source of truth for all finance calculations and logic.
 * 
 * Future Extensibility:
 * - Multi-currency support: Add a `currency` field to transactions and a conversion helper here.
 * - Recurring transactions: Add a `recurrence` field (e.g., 'monthly') and logic to generate instances.
 * - User accounts: Pass `userId` to filter functions.
 */

// ==========================================
// 1. Calculations & Filtering (The "Brain")
// ==========================================

/**
 * 🔍 Filter Transactions
 * Encapsulates search, type, and date range logic.
 */
export const filterTransactions = (transactions, {
    type = "all",
    searchTerm = "",
    fromDate = "",
    toDate = ""
} = {}) => {
    if (!Array.isArray(transactions)) return [];

    return transactions.filter((t) => {
        // 1️⃣ Type Filter
        if (type !== "all" && t.type !== type) return false;

        // 2️⃣ Search Filter
        if (searchTerm && searchTerm.trim() !== "") {
            const searchLower = searchTerm.trim().toLowerCase();
            const categoryMatch = (t.category || "").toLowerCase().includes(searchLower);
            const amountMatch = (t.amount || 0).toString().includes(searchLower);
            const typeMatch = (t.type || "").toLowerCase().includes(searchLower);

            if (!categoryMatch && !amountMatch && !typeMatch) return false;
        }

        // 3️⃣ Date Range Filter (Robust string comparison)
        if (fromDate && t.date < fromDate) return false;
        if (toDate && t.date > toDate) return false;

        return true;
    });
};

/**
 * 📈 Calculate Trend
 * Returns percentage change between two values.
 */
export const calculateTrend = (current, previous) => {
    if (!previous || previous === 0) return 0;
    return Math.round(((current - previous) / previous) * 100);
};

/**
 * 📈 Calculate Total Income
 */
export const calculateTotalIncome = (transactions) => {
    if (!Array.isArray(transactions)) return 0;
    return transactions
        .filter((t) => t.type === "income")
        .reduce((sum, t) => sum + Number(t.amount || 0), 0);
};

/**
 * 💸 Calculate Total Expense
 */
export const calculateTotalExpense = (transactions) => {
    if (!Array.isArray(transactions)) return 0;
    return transactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + Number(t.amount || 0), 0);
};

/**
 * ⚖️ Calculate Balance
 */
export const calculateBalance = (transactions) => {
    return calculateTotalIncome(transactions) - calculateTotalExpense(transactions);
};

/**
 * 📊 Get Category Breakdown
 */
export const getCategoryBreakdown = (transactions, type = "expense") => {
    if (!Array.isArray(transactions)) return [];

    const filtered = transactions.filter(t => t.type === type);
    const total = filtered.reduce((sum, t) => sum + Number(t.amount || 0), 0);

    const categoriesMap = filtered.reduce((acc, t) => {
        const cat = normalizeCategory(t.category);
        acc[cat] = (acc[cat] || 0) + Number(t.amount);
        return acc;
    }, {});

    return Object.entries(categoriesMap)
        .map(([name, amount]) => ({
            name: name.charAt(0).toUpperCase() + name.slice(1),
            amount,
            percentage: total === 0 ? 0 : ((amount / total) * 100).toFixed(1),
        }))
        .sort((a, b) => b.amount - a.amount);
};

/**
 * 📅 Get Monthly Expenses (for charts/trends)
 */
export const getMonthlyExpenses = (transactions) => {
    if (!Array.isArray(transactions)) return [];

    const monthlyData = transactions
        .filter(t => t.type === "expense")
        .reduce((acc, t) => {
            const date = new Date(t.date);
            const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            acc[key] = (acc[key] || 0) + Number(t.amount);
            return acc;
        }, {});

    return Object.entries(monthlyData)
        .map(([month, amount]) => ({ month, amount }))
        .sort((a, b) => a.month.localeCompare(b.month));
};

export const calculateSummary = (transactions, filter = "currentMonth") => {
    if (!Array.isArray(transactions)) {
        return {
            income: 0, expense: 0, balance: 0,
            expenseCategories: [], incomeCategories: [],
            transactionCount: 0
        };
    }

    // 1. Determine constraints
    let filtered;
    if (typeof filter === "string") {
        filtered = transactions.filter((t) => {
            if (filter === "currentMonth") return isInCurrentMonth(t.date);
            if (filter === "lastMonth") return isInLastMonth(t.date);
            return true;
        });
    } else if (typeof filter === "object") {
        // Support { fromDate, toDate, searchTerm, type }
        filtered = filterTransactions(transactions, filter);
    } else {
        filtered = transactions;
    }

    const income = calculateTotalIncome(filtered);
    const expense = calculateTotalExpense(filtered);
    const balance = income - expense;

    // Calculate trends vs previous period if applicable
    let previousTotals = { income: 0, expense: 0, balance: 0 };
    if (filter === "currentMonth") {
        const lastMonth = transactions.filter(t => isInLastMonth(t.date));
        previousTotals = {
            income: calculateTotalIncome(lastMonth),
            expense: calculateTotalExpense(lastMonth),
            balance: calculateBalance(lastMonth)
        };
    }

    const trends = {
        income: calculateTrend(income, previousTotals.income),
        expense: calculateTrend(expense, previousTotals.expense),
        balance: calculateTrend(balance, previousTotals.balance)
    };

    const expenseCategories = getCategoryBreakdown(filtered, "expense");
    const incomeCategories = getCategoryBreakdown(filtered, "income");

    return {
        income,
        expense,
        balance,
        trends,
        expenseCategories,
        incomeCategories,
        categories: expenseCategories,
        transactionCount: filtered.length,
        biggestExpense: expenseCategories[0] || null,
        biggestIncome: incomeCategories[0] || null,
    };
};

// ==========================================
// 2. Data Normalization (Garbage In -> Gold Out)
// ==========================================

export const normalizeCategory = (categoryInput) => {
    if (!categoryInput) return "uncategorized";

    const trimmed = categoryInput.trim().toLowerCase();

    // 🗺️ Alias Map: Combine similar intent into one bucket
    const aliases = {
        // Food
        "foods": "food",
        "foof": "food",
        "eating out": "food",
        "restaurants": "food",
        "groceries": "food",
        // Transport
        "transport": "transportation",
        "taxi": "transportation",
        "cabs": "transportation",
        "uber": "transportation",
        "fuel": "transportation",
        "gas": "transportation",
        // Housing
        "rent": "housing",
        "house": "housing",
        "mortgage": "housing",
        // Utilities
        "electricity": "utilities",
        "water": "utilities",
        "internet": "utilities",
        "phone": "utilities",
        // Entertainment
        "movies": "entertainment",
        "games": "entertainment",
        "netflix": "entertainment",
    };

    return aliases[trimmed] || trimmed;
};

// ==========================================
// 3. Defensive Validation (Stop bad data at the gate)
// ==========================================

export const validateTransaction = (transaction) => {
    const errors = [];

    // Amount Check
    if (!transaction.amount || isNaN(Number(transaction.amount)) || Number(transaction.amount) <= 0) {
        errors.push("Amount must be a positive number.");
    }

    // Category Check
    if (!transaction.category || transaction.category.trim() === "") {
        errors.push("Category is required.");
    }

    // Date Check
    if (!transaction.date) {
        errors.push("Date is required.");
    } else if (isFutureDate(transaction.date)) {
        errors.push("Date cannot be in the future.");
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
};
