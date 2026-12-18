import footerHTML from './footer.html?raw';
import './footer.css';

export function loadFooter() {

    const footerContainer = document.getElementById('site-footer');

    if (!footerContainer) return;

    footerContainer.innerHTML = footerHTML;

    const footerYear = document.getElementById('footer-year');

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    const button = document.getElementById('footer-back-to-top');
    const wrapper = document.querySelector('.footer-back-top');

    if (!button || !wrapper) return;

    function updateButton() {

        const scrollPosition = Math.max(
            window.scrollY || 0,
            document.documentElement.scrollTop,
            document.body.scrollTop
        );

        wrapper.classList.toggle(
            'is-visible',
            scrollPosition > 150
        );
    }

    window.addEventListener('scroll', updateButton, {
        passive: true
    });

    document.addEventListener('scroll', updateButton, {
        capture: true,
        passive: true
    });

    updateButton();

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches ? 'instant' : 'smooth'
        });
    });
}