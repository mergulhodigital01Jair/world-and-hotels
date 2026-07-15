const menuButton = document.querySelector('#menu-toggle');
const nav = document.querySelector('#main-nav');
const searchButton = document.querySelector('#search-toggle');
const searchPanel = document.querySelector('#search-panel');

menuButton.addEventListener('click', () => {
  nav.classList.toggle('nav--open');
  menuButton.setAttribute('aria-expanded', nav.classList.contains('nav--open'));
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('nav--open')));

searchButton.addEventListener('click', () => {
  searchPanel.hidden = !searchPanel.hidden;
  if (!searchPanel.hidden) document.querySelector('#site-search').focus();
});

searchPanel.addEventListener('submit', event => {
  event.preventDefault();
  const query = document.querySelector('#site-search').value.trim().toLowerCase();
  if (!query) return;
  const heading = [...document.querySelectorAll('h2,h3')].find(item => item.textContent.toLowerCase().includes(query));
  if (heading) heading.scrollIntoView({ behavior: 'smooth', block: 'center' });
  else alert('Nenhuma história correspondente foi encontrada nesta demonstração.');
});

document.querySelectorAll('.filters button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filters button').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const selected = button.dataset.filter;
  document.querySelectorAll('.latest-grid .article-card').forEach(card => {
    card.style.display = selected === 'Todos' || card.dataset.category === selected ? '' : 'none';
  });
}));

document.querySelector('#newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.innerHTML = '<div class="success-message"><b>Bem-vindo ao World and Hotels.</b><span>Sua primeira seleção de histórias está a caminho.</span></div>';
});
