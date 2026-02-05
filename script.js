let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense() {
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;

  if (!amount || !category || !date) return alert("Fill all fields");

  const expense = { amount: Number(amount), category, date };
  expenses.push(expense);

  localStorage.setItem("expenses", JSON.stringify(expenses));
  displayExpenses();
}

function displayExpenses() {
  const list = document.getElementById("expenseList");
  list.innerHTML = "";

  let total = 0;
  expenses.forEach((exp, index) => {
    total += exp.amount;
    list.innerHTML += `<li>${exp.date} - ${exp.category} - ₹${exp.amount}</li>`;
  });

  document.getElementById("total").innerText = total;
}

displayExpenses();




// localStorage.removeItem("expenses");
// location.reload();
