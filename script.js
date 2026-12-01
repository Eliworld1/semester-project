const STORAGE_KEY = "spendwatchExpenses";

let expenses = [];

try {
    expenses = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
} catch (error) {
    expenses = [];
}

// Save expenses
function saveExpenses() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

// Format money
function formatMoney(amount) {
    return "$" + Number(amount).toFixed(2);
}

// Update Home page
function updateHomePage() {
    const expenseHistory = document.querySelector("#expenseHistory");

    if (expenseHistory) {
        expenseHistory.innerHTML = "";

        expenses.forEach(expense => {
            const item = document.createElement("li");

            item.textContent =
                expense.name + " - " +
                expense.category + " - " +
                formatMoney(expense.amount);

            expenseHistory.appendChild(item);
        });
    }

    const totalSpent = document.querySelector("#totalSpent");
    const monthlySpent = document.querySelector("#monthlySpent");
    const expenseCount = document.querySelector("#expenseCount");

    const total = expenses.reduce(
        (sum, expense) => sum + Number(expense.amount), 0
    );

    const now = new Date();

    const monthlyTotal = expenses
        .filter(expense => {
            const date = new Date(expense.date);

            return date.getMonth() === now.getMonth() &&
                date.getFullYear() === now.getFullYear();
        })
        .reduce((sum, expense) => sum + Number(expense.amount), 0);

    if (totalSpent) {
        totalSpent.textContent = formatMoney(total);
    }

    if (monthlySpent) {
        monthlySpent.textContent = formatMoney(monthlyTotal);
    }

    if (expenseCount) {
        expenseCount.textContent = expenses.length;
    }
}

// Update History page
function updateHistoryPage() {
    const historyList = document.querySelector("#historyList");

    if (!historyList) return;

    historyList.innerHTML = "";

    let total = 0;
    const categories = {};

    expenses.forEach(expense => {
        const amount = Number(expense.amount);

        total += amount;

        categories[expense.category] =
            (categories[expense.category] || 0) + amount;

        const item = document.createElement("li");

        item.textContent =
            expense.name + " - " +
            expense.category + " - " +
            formatMoney(amount);

        historyList.appendChild(item);
    });

    const countDisplay =
        document.querySelector("#historyExpenseCount");

    const totalDisplay =
        document.querySelector("#historyTotalSpent");

    const categoryDisplay =
        document.querySelector("#historyTopCategory");

    const emptyHistory =
        document.querySelector("#emptyHistory");

    if (countDisplay) {
        countDisplay.textContent = expenses.length;
    }

    if (totalDisplay) {
        totalDisplay.textContent = formatMoney(total);
    }

    const topCategory = Object.keys(categories).sort(
        (a, b) => categories[b] - categories[a]
    )[0];

    if (categoryDisplay) {
        categoryDisplay.textContent = topCategory || "None";
    }

    if (emptyHistory) {
        emptyHistory.style.display =
            expenses.length === 0 ? "block" : "none";
    }
}

// Add an expense on Home
const addExpense = document.querySelector("#addExpense");

if (addExpense) {
    addExpense.addEventListener("click", function () {
        const expenseName =
            document.querySelector("#expenseName");

        const expenseCategory =
            document.querySelector("#expenseCategory");

        const expenseAmount =
            document.querySelector("#expenseAmount");

        const feedback =
            document.querySelector("#feedback");

        const name = expenseName.value.trim();
        const category = expenseCategory.value;
        const amount = Number(expenseAmount.value);

        if (
            name === "" ||
            category === "" ||
            expenseAmount.value.trim() === "" ||
            !Number.isFinite(amount) ||
            amount <= 0
        ) {
            feedback.textContent =
                "Please enter an expense name, category, and valid amount.";
            return;
        }

        expenses.push({
            name: name,
            category: category,
            amount: amount,
            date: new Date().toISOString()
        });

        saveExpenses();

        updateHomePage();
        updateHistoryPage();

        if (amount <= 50) {
            feedback.textContent =
                "Expense added! This is a small expense.";
        } else {
            feedback.textContent =
                "Expense added! This is a large expense.";
        }

        expenseName.value = "";
        expenseCategory.value = "";
        expenseAmount.value = "";
    });
}

// Load saved expenses when either page opens
updateHomePage();
updateHistoryPage();
