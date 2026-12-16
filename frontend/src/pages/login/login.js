// import './login.css';


/* ================= PASSWORD VISIBILITY ================= */

const passwordInput = document.getElementById('password');

const togglePassword = document.getElementById('toggle-password');

if (passwordInput && togglePassword) {

    togglePassword.addEventListener('click', () => {

        const isHidden = passwordInput.type === 'password';

        passwordInput.type = isHidden ? 'text' : 'password';

        togglePassword.setAttribute(
            'aria-label',
            isHidden ? 'Hide password' : 'Show password'
        );

        togglePassword.setAttribute(
            'aria-pressed',
            String(isHidden)
        );

        togglePassword.style.color =
            isHidden ? '#087f8c' : '#64748b';

    });

}


/* ================= LOGIN FORM ================= */

const loginForm = document.getElementById('login-form');

const loginStatus = document.getElementById('login-status');

if (loginForm && loginStatus) {

    loginForm.addEventListener('submit', event => {

        event.preventDefault();

        if (!loginForm.reportValidity()) {
            return;
        }

        loginStatus.textContent =
            'This is a prototype. Authentication and Remember me ' +
            'functionality will be connected during backend development.';

        loginStatus.hidden = false;

        passwordInput.value = '';

    });

    loginForm.addEventListener('input', () => {

        loginStatus.hidden = true;

    });

}


/* ================= FORGOT PASSWORD ================= */

const forgotPassword = document.getElementById('forgot-password');

if (forgotPassword && loginStatus) {

    forgotPassword.addEventListener('click', () => {

        loginStatus.textContent =
            'Password recovery will be available once ' +
            'authentication is connected.';

        loginStatus.hidden = false;

    });

}


/* ================= FOOTER YEAR ================= */

const loginYear = document.getElementById('login-year');

if (loginYear) {

    loginYear.textContent = new Date().getFullYear();

}