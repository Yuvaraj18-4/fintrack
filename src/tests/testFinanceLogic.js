import {
    calculateTotalIncome,
    calculateTotalExpense,
    calculateBalance,
    getCategoryBreakdown,
    normalizeCategory,
    validateTransaction
} from "../services/financeService.js";

// Mock Data
const today = new Date();
const currentMonthStr = today.toISOString().split("T")[0];

const transactions = [
    { id: 1, amount: 1000, type: "income", category: "Salary", date: currentMonthStr },
    { id: 2, amount: 200, type: "expense", category: "Food  ", date: currentMonthStr }, // Needs trim
    { id: 3, amount: 50, type: "expense", category: "uber", date: currentMonthStr }, // Needs normalization
];



// 1. Test Normalization

const cat1 = normalizeCategory("  Food ");
const cat2 = normalizeCategory("Uber");



// 2. Test Validation

const validTx = { amount: 100, category: "Test", date: currentMonthStr };
const invalidTx = { amount: -50, category: "", date: "2099-01-01" }; // Future date

const v1 = validateTransaction(validTx);
const v2 = validateTransaction(invalidTx);




// 3. Test Individual Calculation Functions

const income = calculateTotalIncome(transactions);
const expense = calculateTotalExpense(transactions);
const balance = calculateBalance(transactions);





// 4. Test Category Breakdown

const breakdown = getCategoryBreakdown(transactions, "expense");

const foodItem = breakdown.find(b => b.name === "Food");


const allPassed = income === 1000 && expense === 250 && balance === 750 && breakdown.length === 2;

if (allPassed) {
    console.log("✅ FINANCE LOGIC VERIFICATION: PASSED");
} else {
    console.log("❌ FINANCE LOGIC VERIFICATION: FAILED");
}

