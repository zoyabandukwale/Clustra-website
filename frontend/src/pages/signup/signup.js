// import '../login/login.css';
// import './signup.css';


/* PASSWORD VISIBILITY */

document.querySelectorAll('.password-toggle')
    .forEach(button => {

        button.addEventListener('click', () => {

            const input = document.getElementById(
                button.dataset.target
            );

            if (!input) return;

            const isHidden = input.type === 'password';

            input.type = isHidden ? 'text' : 'password';

            button.setAttribute(
                'aria-pressed',
                String(isHidden)
            );

            button.setAttribute(
                'aria-label',
                isHidden ? 'Hide password' : 'Show password'
            );

            button.style.color =
                isHidden ? '#087F8C' : '#64748B';

        });

    });


/* SIGNUP FORM VALIDATION */

const signupForm = document.getElementById('signup-form');

const signupStatus = document.getElementById('signup-status');

const password = document.getElementById('signup-password');

const confirmPassword = document.getElementById('confirm-password');

const fullName = document.getElementById('full-name');


if (signupForm && signupStatus) {

    signupForm.addEventListener('submit', event => {

        event.preventDefault();

        signupStatus.classList.remove('error');

        if (!fullName.value.trim()) {

            signupStatus.textContent =
                'Please enter your full name.';

            signupStatus.classList.add('error');
            signupStatus.hidden = false;

            fullName.focus();

            return;

        }

        if (!signupForm.reportValidity()) {
            return;
        }

        if (password.value !== confirmPassword.value) {

            signupStatus.textContent =
                'Passwords do not match. Please try again.';

            signupStatus.classList.add('error');
            signupStatus.hidden = false;

            confirmPassword.focus();

            return;

        }

        signupStatus.textContent =
            'Form validation successful. Account registration ' +
            'will be available once authentication is connected.';

        signupStatus.hidden = false;

        password.value = '';
        confirmPassword.value = '';

    });


    signupForm.addEventListener('input', () => {

        signupStatus.hidden = true;
        signupStatus.classList.remove('error');

    });

}