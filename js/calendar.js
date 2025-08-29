/*
 * Calendar logic: displays events and supports admin event creation.
 */
document.addEventListener('DOMContentLoaded', () => {
  const userStr = localStorage.getItem('cgg_user');
  if (!userStr) {
    window.location.href = 'login.html';
    return;
  }
  const user = JSON.parse(userStr);
  const isAdmin = user.isAdmin || false;

  const paganHolidays = [
    { date: '2025-12-21', title: 'Yule', description: 'Celebrate the rebirth of the sun and the turning of the year.' },
    { date: '2025-02-02', title: 'Imbolc', description: 'Welcome the first light of spring and honour creativity.' },
    { date: '2025-03-20', title: 'Ostara', description: 'Mark the spring equinox with renewal and balance.' },
    { date: '2025-05-01', title: 'Beltane', description: 'Dance around the maypole and welcome fertility.' },
    { date: '2025-06-21', title: 'Litha', description: 'Enjoy the summer solstice and peak sunlight.' },
    { date: '2025-08-01', title: 'Lammas', description: 'Give thanks for the first harvest and shared bounty.' },
    { date: '2025-09-22', title: 'Mabon', description: 'Honour the autumn equinox and the balance of light and dark.' },
    { date: '2025-10-31', title: 'Samhain', description: 'Celebrate the new year and honour the ancestors.' },
    { date: '2025-11-05', title: 'Guy Fox Day', description: 'Our playful take on Guy Fawkes Day.' }
  ];

  function loadCustomEvents() {
    return JSON.parse(localStorage.getItem('cgg_events') || '[]');
  }
  function saveCustomEvents(events) {
    localStorage.setItem('cgg_events', JSON.stringify(events));
  }

  const titleEl = document.getElementById('calendarTitle');
  const gridEl = document.getElementById('calendarGrid');
  const tooltip = document.getElementById('tooltip');
  const adminPanel = document.getElementById('adminPanel');
  const addEventBtn = document.getElementById('addEventBtn');

  let currentDate = new Date();

  function buildCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    titleEl.textContent = `${currentDate.toLocaleString('default',{month:'long'})} ${year}`;
    gridEl.innerHTML = '';
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    // build blanks
    for (let i = 0; i < firstDay; i++) {
      gridEl.appendChild(document.createElement('div'));
    }
    const events = [...paganHolidays, ...loadCustomEvents()];
    for (let day = 1; day <= daysInMonth; day++) {
      const cell = document.createElement('div');
      const dateString = `${year}-${String(month + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
      cell.textContent = day;
      const todayStr = new Date().toISOString().split('T')[0];
      if (dateString === todayStr) {
        cell.classList.add('today');
      }
      const dayEvents = events.filter(e => e.date === dateString);
      if (dayEvents.length) {
        cell.classList.add('event');
        cell.addEventListener('mouseover', () => {
          tooltip.style.display = 'block';
          tooltip.textContent = dayEvents.map(e => `${e.title}: ${e.description}`).join('\\n');
          const rect = cell.getBoundingClientRect();
          tooltip.style.top = `${rect.top - 40}px`;
          tooltip.style.left = `${rect.left}px`;
        });
        cell.addEventListener('mouseout', () => {
          tooltip.style.display = 'none';
        });
      }
      gridEl.appendChild(cell);
    }
    // fill trailing blanks
    const totalCells = firstDay + daysInMonth;
    const trailing = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
    for (let i = 0; i < trailing; i++) {
      gridEl.appendChild(document.createElement('div'));
    }
    if (isAdmin) {
      adminPanel.style.display = '';
    }
  }

  document.getElementById('prevMonth').addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    buildCalendar();
  });
  document.getElementById('nextMonth').addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    buildCalendar();
  });

  addEventBtn.addEventListener('click', () => {
    const title = document.getElementById('eventTitle').value.trim();
    const date = document.getElementById('eventDate').value;
    const desc = document.getElementById('eventDesc').value.trim();
    if (!title || !date) {
      alert('Please enter a title and date.');
      return;
    }
    let events = loadCustomEvents();
    const idx = events.findIndex(e => e.date === date);
    if (idx >= 0) {
      events[idx] = { date, title, description: desc };
    } else {
      events.push({ date, title, description: desc });
    }
    saveCustomEvents(events);
    buildCalendar();
    document.getElementById('eventTitle').value = '';
    document.getElementById('eventDate').value = '';
    document.getElementById('eventDesc').value = '';
  });

  buildCalendar();
});
