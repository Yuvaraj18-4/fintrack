/**
 * 📅 Date Utility Functions
 * Central source of truth for date manipulation.
 */

export const getTodayDate = () => {
    return new Date().toISOString().split("T")[0];
};

export const getCurrentMonthName = () => {
    return new Date().toLocaleString("default", { month: "long" });
};

export const isFutureDate = (dateString) => {
    // robust way to get local YYYY-MM-DD
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const todayStr = `${year}-${month}-${day}`;

    return dateString > todayStr;
};

export const isInCurrentMonth = (dateString) => {
    const today = new Date();
    const date = new Date(dateString);
    return (
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
    );
};

export const isInLastMonth = (dateString) => {
    const today = new Date();
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const date = new Date(dateString);
    return (
        date.getMonth() === lastMonth.getMonth() &&
        date.getFullYear() === lastMonth.getFullYear()
    );
};
