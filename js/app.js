document.addEventListener('DOMContentLoaded', function () {
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
  }
});

function handleRegister(event) {
  event.preventDefault();

  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  if (!username || !email || !password) {
    alert('Please fill in all fields');
    return;
  }

  let users = JSON.parse(localStorage.getItem('users')) || [];

  const isDuplicate = users.some(user => user.email === email || user.username === username);
  if (isDuplicate) {
    alert('Username or Email already registered');
    return;
  }

  const newUser = {
    id: Date.now(),
    username,
    email,
    password
  };

  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));

  alert('Registration successful! Redirecting to login...');
  window.location.href = 'login.html';
}

document.addEventListener('DOMContentLoaded', function () {
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.onsubmit = handleLogin;
  }
});


function handleLogin(event) {
  event.preventDefault();

  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value;

  if (!username || !password) {
    alert('Please enter both username and password');
    return;
  }

  const users = JSON.parse(localStorage.getItem('users')) || [];

  const matchedUser = users.find(user => user.username === username && user.password === password);

  if (!matchedUser) {
    alert('Invalid username or password');
    return;
  }

  localStorage.setItem('currentUser', JSON.stringify(matchedUser));

  alert(`Welcome, ${matchedUser.username}! Redirecting to Dashboard...`);
  window.location.href = 'dashboard.html';
}
document.addEventListener('DOMContentLoaded', function () {
  const addExpenseForm = document.getElementById('addExpenseForm');
  if (addExpenseForm) {
    addExpenseForm.addEventListener('submit', handleAddExpense);
  }
});

function handleAddExpense(event) {
  event.preventDefault();

  const title = document.getElementById('expenseTitle').value.trim();
  const amount = parseFloat(document.getElementById('expenseAmount').value);
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  if (!title || isNaN(amount) || amount <= 0) {
    alert('Please enter valid title and amount.');
    return;
  }

  const expense = {
    id: 'exp_' + Date.now(),
    userId: currentUser.id,
    title,
    amount,
    date: new Date().toISOString().split('T')[0]
  };

  let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
  expenses.push(expense);
  localStorage.setItem('expenses', JSON.stringify(expenses));

  alert('Expense added successfully!');
  window.location.href = 'all-expenses.html';
}
document.addEventListener('DOMContentLoaded', function () {
  if (document.getElementById('expensesTable')) {
    loadAllExpenses();
  }
});

function loadAllExpenses() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser) {
    alert("Please login to view expenses.");
    window.location.href = 'login.html';
    return;
  }

  const expenses = JSON.parse(localStorage.getItem('expenses')) || [];

  const userExpenses = expenses.filter(exp => exp.userId === currentUser.id);

  const table = document.getElementById('expensesTable');
  const todayDate = new Date().toISOString().split('T')[0];

  let totalAmount = 0;
  let todayCount = 0;

  table.innerHTML = ''; // Clear old content

  userExpenses.forEach(exp => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${exp.title}</td>
      <td>${exp.date}</td>
      <td>₹${exp.amount.toFixed(2)}</td>
    `;

    table.appendChild(row);

    totalAmount += exp.amount;
    if (exp.date === todayDate) {
      todayCount++;
    }
  });

  document.getElementById('summaryAmount').textContent = totalAmount.toFixed(2);
  document.getElementById('todayCount').textContent = todayCount;
}

document.addEventListener('DOMContentLoaded', function () {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  const welcomeText = document.getElementById('welcomeText');

  if (welcomeText && currentUser) {
    welcomeText.textContent = `Welcome, ${currentUser.username}`;

  }
});

function logout() {
  localStorage.removeItem('currentUser');
  alert('You have been logged out.');
  window.location.href = 'login.html';
}