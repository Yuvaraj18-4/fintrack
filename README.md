💰 Finance Tracker

A modern React-based Personal Finance Management Application that helps users track income and expenses, analyze spending patterns, and monitor their financial health through interactive analytics and budgeting tools.

This project demonstrates clean React architecture, custom hooks, service-layer logic, reusable utilities, and financial data visualization.

🚀 Features
Transaction Management

Add new income or expense transactions

Edit existing transactions

Delete transactions

Real-time updates across the application

Financial Overview Dashboard

Total Income

Total Expenses

Current Balance

Visual financial summary

Category-Based Expense Analytics

Automatic grouping of expenses by category

Spending distribution insights

Helps identify major spending areas

Charts & Data Visualization

Interactive charts for financial insights

Expense category breakdown

Clear visual representation of spending behavior

Date Range Filtering

Filter transactions by custom date ranges

Combine with search and sorting

Enables focused financial analysis

Monthly Budget Tracking

Set a monthly spending budget

Visual progress indicator

Warning system when approaching or exceeding budget

CSV Export

Export transactions to CSV format

Useful for financial reports or backups

Authentication & Protected Routes

Login authentication system

Protected routes to prevent unauthorized access

Persistent Storage

Transactions stored using LocalStorage

Data remains after page refresh

🧠 Project Goals

The goal of this project was to build a real-world finance tracking application while practicing:

React component architecture

Custom React hooks

Separation of business logic using services

Data aggregation and analytics

Financial data visualization

State management

Writing clean and maintainable code

🏗️ Project Architecture

The project follows a layered architecture to maintain separation of concerns.

src
 ├── components      # Reusable UI components
 ├── pages           # Application pages/views
 ├── hooks           # Custom React hooks
 ├── services        # Business logic & calculations
 ├── utils           # Helper functions
 ├── tests           # Unit tests
 ├── assets          # Images/icons
 └── App.js
📦 Core Modules
Components Layer

Responsible for UI rendering and user interaction.

Examples:

AddTransaction

TransactionList

TransactionItem

BudgetProgress

Chart

CategoryBreakdown

DashboardSummary

Hooks Layer

Manages application state and transaction operations.

Example:

useTransactions.js

Responsibilities:

Managing transaction state

CRUD operations

Syncing transactions with LocalStorage

Providing reusable state logic to components

Services Layer

Handles financial and business logic.

Examples:

Calculating total income

Calculating total expenses

Budget calculations

Category analytics

This keeps business logic separate from UI components.

Utilities Layer

Contains reusable helper functions such as:

Date formatting

CSV generation

Data filtering

Sorting helpers

📊 Application Workflow

1️⃣ User logs into the application
2️⃣ User adds income or expense transactions
3️⃣ Transactions are stored in LocalStorage
4️⃣ Dashboard calculates:

Total income

Total expenses

Balance

Category distribution

5️⃣ Charts visualize financial data for better insights

🛠️ Tech Stack
Frontend

React.js

JavaScript (ES6+)

HTML5

CSS3

Data Visualization

Chart.js / Recharts (depending on your implementation)

State Management

React Hooks

Storage

LocalStorage API

Development Tools

Git

GitHub

VS Code

⚙️ Installation & Setup

Clone the repository:

git clone https://github.com/your-username/finance-tracker.git

Navigate into the project folder:

cd finance-tracker

Install dependencies:

npm install

Start the development server:

npm start

Open your browser and visit:

http://localhost:3000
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
📤 CSV Export Example

Users can export their transaction data to CSV for:

Personal finance reports

Backup storage

External analysis in Excel / Google Sheets

🔒 Security Considerations

Basic authentication for protected pages

Route protection using React Router

Local data storage without external APIs

🧪 Testing

The project includes basic testing for business logic and utilities.

Example test targets:

Transaction calculations

Budget logic

Category aggregation

📈 Future Improvements

Possible future enhancements:

Backend integration (Node.js / Firebase)

Cloud database storage

AI-powered spending insights

Expense prediction using machine learning

Mobile responsive improvements

Dark mode

Multi-user support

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

2nd Year Student | Frontend Developer | React Enthusiast

⭐ If you like this project

Give it a star on GitHub to support the project!