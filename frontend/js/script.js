const API_BASE_URL = '/api/auth';

// ----- LOGIN PAGE -----
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const messageEl = document.getElementById('message');
    messageEl.textContent = '';
    messageEl.className = 'message';

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
      const res = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        messageEl.textContent = data.message || 'Login failed';
        messageEl.classList.add('error');
        return;
      }

      // Save token and student info
      localStorage.setItem('token', data.token);
      localStorage.setItem('student', JSON.stringify(data.student));

      messageEl.textContent = 'Login successful! Redirecting...';
      messageEl.classList.add('success');

      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 800);
    } catch (err) {
      messageEl.textContent = 'Server error. Please try again later.';
      messageEl.classList.add('error');
    }
  });
}

// ----- REGISTER PAGE -----
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const messageEl = document.getElementById('message');
    messageEl.textContent = '';
    messageEl.className = 'message';

    const name = document.getElementById('name').value.trim();
    const rollNumber = document.getElementById('rollNumber').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
      const res = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, rollNumber, email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        messageEl.textContent = data.message || 'Registration failed';
        messageEl.classList.add('error');
        return;
      }

      messageEl.textContent = 'Registration successful! Redirecting to login...';
      messageEl.classList.add('success');

      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1000);
    } catch (err) {
      messageEl.textContent = 'Server error. Please try again later.';
      messageEl.classList.add('error');
    }
  });
}

// ----- DASHBOARD PAGE -----
const studentInfoEl = document.getElementById('studentInfo');
if (studentInfoEl) {
  const token = localStorage.getItem('token');
  const student = JSON.parse(localStorage.getItem('student') || 'null');

  if (!token || !student) {
    window.location.href = 'index.html';
  } else {
    document.getElementById('welcomeText').textContent = `Hello, ${student.name}!`;
    studentInfoEl.innerHTML = `
      <strong>Name:</strong> ${student.name}<br/>
      <strong>Roll Number:</strong> ${student.rollNumber}<br/>
      <strong>Email:</strong> ${student.email}
    `;
  }

  const logoutBtn = document.getElementById('logoutBtn');
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('token');
    localStorage.removeItem('student');
    window.location.href = 'index.html';
  });
}
