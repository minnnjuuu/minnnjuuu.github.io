const search = document.querySelector('#log-search');
const entries = [...document.querySelectorAll('.log-entry')];
search.addEventListener('input', () => {
  const query = search.value.trim().toLocaleLowerCase();
  entries.forEach(entry => entry.hidden = !entry.dataset.search.toLocaleLowerCase().includes(query));
  document.querySelector('#log-empty').hidden = entries.some(entry => !entry.hidden);
});
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    search.focus();
  }
});
