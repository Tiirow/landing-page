const menuButton = document.getElementById('mobile-menu-toggle-button');
const mobileMenu = document.getElementById('navbar-default');

menuButton.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', isOpen);
});

const heroDots = document.querySelectorAll('.hero__dot');

heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
        heroDots.forEach((d) => {
            d.classList.remove('active');
            d.removeAttribute('aria-current');
        });
        dot.classList.add('active');
        dot.setAttribute('aria-current', 'true');
    });
});
