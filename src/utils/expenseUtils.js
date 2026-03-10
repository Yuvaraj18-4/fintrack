// 📅 Group transactions by Month (for list view)
export const groupTransactionsByMonth = (transactions) => {
    return transactions.reduce((acc, t) => {
        const date = new Date(t.date);
        const monthYear = date.toLocaleString("default", {
            month: "long",
            year: "numeric",
        });

        if (!acc[monthYear]) {
            acc[monthYear] = [];
        }
        acc[monthYear].push(t);
        return acc;
    }, {});
};
