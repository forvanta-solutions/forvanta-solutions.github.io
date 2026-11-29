const header = document.querySelector('[data-site-header]');
const menu = header?.querySelector('.menu');
const nav = header?.querySelector('#main-navigation');

function setMenu(open) {
    nav?.classList.toggle('open', open);
    menu?.setAttribute('aria-expanded', String(open));
    if (menu) menu.textContent = open ? 'Close −' : 'Menu +';
}

if (menu && nav) {
    menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.addEventListener('click', event => {
        if (event.target.closest('a')) setMenu(false);
    });
    header.addEventListener('keydown', event => {
        if (event.key === 'Escape' && nav.classList.contains('open')) {
            setMenu(false);
            menu.focus();
        }
    });
}

function updateNavigationState() {
    header?.classList.toggle('compactnav', window.scrollY > 55);
}
window.addEventListener('scroll', updateNavigationState, { passive: true });
updateNavigationState();
