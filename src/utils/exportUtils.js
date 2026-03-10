/**
 * 📥 Export Utilities
 * Helpers for data export (CSV, JSON, etc.)
 */

/**
 * 📑 Export to CSV
 * @param {Array} data - Array of transaction objects
 * @param {string} filename - Base name for the file
 */
export const exportToCSV = (data, filename = "transactions") => {
    if (!data || data.length === 0) {
        alert("No data to export!");
        return;
    }

    const headers = ["ID", "Date", "Category", "Type", "Amount"];
    const csvContent =
        "\ufeff" + // 💡 UTF-8 BOM for Excel compatibility on Windows
        headers.join(",") +
        "\n" +
        data
            .map((t) =>
                [t.id, t.date, t.category, t.type, t.amount].join(",")
            )
            .join("\n");

    const encodedUri = "data:text/csv;charset=utf-8," + encodeURIComponent(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    
    link.click();
    document.body.removeChild(link);
};
