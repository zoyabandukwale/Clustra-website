/* =========================================
   CONTACT — MOBILE NAVIGATION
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
   CONTACT — DYNAMIC ENQUIRY FORM
   ========================================= */

const enquiryOptions = document.querySelectorAll(
    '.enquiry-option[data-enquiry]'
);

const formTabs = document.querySelectorAll(
    '.contact-form-tab'
);

const tabsContainer = document.querySelector(
    '.contact-form-tabs'
);

const contactForm = document.getElementById(
    'contact-form'
);

const formTitle = document.getElementById(
    'contact-form-title'
);

const formDescription = document.getElementById(
    'contact-form-description'
);

const subjectField = document.getElementById(
    'enquiry-subject'
);

const submitText = document.getElementById(
    'contact-submit-text'
);

const companyField = document.getElementById(
    'company'
);

const companyRequired = document.getElementById(
    'company-required'
);

const industryField = document.getElementById(
    'industry'
);

const messageField = document.getElementById(
    'message'
);

const formStatus = document.getElementById(
    'form-status'
);

const demoFields = document.querySelectorAll(
    '.demo-only'
);

const messageFields = document.querySelectorAll(
    '.message-only'
);

const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;


/* =========================================
   ENQUIRY SUBJECTS
   ========================================= */

const enquirySubjects = {

    demo: 'Request a Demo',

    product: 'Product Enquiry',

    business: 'Business Enquiry',

    general: 'General Enquiry'

};

let selectedEnquiry = 'general';

let lastMessageEnquiry = 'general';


/* =========================================
   SHOW / HIDE CONDITIONAL FIELDS
   ========================================= */

function toggleFormFields(elements, visible) {

    elements.forEach(element => {

        element.hidden = !visible;

        element.querySelectorAll(
            'input, select, textarea'
        ).forEach(field => {

            field.disabled = !visible;

            if (!visible) {
                field.setCustomValidity('');
            }

        });

    });

}


/* =========================================
   FORM SWITCH ANIMATION
   ========================================= */

function animateFormSwitch() {

    if (reduceMotion) return;

    const heading = document.querySelector(
        '.conversation-form-heading'
    );

    [heading, contactForm].forEach(element => {

        if (!element) return;

        element.classList.remove('form-switching');

        void element.offsetWidth;

        element.classList.add('form-switching');

    });

}


/* =========================================
   MAIN ENQUIRY SELECTION
   ========================================= */

function selectEnquiry(type, animate = true) {

    if (
        !Object.prototype.hasOwnProperty.call(
            enquirySubjects,
            type
        )
    ) {
        type = 'general';
    }

    const previousEnquiry = selectedEnquiry;

    selectedEnquiry = type;

    const isDemo = type === 'demo';

    if (!isDemo) {
        lastMessageEnquiry = type;
    }


    /* UPDATE TOP FOUR ENQUIRY OPTIONS */

    enquiryOptions.forEach(option => {

        const isActive =
            option.dataset.enquiry === type;

        option.classList.toggle('active', isActive);

        option.setAttribute(
            'aria-pressed',
            String(isActive)
        );

        const action = option.querySelector(
            '.enquiry-action'
        );

        if (action) {

            action.textContent = isActive
                ? 'Selected ✓'
                : 'Select enquiry →';

        }

    });


    /* UPDATE COMPACT FORM TABS */

    formTabs.forEach(tab => {

        const isActive = isDemo
            ? tab.dataset.formType === 'demo'
            : tab.dataset.formType === 'message';

        tab.classList.toggle('active', isActive);

        tab.setAttribute(
            'aria-pressed',
            String(isActive)
        );

    });

    if (tabsContainer) {

        tabsContainer.classList.toggle(
            'is-demo',
            isDemo
        );

    }


    /* AUTOMATIC SUBJECT */

    if (subjectField) {

        subjectField.value = enquirySubjects[type];

    }


    /* UPDATE FORM TITLE */

    if (formTitle) {

        formTitle.textContent = isDemo
            ? 'Request a Demo'
            : 'Send Us a Message';

    }


    /* UPDATE FORM DESCRIPTION */

    if (formDescription) {

        formDescription.textContent = isDemo

            ? 'Share your details to request a guided demonstration of CLUSTRA.'

            : 'Fill in the details below to connect with our team.';

    }


    /* SHOW CORRECT FORM FIELDS */

    toggleFormFields(demoFields, isDemo);

    toggleFormFields(messageFields, !isDemo);


    /* UPDATE COMPANY REQUIREMENT */

    if (companyField) {

        companyField.required = isDemo;

        companyField.setCustomValidity('');

    }

    if (companyRequired) {

        companyRequired.hidden = !isDemo;

    }


    /* UPDATE INDUSTRY REQUIREMENT */

    if (industryField) {

        industryField.required = isDemo;

        industryField.setCustomValidity('');

    }


    /* UPDATE MESSAGE REQUIREMENT */

    if (messageField) {

        messageField.required = !isDemo;

        messageField.setCustomValidity('');

    }


    /* UPDATE SUBMIT BUTTON */

    if (submitText) {

        submitText.textContent = isDemo

            ? 'Request a Demo'

            : 'Send Message';

    }


    /* CLEAR PREVIOUS FORM STATUS */

    if (formStatus) {

        formStatus.hidden = true;

        formStatus.textContent = '';

    }


    /* PLAY FORM TRANSITION */

    if (animate && previousEnquiry !== type) {

        animateFormSwitch();

    }

}


