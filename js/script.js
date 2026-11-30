// ==========================================================
// Budget Calculator
// Reads income and expenses, then shows total spending,
// the remaining balance and a budget status.
// ==========================================================

// 1. DOM ELEMENTS
const incomeInput = document.getElementById("income");
const rentInput = document.getElementById("rent");
const foodInput = document.getElementById("food");
const transportInput = document.getElementById("transport");
const otherInput = document.getElementById("other");
const calculateBtn = document.getElementById("calculate-btn");
const messageEl = document.getElementById("message");
const totalExpensesEl = document.getElementById("total-expenses");
const remainingBalanceEl = document.getElementById("remaining-balance");
const statusEl = document.getElementById("status");

// 2. LOGIC FUNCTIONS (maths only, no page access)
function calculateTotal(rent, food, transport, other) {
  return rent + food + transport + other;
}

function calculateBalance(income, total) {
  return income - total;
}

function getStatus(balance) {
  if (balance > 0) {
    return "Within budget";
  } else if (balance === 0) {
    return "Budget fully used";
  } else {
    return "Over budget";
  }
}

function getStatusClass(balance) {
  if (balance > 0) {
    return "within";
  } else if (balance === 0) {
    return "exact";
  } else {
    return "over";
  }
}

// 3. HELPER FUNCTIONS (reading input and updating the page)
function readAmount(inputElement) {
  const text = inputElement.value.trim();

  if (text === "") {
    return NaN;
  }

  const amount = Number(text);

  if (!Number.isFinite(amount) || amount < 0) {
    return NaN;
  }

  return amount;
}

function formatMoney(amount) {
  return amount.toFixed(2);
}

function showError(message) {
  messageEl.textContent = message;
  totalExpensesEl.textContent = "-";
  remainingBalanceEl.textContent = "-";
  statusEl.textContent = "-";
  statusEl.classList.remove("within", "exact", "over");
}

function showResults(totalExpenses, remainingBalance) {
  messageEl.textContent = "";
  totalExpensesEl.textContent = formatMoney(totalExpenses);
  remainingBalanceEl.textContent = formatMoney(remainingBalance);
  statusEl.textContent = getStatus(remainingBalance);
  statusEl.classList.remove("within", "exact", "over");
  statusEl.classList.add(getStatusClass(remainingBalance));
}

// 4. MAIN HANDLER
function handleCalculate() {
  const income = readAmount(incomeInput);
  const rent = readAmount(rentInput);
  const food = readAmount(foodInput);
  const transport = readAmount(transportInput);
  const other = readAmount(otherInput);

  const hasInvalidInput =
    Number.isNaN(income) ||
    Number.isNaN(rent) ||
    Number.isNaN(food) ||
    Number.isNaN(transport) ||
    Number.isNaN(other);

  if (hasInvalidInput) {
    showError("Please enter valid numbers in all fields.");
    return;
  }

  const totalExpenses = calculateTotal(rent, food, transport, other);
  const remainingBalance = calculateBalance(income, totalExpenses);

  showResults(totalExpenses, remainingBalance);
}

// 5. EVENT LISTENER
calculateBtn.addEventListener("click", handleCalculate);