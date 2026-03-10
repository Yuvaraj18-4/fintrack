# 💰 FinTrack — Personal Finance Tracker

A modern **React-based Personal Finance Management Application** that helps users track income and expenses, analyze spending patterns, and monitor their financial health through interactive analytics and budgeting tools.

This project demonstrates **clean React architecture, custom hooks, service-layer logic, reusable utilities, and financial data visualization**.

---

## 🚀 Features

### Transaction Management
- Add new **income or expense transactions**
- Edit existing transactions
- Delete transactions
- Real-time updates across the application

### Financial Overview Dashboard
- **Total Income**
- **Total Expenses**
- **Current Balance**
- Visual financial summary

### Category-Based Expense Analytics
- Automatically groups expenses by category
- Displays spending distribution
- Helps identify major spending areas

### Charts & Data Visualization
- Interactive charts for financial insights
- Expense category breakdown
- Visual representation of spending behavior

### Date Range Filtering
- Filter transactions by **custom date ranges**
- Combine with search and sorting
- Enables focused financial analysis

### Monthly Budget Tracking
- Set a **monthly spending budget**
- Visual progress indicator
- Warning system when approaching or exceeding budget

### CSV Export
- Export transaction data to **CSV**
- Useful for financial reports or backups

### Authentication & Protected Routes
- Login system
- Protected pages to prevent unauthorized access

### Persistent Storage
- Transactions stored using **LocalStorage**
- Data remains after page refresh

---

## 🧠 Project Goals

The goal of this project was to build a **real-world finance tracking application** while practicing:

- React component architecture
- Custom React hooks
- Service-layer separation
- Data aggregation
- Financial analytics
- UI state management
- Writing clean and maintainable code

---

## 🏗️ Project Architecture

The project follows a **layered architecture** to maintain separation of concerns.
src
├── components # Reusable UI components
├── pages # Application views
├── hooks # Custom React hooks
├── services # Business logic & calculations
├── utils # Helper functions
├── tests # Unit tests
├── assets # Images / icons
└── App.js


---

## 📦 Core Modules

### Components Layer
Handles **UI rendering and user interaction**.

Examples:

- `AddTransaction`
- `TransactionList`
- `TransactionItem`
- `BudgetProgress`
- `Chart`
- `CategoryBreakdown`
- `DashboardSummary`

---

### Hooks Layer

Manages **application state and transaction operations**.

Example:
useTransactions.js

Responsibilities:

- Managing transaction state
- CRUD operations
- Syncing with LocalStorage
- Providing reusable logic to components

---

### Services Layer

Handles **financial and business logic**.

Examples:

- Calculating total income
- Calculating total expenses
- Budget calculations
- Category analytics

This keeps **business logic separate from UI components**.

---

### Utilities Layer

Reusable helper functions such as:

- Date formatting
- CSV generation
- Data filtering
- Sorting helpers

---

## 📊 Application Workflow

1. User logs into the application  
2. User adds income or expense transactions  
3. Transactions are stored in **LocalStorage**  
4. Dashboard calculates:

- Total income
- Total expenses
- Balance
- Category distribution

5. Charts visualize financial data for insights

---

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3

### Data Visualization
- Chart.js / Recharts

### State Management
- React Hooks

### Storage
- LocalStorage API

### Development Tools
- Git
- GitHub
- VS Code

---

## ⚙️ Installation & Setup

Clone the repository:

```bash
git clone https://github.com/Yuvaraj18-4/fintrack.git

Navigate to the project folder:

cd fintrack

Install dependencies:

npm install

Run the development server:

npm run dev

Open in your browser:

http://localhost:5173
📁 Example Transaction Data

Example structure used in the application:

{
  id: "12345",
  title: "Groceries",
  amount: 500,
  type: "expense",
  category: "Food",
  date: "2026-03-10"
}
📤 CSV Export

Users can export transaction data to CSV which can be used for:

Personal finance reports

Backup storage

Analysis in Excel or Google Sheets

🔒 Security

Basic authentication for protected pages

Route protection using React Router

Local data storage without external APIs

🧪 Testing

The project includes testing for core logic such as:

Transaction calculations

Budget validation

Category aggregation

📈 Future Improvements

Possible enhancements:

Backend integration (Node.js / Firebase)

Cloud database storage

AI-powered spending insights

Expense prediction using machine learning

Mobile responsiveness improvements

Dark mode support

Multi-user accounts

🤝 Contribution

Contributions are welcome!

Steps to contribute:

Fork the repository

Create a new branch

git checkout -b feature-name

Commit your changes

git commit -m "Added new feature"

Push to the branch

git push origin feature-name

Open a Pull Request

📜 License

This project is licensed under the MIT License.

👨‍💻 Author

Yuvaraj L

2nd Year Student
Frontend Developer | React Enthusiast
