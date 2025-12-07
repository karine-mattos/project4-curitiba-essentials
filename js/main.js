document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-button');
  const menu = document.getElementById('menu');

  if (!menuButton || !menu) return;

  menuButton.addEventListener('click', () => {
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
    const newExpanded = !isExpanded;

    // update aria-expanded
    menuButton.setAttribute('aria-expanded', String(newExpanded));

    // update aria-label for screen readers
    menuButton.setAttribute(
      'aria-label',
      newExpanded ? 'Close navigation menu' : 'Open navigation menu'
    );

    // toggle classes for CSS (hamburger ↔ X, menu open ↔ closed)
    menuButton.classList.toggle('is-open', newExpanded);
    menu.classList.toggle('is-open', newExpanded);
  });
});
