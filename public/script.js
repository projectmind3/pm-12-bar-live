const button = document.querySelector('.menu-button');
const menu = document.querySelector('.mobile-nav');
button.addEventListener('click', () => {
  const open = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!open));
  button.setAttribute('aria-label', open ? '打开导航' : '关闭导航');
  menu.classList.toggle('open', !open);
});
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menu.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', '打开导航');
  }
});
