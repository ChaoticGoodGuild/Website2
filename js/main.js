/*
 * Shared behaviours: handles menu toggle and user login state.
 */
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navList = document.getElementById('navList');

  if (menuToggle && navList) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen.toString());
    });
  }

  function updateNav() {
    const stored = localStorage.getItem('cgg_user');
    const isLoggedIn = !!stored;
    document.querySelectorAll('.requires-login').forEach(el => {
      el.style.display = isLoggedIn ? '' : 'none';
    });
    const loginItem = document.getElementById('loginItem');
    if (loginItem) loginItem.style.display = isLoggedIn ? 'none' : '';
    const accountItem = document.getElementById('accountItem');
    if (accountItem) accountItem.style.display = isLoggedIn ? '' : 'none';
  }
  updateNav();
  window.cggUpdateNav = updateNav;
});
