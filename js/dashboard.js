/*
 * Dashboard: shows greeting and alignment summary for logged-in users.
 */
document.addEventListener('DOMContentLoaded', () => {
  const userStr = localStorage.getItem('cgg_user');
  if (!userStr) {
    window.location.href = 'login.html';
    return;
  }
  const user = JSON.parse(userStr);
  document.getElementById('welcomeMessage').textContent = `Welcome back, ${user.email}!`;
  if (user.category) {
    document.getElementById('alignmentSummary').style.display = 'block';
    document.getElementById('alignmentSummary').innerHTML = `
      <h3>Your Alignment: ${user.category}</h3>
      <p>Ethics: ${user.ethicsScore.toFixed(2)}</p>
      <p>Morality: ${user.moralityScore.toFixed(2)}</p>
    `;
  }
  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('cgg_user');
    if (window.cggUpdateNav) window.cggUpdateNav();
    window.location.href = 'index.html';
  });
});
