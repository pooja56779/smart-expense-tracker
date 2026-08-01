# 💜 Smart Expense Tracker

A modern full-stack expense tracking application built with **NestJS**, **React**, and **TypeScript**.

The application helps users manage daily expenses, organize spending by category, visualize financial trends, and monitor recent activities through an interactive dashboard.

---

## ✨ Features

### Expense Management

- Add a new expense
- View all expenses
- Delete an expense
- Search expenses
- Filter expenses by category
- Filter expenses using a date range

### Dashboard

- Expense overview
- Total expenses
- Category-wise expense summary
- Recent expenses table
- Recent activity timeline

### Analytics

- Monthly expense trend
- Category breakdown
- Total spending by category
- Transaction statistics

### Categories

- Create and manage categories
- View expenses grouped by category
- Category summary cards


### Reports

- Expense reports page
- Financial summaries

### User Experience

- Responsive interface
- Purple light & dark theme
- Modern dashboard layout
- Fast client-side navigation

---

# 🛠 Tech Stack

## Frontend

- React
- TypeScript
- Vite

## Backend

- NestJS
- TypeScript

## Testing

- Jest
- Supertest

## Tooling

- npm Workspaces
- Concurrently

---

# 📁 Project Structure

```
your-repo/
│
├── README.md
├── AI_NOTES.md
│
├── src/
│   ├── backend/
│   └── frontend/
│
└── tests/
    └── backend/
```

---

# ⚙ Installation

Clone the repository.

Install dependencies from the project root.

```bash
npm install
```

---

# ▶ Running the Application

Start both frontend and backend.

```bash
npm run dev
```

Services:

Backend

```
http://localhost:3000
```

Frontend

```
http://localhost:4173
```

---

# 🧪 Running Tests

Execute the backend end-to-end test suite.

```bash
npm test
```

---

# 📌 API Capabilities

The backend provides REST endpoints to:

- Add an expense
- Retrieve all expenses
- Search expenses
- Filter by category
- Filter by date range
- Calculate overall expenses
- Calculate category-wise totals
- Delete an expense

---

# 🎯 Design Goals

The project was designed with the following goals:

- Keep setup simple using npm workspaces
- Separate frontend and backend cleanly
- Provide a responsive user experience
- Keep the application lightweight without requiring a database
- Make the repository easy to build and evaluate

---

# ✅ Verified Before Submission

The following commands were executed successfully from the repository root.

```bash
npm install
npm run dev
npm test
```

The repository follows the submission structure specified in the assignment.