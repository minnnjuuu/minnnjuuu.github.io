const article = document.querySelector('.post-content');
const toc = document.querySelector('.toc-links');
const headings = [...article.querySelectorAll('h1, h2, h3')];
let chapter = 0, subsection = 0;
const links = headings.map(heading => {
  if (heading.tagName !== 'H3') { chapter++; subsection = 0; } else subsection++;
  const number = String(chapter).padStart(2, '0') + (heading.tagName === 'H3' ? `-${subsection}` : '');
  if (!heading.id) heading.id = `heading-${number}`;
  const link = document.createElement('a');
  link.href = `#${heading.id}`;
  link.className = heading.tagName === 'H3' ? 'toc-subheading' : '';
  link.textContent = `${number} ${heading.textContent.trim()}`;
  toc.append(link);
  return link;
});

function updateReading() {
  let current = 0;
  headings.forEach((heading, index) => { if (heading.getBoundingClientRect().top <= window.innerHeight * 0.25) current = index; });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = headings.length - 1;
  links.forEach((link, index) => index === current ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'));
  const rect = article.getBoundingClientRect();
  const percent = Math.round(Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - window.innerHeight))) * 100);
  document.querySelector('#reading-percent').textContent = `${percent}%`;
  document.querySelector('#reading-fill').style.width = `${percent}%`;
}
if (headings.length) {
  document.addEventListener('scroll', updateReading, { passive: true });
  window.addEventListener('resize', updateReading);
  updateReading();
}

article.querySelectorAll('p').forEach(paragraph => {
  const images = [...paragraph.children];
  if (!images.length || images.some(child => child.tagName !== 'IMG') || [...paragraph.childNodes].some(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim())) return;
  paragraph.classList.add('post-media');
  images.forEach(image => {
    const figure = document.createElement('figure');
    figure.className = 'post-figure';
    image.replaceWith(figure);
    figure.append(image);
    if (image.alt) {
      const caption = document.createElement('figcaption');
      caption.textContent = image.alt;
      figure.append(caption);
    }
  });
});

article.querySelectorAll('pre').forEach(pre => {
  const code = pre.querySelector('code');
  if (!code) return;
  const container = pre.parentElement.classList.contains('highlight') ? pre.parentElement : pre;
  const card = document.createElement('div');
  card.className = 'code-card';
  const header = document.createElement('div');
  header.className = 'code-header';
  const language = [...(code.closest('[class*="language-"]')?.classList || [])].find(name => name.startsWith('language-'))?.slice(9);
  const label = document.createElement('span');
  label.textContent = `${language && language !== 'null' ? language : 'text'}  CODE`;
  const button = document.createElement('button');
  button.type = 'button'; button.textContent = 'COPY'; button.setAttribute('aria-label', '코드 복사');
  button.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(code.textContent); button.textContent = 'COPIED'; }
    catch { button.textContent = '복사 실패'; }
    setTimeout(() => { button.textContent = 'COPY'; }, 2000);
  });
  header.append(label, button);
  const numbers = document.createElement('span');
  numbers.className = 'code-lines'; numbers.setAttribute('aria-hidden', 'true');
  numbers.textContent = code.textContent.replace(/\n$/, '').split('\n').map((_, i) => i + 1).join('\n');
  container.replaceWith(card); card.append(header, numbers, container);
});
