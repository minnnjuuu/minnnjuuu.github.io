const counter = document.querySelector('.visitor-stats');
const counterUrl = `${counter.dataset.counterUrl}/counter/TOTAL.json`;
const today = new Date().toISOString().slice(0, 10);

async function showCount(id, url) {
  try {
    const response = await fetch(url);
    if (!response.ok) return;
    const data = await response.json();
    if (typeof data.count === 'string' && data.count.trim()) document.getElementById(id).textContent = data.count;
  } catch {
    // Keep the placeholder if the service is unavailable.
  }
}
showCount('visitor-today', `${counterUrl}?start=${today}`);
showCount('visitor-total', counterUrl);
