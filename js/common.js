document.querySelectorAll('[data-theme-choice]').forEach(button => button.addEventListener('click', () => {
  const theme = button.dataset.themeChoice;
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll('[data-theme-choice]').forEach(item => item.setAttribute('aria-pressed', item === button));
  document.querySelector('.footer span:nth-child(2)').textContent = `${theme.toUpperCase()} NOTEBOOK / FIELD NOTES`;
}));
