let tg = window.Telegram.WebApp;
tg.expand();
tg.MainButton.setText("Готово").hide();

let selectedDate = null;

function initCalendar() {
  const container = document.getElementById('calendarContainer');
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  renderCalendar(currentMonth, currentYear);
}

function renderCalendar(month, year) {
  const container = document.getElementById('calendarContainer');
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  let calendarHTML = `
        <div style="text-align: center; margin-bottom: 15px;">
            <button onclick="changeMonth(-1)" style="background: none; border: none; font-size: 16px;">←</button>
            <span style="margin: 0 15px; font-weight: bold;">${getMonthName(month)} ${year}</span>
            <button onclick="changeMonth(1)" style="background: none; border: none; font-size: 16px;">→</button>
        </div>
        <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px;">
    `;

  const daysOfWeek = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  daysOfWeek.forEach(day => {
    calendarHTML += `<div style="text-align: center; font-weight: bold; padding: 5px;">${day}</div>`;
  });

  for (let i = 0; i < (firstDay.getDay() + 6) % 7; i++) {
    calendarHTML += `<div></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const isSelected = selectedDate === dateStr;
    const isToday = isTodayDate(day, month, year);

    calendarHTML += `
            <div
                style="
                    text-align: center;
                    padding: 8px;
                    border-radius: 8px;
                    cursor: pointer;
                    background: ${isSelected ? '#2481cc' : isToday ? '#e0e0e0' : 'transparent'};
                    color: ${isSelected ? 'white' : 'inherit'};
                "
                onclick="selectCalendarDate(${day}, ${month}, ${year})"
            >
                ${day}
            </div>
        `;
  }

  calendarHTML += '</div>';
  container.innerHTML = calendarHTML;
}

function getMonthName(month) {
  const months = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];
  return months[month];
}

function isTodayDate(day, month, year) {
  const today = new Date();
  return day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();
}

function changeMonth(direction) {
  const currentTitle = document.querySelector('#calendarContainer div span').textContent;
  const [monthName, year] = currentTitle.split(' ');
  const monthIndex = getMonthIndex(monthName);
  let newMonth = monthIndex + direction;
  let newYear = parseInt(year);

  if (newMonth < 0) {
    newMonth = 11;
    newYear--;
  } else if (newMonth > 11) {
    newMonth = 0;
    newYear++;
  }

  renderCalendar(newMonth, newYear);
}

function getMonthIndex(monthName) {
  const months = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];
  return months.indexOf(monthName);
}

function selectCalendarDate(day, month, year) {
  selectedDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  document.getElementById('dateInput').value = selectedDate;
  updateSelectedDateDisplay();
  renderCalendar(month, year);
}

function selectToday() {
  const today = new Date();
  selectedDate = today.toISOString().split('T')[0];
  document.getElementById('dateInput').value = selectedDate;
  updateSelectedDateDisplay();
  initCalendar();
}

function selectTomorrow() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  selectedDate = tomorrow.toISOString().split('T')[0];
  document.getElementById('dateInput').value = selectedDate;
  updateSelectedDateDisplay();
}

function selectIn3Days() {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  selectedDate = date.toISOString().split('T')[0];
  document.getElementById('dateInput').value = selectedDate;
  updateSelectedDateDisplay();
}

function selectNextWeek() {
  const date = new Date();
  date.setDate(date.getDate() + 7);
  selectedDate = date.toISOString().split('T')[0];
  document.getElementById('dateInput').value = selectedDate;
  updateSelectedDateDisplay();
}

function updateSelectedDateDisplay() {
  if (selectedDate) {
    const date = new Date(selectedDate);
    const formattedDate = date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      weekday: 'long'
    });
    document.getElementById('selectedDate').textContent = `Выбрано: ${formattedDate}`;
  }
}

document.getElementById('dateInput').addEventListener('change', function (e) {
  selectedDate = e.target.value;
  updateSelectedDateDisplay();
});

function sendDate() {
  if (!selectedDate) {
    alert('Пожалуйста, выберите дату');
    return;
  }

  tg.sendData(JSON.stringify({
    action: 'date_selected',
    date: selectedDate,
    formatted_date: new Date(selectedDate).toLocaleDateString('ru-RU')
  }));
}

function closeWebApp() {
  tg.close();
}

document.addEventListener('DOMContentLoaded', function () {
  initCalendar();
  selectToday();
});
