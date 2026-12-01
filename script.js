
let expenses = [];

const expenseName = document.querySelector("#expenseName");
const expenseCategory = document.querySelector("#expenseCategory");
const expenseAmount = document.querySelector("#expenseAmount");
const addExpense = document.querySelector("#addExpense");
const feedback = document.querySelector("#feedback");
const expenseHistory = document.querySelector("#expenseHistory");

addExpense.addEventListener("click", function () {
    const name = expenseName.value.trim();
    const category = expenseCategory.value;
    const amount = Number(expenseAmount.value);

    if (name === "" || category === "" ||
        expenseAmount.value.trim() === "" ||
        !Number.isFinite(amount) || amount <= 0) {

        feedback.textContent =
            "Please enter an expense name, category, and valid amount.";

    } else {
        const expenseItem = document.createElement("li");

        expenseItem.textContent =
            name + " - " + category + " - $" + amount.toFixed(2);

        expenseHistory.appendChild(expenseItem);

        expenses.push({
            name: name,
            category: category,
            amount: amount,
            date: new Date()
        });

        updateSummary();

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
    }
});

function updateSummary() {
    const total = expenses.reduce(
        (sum, expense) => sum + expense.amount, 0
    );

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const monthlyTotal = expenses
        .filter(expense =>
            expense.date.getMonth() === currentMonth &&
            expense.date.getFullYear() === currentYear
        )
        .reduce((sum, expense) => sum + expense.amount, 0);

    document.querySelector("#totalSpent").textContent =
        "$" + total.toFixed(2);

    document.querySelector("#monthlySpent").textContent =
        "$" + monthlyTotal.toFixed(2);

    document.querySelector("#expenseCount").textContent =
        expenses.length;
}

