import footerHTML from './footer.html?raw';
// import './footer.css';

export function loadFooter() {
    const footerContainer = document.getElementById('site-footer');

    if (!footerContainer) return;

    footerContainer.innerHTML = footerHTML;

    const yearElement = document.getElementById('footer-year');

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}