document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-button');
  const menu = document.getElementById('menu');

  if (!menuButton || !menu) return;

  menuButton.addEventListener('click', () => {
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
    const newExpanded = !isExpanded;

    menuButton.setAttribute('aria-expanded', String(newExpanded));

    menuButton.setAttribute(
      'aria-label',
      newExpanded ? 'Close navigation menu' : 'Open navigation menu'
    );

    menuButton.classList.toggle('is-open', newExpanded);
    menu.classList.toggle('is-open', newExpanded);
  });
  
  const slides = document.querySelectorAll('.hero-carousel .hero-slide');
  let current = 0;

  if (slides.length > 1) {
    setInterval(() => {
      slides[current].classList.remove('current');
      current = (current + 1) % slides.length;
      slides[current].classList.add('current');
    }, 3200);
  }

if (window.GLightbox) {
  GLightbox({
    selector: '.glightbox',
    keyboardNavigation: true,
    arrows: true,
    loop: true
  });
}

});
