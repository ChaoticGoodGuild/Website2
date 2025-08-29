/*
 * Handles login and signup forms. Stores data in localStorage for demo purposes.
 */
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  // login handler
  if (loginForm) {
    const loginBtn = loginForm.querySelector('button');
    loginBtn.addEventListener('click', () => {
      const email = loginForm.querySelector('input[type="email"]').value.trim().toLowerCase();
      const password = loginForm.querySelector('input[type="password"]').value;
      if (!email || !password) {
        alert('Please enter your email and password.');
        return;
      }
      const users = JSON.parse(localStorage.getItem('cgg_users') || '[]');
      const user = users.find(u => u.email.toLowerCase() === email && u.password === password);
      if (!user) {
        alert('Invalid credentials.');
        return;
      }
      localStorage.setItem('cgg_user', JSON.stringify(user));
      if (window.cggUpdateNav) window.cggUpdateNav();
      window.location.href = 'dashboard.html';
    });
  }

  // signup handler
  if (signupForm) {
    const signupBtn = signupForm.querySelector('button');
    signupBtn.addEventListener('click', () => {
      const email = signupForm.querySelector('input[type="email"]').value.trim().toLowerCase();
      const password = signupForm.querySelector('input[name="password"]').value;
      const confirm = signupForm.querySelector('input[name="confirm"]').value;
      if (!email || !password || !confirm) {
        alert('Please fill out all fields.');
        return;
      }
      if (password !== confirm) {
        alert('Passwords do not match.');
        return;
      }
      let users = JSON.parse(localStorage.getItem('cgg_users') || '[]');
      if (users.some(u => u.email.toLowerCase() === email)) {
        alert('An account with this email already exists. Please log in instead.');
        return;
      }
      const lastResult = localStorage.getItem('cgg_last_result');
      const resultObj = lastResult ? JSON.parse(lastResult) : null;
      const newUser = { email, password };
      if (resultObj) {
        Object.assign(newUser, resultObj);
      }
      users.push(newUser);
      localStorage.setItem('cgg_users', JSON.stringify(users));
      localStorage.setItem('cgg_user', JSON.stringify(newUser));
      if (window.cggUpdateNav) window.cggUpdateNav();
      window.location.href = 'dashboard.html';
    });
  }
});
