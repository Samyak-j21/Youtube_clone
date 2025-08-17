// darkmode.js

const toggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme');

// Apply saved theme on page load
if (savedTheme === 'dark') {
  document.body.classList.add('dark');
  toggle.checked = true;
}

// Toggle theme on switch change
toggle.addEventListener('change', () => {
  if (toggle.checked) {
    document.body.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.body.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
});
