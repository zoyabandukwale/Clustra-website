// import './contact.css';


/* =========================================
   MOBILE NAVIGATION
   ========================================= */

const menuToggle = document.querySelector('.menu-toggle');

const navigation = document.querySelector('.main-navigation');

if (menuToggle && navigation) {

    function closeMenu() {

        navigation.classList.remove('is-open');

        menuToggle.classList.remove('is-active');

        menuToggle.setAttribute('aria-expanded', 'false');

    }

    menuToggle.addEventListener('click', () => {

        const isOpen = navigation.classList.toggle('is-open');

        menuToggle.classList.toggle('is-active', isOpen);

        menuToggle.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

    });

    navigation.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', closeMenu);

    });

    document.addEventListener('click', event => {

        if (
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            closeMenu();

        }

    });

    document.addEventListener('keydown', event => {

        if (event.key === 'Escape') {

            const wasOpen =
                navigation.classList.contains('is-open');

            closeMenu();

            if (wasOpen) {

                menuToggle.focus();

            }

        }

    });

    window.addEventListener('resize', () => {

        if (window.innerWidth > 767) {

            closeMenu();

        }

    });

}


/* =========================================
   CONTACT FORM — FRONTEND VALIDATION
   ========================================= */

const contactForm = document.getElementById('contact-form');

const formStatus = document.getElementById('form-status');

if (contactForm && formStatus) {

    const requiredTextFields = [
        document.getElementById('first-name'),
        document.getElementById('last-name'),
        document.getElementById('message')
    ];

    requiredTextFields.forEach(field => {

        if (!field) return;

        field.addEventListener('input', () => {

            field.setCustomValidity('');

        });

    });

    contactForm.addEventListener('input', () => {

        formStatus.hidden = true;

    });

    contactForm.addEventListener('submit', event => {

        event.preventDefault();

        formStatus.hidden = true;

        requiredTextFields.forEach(field => {

            if (!field) return;

            field.setCustomValidity(
                field.value.trim()
                    ? ''
                    : 'Please complete this field.'
            );

        });

        if (!contactForm.reportValidity()) {

            return;

        }

        formStatus.textContent =
            'Your details have passed validation. ' +
            'This is a prototype, so no message has been sent.';

        formStatus.hidden = false;

    });

}