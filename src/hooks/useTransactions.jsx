import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { useAuth } from "./useAuth";

const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
    const { currentUser } = useAuth();
    const userId = currentUser ? currentUser.id : "guest";

    // 1️⃣ Transactions State
    const [transactions, setTransactions] = useState([]);

    // 2️⃣ Budget State
    const [budget, setBudget] = useState(0);

    // 3️⃣ Load data when user changes
    useEffect(() => {
        const savedTransactions = localStorage.getItem(`transactions_${userId}`);
        const savedBudget = localStorage.getItem(`monthlyBudget_${userId}`);

        const initialTransactions = savedTransactions ? JSON.parse(savedTransactions) : [];
        setTransactions(initialTransactions.map((t) => ({
            ...t,
            id: t.id || crypto.randomUUID(),
            createdAt: t.createdAt || Date.now(),
        })));

        setBudget(savedBudget ? JSON.parse(savedBudget) : 0);
    }, [userId]);

    // 4️⃣ Persistence Side Effects
    useEffect(() => {
        if (userId) {
            localStorage.setItem(`transactions_${userId}`, JSON.stringify(transactions));
        }
    }, [transactions, userId]);

    useEffect(() => {
        if (userId) {
            localStorage.setItem(`monthlyBudget_${userId}`, JSON.stringify(budget));
        }
    }, [budget, userId]);

    // 5️⃣ Actions
    const addTransaction = (transaction) => {
        setTransactions((prev) => [
            ...prev,
            { ...transaction, id: crypto.randomUUID(), createdAt: Date.now() },
        ]);
    };

    const editTransaction = (updatedTransaction) => {
        setTransactions((prev) =>
            prev.map((t) =>
                t.id === updatedTransaction.id ? { ...t, ...updatedTransaction } : t
            )
        );
    };

    const deleteTransaction = (id) => {
        setTransactions((prev) => prev.filter((t) => t.id !== id));
    };

    const resetData = () => {
        setTransactions([]);
        setBudget(0);
        localStorage.removeItem(`transactions_${userId}`);
        localStorage.removeItem(`monthlyBudget_${userId}`);
    };

    const value = {
        transactions,
        budget,
        setBudget,
        addTransaction,
        editTransaction,
        deleteTransaction,
        resetData,
    };

    return (
        <TransactionContext.Provider value={value}>
            {children}
        </TransactionContext.Provider>
    );
};

export const useTransactions = () => {
    const context = useContext(TransactionContext);
    if (!context) {
        throw new Error("useTransactions must be used within a TransactionProvider");
    }
    return context;
};