/* =========================================
   TOP ENQUIRY OPTION CLICK
   ========================================= */

enquiryOptions.forEach(option => {

    option.addEventListener('click', () => {

        selectEnquiry(option.dataset.enquiry);

    });

});


/* =========================================
   COMPACT FORM TAB CLICK
   ========================================= */

formTabs.forEach(tab => {

    tab.addEventListener('click', () => {

        if (tab.dataset.formType === 'demo') {

            selectEnquiry('demo');

        } else {

            selectEnquiry(lastMessageEnquiry);

        }

    });

});


/* =========================================
   DETECT ENQUIRY FROM URL
   ========================================= */

const enquiryURLParams = new URLSearchParams(
    window.location.search
);

const requestedEnquiry = enquiryURLParams.get(
    'enquiry'
);

selectEnquiry(
    requestedEnquiry || 'general',
    false
);


/* =========================================
   CONTACT FORM VALIDATION
   ========================================= */

if (contactForm && formStatus) {

    const fullNameField = document.getElementById(
        'full-name'
    );

    const textFields = [

        fullNameField,

        companyField,

        messageField

    ].filter(Boolean);


    /* CLEAR VALIDATION ERRORS WHILE TYPING */

    textFields.forEach(field => {

        field.addEventListener('input', () => {

            field.setCustomValidity('');

        });

    });


    contactForm.addEventListener('input', () => {

        formStatus.hidden = true;

    });


    /* HANDLE FORM SUBMISSION */

    contactForm.addEventListener('submit', event => {

        event.preventDefault();

        formStatus.hidden = true;


        /* PREVENT EMPTY WHITESPACE VALUES */

        textFields.forEach(field => {

            if (field.required && !field.disabled) {

                field.setCustomValidity(

                    field.value.trim()

                        ? ''

                        : 'Please complete this field.'

                );

            } else {

                field.setCustomValidity('');

            }

        });


        /* CHECK REQUIRED FIELDS */

        if (!contactForm.reportValidity()) {

            return;

        }


        /* DISPLAY PROTOTYPE STATUS */

        if (selectedEnquiry === 'demo') {

            formStatus.textContent =

                'Your demo request details have passed validation. This is a prototype, so no request has been sent.';

        } else {

            formStatus.textContent =

                'Your message has passed validation. This is a prototype, so no message has been sent.';

        }

        formStatus.hidden = false;

    });

}


/* =========================================
   ENQUIRY OPTIONS — SCROLL ANIMATION
   ========================================= */

const openEnquiryGrid = document.querySelector(
    '.enquiry-open-grid'
);

if (
    openEnquiryGrid &&
    'IntersectionObserver' in window &&
    !reduceMotion
) {

    const enquiryObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        'is-visible'
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    openEnquiryGrid.classList.add('enquiry-ready');

    enquiryObserver.observe(openEnquiryGrid);

}


/* =========================================
   CONTACT FORM — SCROLL REVEAL
   ========================================= */

const conversationElements = document.querySelectorAll(
    '.conversation-reveal'
);

if (
    'IntersectionObserver' in window &&
    !reduceMotion
) {

    const conversationObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        'is-visible'
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    conversationElements.forEach(element => {

        element.classList.add('reveal-ready');

        conversationObserver.observe(element);

    });

}