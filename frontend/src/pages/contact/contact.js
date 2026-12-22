/* =========================================
   CLUSTRA — CONTACT PAGE
   ========================================= */

import { registerClustraReveals } from '../../main.js';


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
   DYNAMIC ENQUIRY FORM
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

const contactForm = document.getElementById('contact-form');

const formTitle = document.getElementById('contact-form-title');

const formDescription = document.getElementById(
    'contact-form-description'
);

const subjectField = document.getElementById('enquiry-subject');

const submitText = document.getElementById('contact-submit-text');

const fullNameField = document.getElementById('full-name');

const emailField = document.getElementById('email');

const companyField = document.getElementById('company');

const companyRequired = document.getElementById(
    'company-required'
);

const phoneField = document.getElementById('phone');

const industryField = document.getElementById('industry');

const messageField = document.getElementById('message');

const demoRequirementsField = document.getElementById(
    'demo-requirements'
);

const formStatus = document.getElementById('form-status');

const demoFields = document.querySelectorAll('.demo-only');

const messageFields = document.querySelectorAll('.message-only');

const motionPreference = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
);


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

let isSubmitting = false;

let formStatusTimer = null;


/* =========================================
   FORMSPREE CONFIGURATION
   ========================================= */

const contactFormEndpoint =
    'https://formspree.io/f/mkjbpgjo';

/*
   Temporary prototype configuration.

   Actual submissions are enabled locally
   until the official email is approved.
*/

const contactSubmissionEnabled = import.meta.env.DEV;


/* =========================================
   FORM STATUS HELPERS
   ========================================= */

function clearFormStatus() {

    clearTimeout(formStatusTimer);

    formStatusTimer = null;

    if (!formStatus) return;

    formStatus.hidden = true;

    formStatus.textContent = '';

    delete formStatus.dataset.state;

}

function showFormStatus(type, message) {

    clearTimeout(formStatusTimer);

    formStatusTimer = null;

    if (!formStatus) return;

    formStatus.dataset.state = type;

    formStatus.textContent = message;

    formStatus.hidden = false;


    /* AUTOMATICALLY DISMISS SUCCESS */

    if (type === 'success') {

        formStatusTimer = setTimeout(() => {

            clearFormStatus();

        }, 5000);

    }

}


/* =========================================
   SHOW / HIDE CONDITIONAL FORM FIELDS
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

    if (motionPreference.matches) return;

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

    if (isSubmitting) return;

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


    /* UPDATE ENQUIRY CARDS */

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


    /* UPDATE FORM TABS */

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


    /* FORM TITLE */

    if (formTitle) {

        formTitle.textContent = isDemo

            ? 'Request a Demo'

            : 'Send Us a Message';

    }


    /* FORM DESCRIPTION */

    if (formDescription) {

        formDescription.textContent = isDemo

            ? 'Share your details to request a guided demonstration of CLUSTRA.'

            : 'Fill in the details below to connect with our team.';

    }


    /* SHOW CORRECT CONDITIONAL FIELDS */

    toggleFormFields(demoFields, isDemo);

    toggleFormFields(messageFields, !isDemo);


    /* COMPANY REQUIREMENT */

    if (companyField) {

        companyField.required = isDemo;

        companyField.setCustomValidity('');

    }

    if (companyRequired) {

        companyRequired.hidden = !isDemo;

    }


    /* INDUSTRY REQUIREMENT */

    if (industryField) {

        industryField.required = isDemo;

        industryField.setCustomValidity('');

    }


    /* MESSAGE REQUIREMENT */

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


    /* CLEAR PREVIOUS STATUS */

    clearFormStatus();


    /* PLAY FORM TRANSITION */

    if (animate && previousEnquiry !== type) {

        animateFormSwitch();

    }

}


/* =========================================
   ENQUIRY CARD CLICK EVENTS
   ========================================= */

enquiryOptions.forEach(option => {

    option.addEventListener('click', () => {

        selectEnquiry(option.dataset.enquiry);

    });

});


/* =========================================
   FORM TAB CLICK EVENTS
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

const requestedEnquiry = enquiryURLParams.get('enquiry');

selectEnquiry(
    requestedEnquiry || 'general',
    false
);


/* =========================================
   CLUSTRA — CONTACT FORM FIELD RESTRICTIONS
   ========================================= */

(function initializeContactFieldRestrictions() {


    /* =========================================
       FULL NAME
       ========================================= */

    if (fullNameField) {

        fullNameField.required = true;

        fullNameField.minLength = 2;

        fullNameField.maxLength = 100;

        fullNameField.pattern =
            String.raw`(?=.*\p{L})[\p{L}\p{M}\s.'’\-]{2,100}`;

        fullNameField.title =
            'Enter a valid name using letters and spaces.';

    }


    /* =========================================
       WORK EMAIL
       ========================================= */

    if (emailField) {

        emailField.type = 'email';

        emailField.required = true;

        emailField.maxLength = 254;

        emailField.pattern =
            String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`;

        emailField.title =
            'Enter a valid email address.';

    }


    /* =========================================
       COMPANY NAME
       ========================================= */

    if (companyField) {

        companyField.maxLength = 150;

        companyField.pattern =
            String.raw`.*[\p{L}\p{N}].*`;

        companyField.title =
            'Enter a valid company name.';

    }


    /* =========================================
       PHONE NUMBER — EXACTLY 10 DIGITS
       NO COUNTRY CODE
       ========================================= */

    if (phoneField) {

        phoneField.type = 'tel';

        phoneField.inputMode = 'numeric';

        phoneField.required = false;

        phoneField.minLength = 10;

        phoneField.maxLength = 10;

        phoneField.pattern = '[0-9]{10}';

        phoneField.placeholder =
            'Enter 10-digit phone number';

        phoneField.title =
            'Enter exactly 10 digits without a country code.';


        /* BLOCK LETTERS AND SPECIAL CHARACTERS */

        phoneField.addEventListener(
            'beforeinput',
            event => {

                if (

                    event.inputType === 'insertText' &&

                    event.data &&

                    !/^[0-9]+$/.test(event.data)

                ) {

                    event.preventDefault();

                }

            }
        );


        /* VALIDATE PASTED PHONE NUMBERS */

        phoneField.addEventListener('paste', event => {

            event.preventDefault();

            const pastedText = event.clipboardData
                .getData('text')
                .trim();

            if (!/^[0-9]{10}$/.test(pastedText)) {

                phoneField.setCustomValidity(

                    'Enter exactly 10 digits without a country code.'

                );

                phoneField.reportValidity();

                return;

            }

            phoneField.value = pastedText;

            phoneField.setCustomValidity('');

            phoneField.dispatchEvent(

                new Event('input', {
                    bubbles: true
                })

            );

        });


        /* CLEAR PHONE VALIDATION ERROR */

        phoneField.addEventListener('input', () => {

            phoneField.setCustomValidity('');

        });

    }


    /* =========================================
       MESSAGE VALIDATION
       ========================================= */

    if (messageField) {

        messageField.minLength = 10;

        messageField.maxLength = 2000;

        messageField.title =
            'Enter a message containing at least 10 characters.';

    }


    /* =========================================
       ADDITIONAL DEMO REQUIREMENTS
       ========================================= */

    if (demoRequirementsField) {

        demoRequirementsField.minLength = 10;

        demoRequirementsField.maxLength = 2000;

        demoRequirementsField.title =
            'Enter at least 10 characters if additional requirements are provided.';

    }

})();


/* =========================================
   CONTACT FORM — VALIDATION AND SUBMISSION
   ========================================= */

if (contactForm && formStatus) {

    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    const textFields = [

        fullNameField,

        companyField,

        messageField,

        demoRequirementsField

    ].filter(Boolean);


    /* =========================================
       CLEAR VALIDATION ERRORS WHILE TYPING
       ========================================= */

    textFields.forEach(field => {

        field.addEventListener('input', () => {

            field.setCustomValidity('');

        });

    });


    /* CLEAR PREVIOUS STATUS ON INPUT */

    contactForm.addEventListener('input', () => {

        if (isSubmitting) return;

        clearFormStatus();

    });


    /* CLEAR STATUS WHEN STARTING A NEW ENQUIRY */

    contactForm.addEventListener('focusin', event => {

        if (isSubmitting) return;

        if (

            event.target.matches(
                'input, textarea, select'
            ) &&

            formStatus.dataset.state === 'success'

        ) {

            clearFormStatus();

        }

    });


    /* CLEAR OLD MESSAGE BEFORE BROWSER VALIDATION */

    contactForm.addEventListener('invalid', () => {

        if (isSubmitting) return;

        clearFormStatus();

    }, true);


    /* =========================================
       HANDLE FORM SUBMISSION
       ========================================= */

    contactForm.addEventListener('submit', async event => {

        event.preventDefault();

        if (isSubmitting) return;

        clearFormStatus();


        /* =========================================
           VALIDATE WHITESPACE AND TEXT LENGTH
           ========================================= */

        textFields.forEach(field => {

            field.setCustomValidity('');

            if (field.disabled) return;

            const value = field.value.trim();

            if (field.required && !value) {

                field.setCustomValidity(
                    'Please complete this field.'
                );

                return;

            }

            if (field === fullNameField && value.length < 2) {

                field.setCustomValidity(
                    'Please enter a valid full name.'
                );

                return;

            }

            if (

                field === messageField ||

                field === demoRequirementsField

            ) {

                if (field.value.length && value.length < 10) {

                    field.setCustomValidity(

                        'Please enter at least 10 characters.'

                    );

                }

            }

        });


        /* CHECK PHONE NUMBER */

        if (phoneField && phoneField.value) {

            phoneField.setCustomValidity(

                /^[0-9]{10}$/.test(phoneField.value)

                    ? ''

                    : 'Enter exactly 10 digits without a country code.'

            );

        }


        /* CHECK ALL REQUIRED FIELDS */

        if (!contactForm.reportValidity()) {

            return;

        }


        /* =========================================
           PRODUCTION SAFETY
           ========================================= */

        if (!contactSubmissionEnabled) {

            showFormStatus(

                'info',

                'Your details have passed validation. Online submission is not yet enabled.'

            );

            return;

        }


        /* =========================================
           PREPARE SUBMISSION
           ========================================= */

        const isDemo = selectedEnquiry === 'demo';

        const formData = new FormData(contactForm);

        formData.set(
            'enquiryType',
            selectedEnquiry
        );


        /* REMOVE UNNECESSARY OUTER WHITESPACE */

        for (const name of [

            'fullName',

            'email',

            'company',

            'message',

            'demoRequirements'

        ]) {

            const value = formData.get(name);

            if (typeof value === 'string') {

                formData.set(name, value.trim());

            }

        }


        /* =========================================
           SAVE ORIGINAL CONTROL STATES
           ========================================= */

        const controls = [...new Set([

            ...contactForm.querySelectorAll(
                'input, select, textarea, button'
            ),

            ...enquiryOptions,

            ...formTabs

        ])];

        const originalStates = controls.map(control => ({

            control,

            disabled: control.disabled

        }));


        /* =========================================
           SENDING STATE
           ========================================= */

        isSubmitting = true;

        controls.forEach(control => {

            control.disabled = true;

        });

        if (submitButton) {

            submitButton.classList.add('is-sending');

            submitButton.setAttribute(
                'aria-busy',
                'true'
            );

        }

        if (submitText) {

            submitText.textContent = isDemo

                ? 'Sending Request...'

                : 'Sending Message...';

        }

        showFormStatus(

            'sending',

            'Submitting your details. Please wait...'

        );

        let submissionSucceeded = false;


        /* =========================================
           ACTUAL FORMSPREE SUBMISSION
           ========================================= */

        try {

            const response = await fetch(

                contactFormEndpoint,

                {

                    method: 'POST',

                    body: formData,

                    headers: {

                        Accept: 'application/json'

                    }

                }

            );

            const result = await response.json()
                .catch(() => null);


            /* RATE LIMIT ERROR */

            if (response.status === 429) {

                throw new Error(

                    'Too many submissions. Please wait before trying again.'

                );

            }


            /* CHECK FOR SUCCESSFUL SUBMISSION */

            if (

                !response.ok ||

                !result ||

                result.ok === false ||

                result.errors?.length

            ) {

                throw new Error(

                    'Your submission could not be confirmed. Please try again.'

                );

            }

            submissionSucceeded = true;

        } catch (error) {


            /* =========================================
               ERROR STATE
               ========================================= */

            if (error instanceof TypeError) {

                showFormStatus(

                    'error',

                    'Connection interrupted. Please check your internet connection and verify whether the request was received before retrying.'

                );

            } else {

                showFormStatus(

                    'error',

                    error.message ||

                    'Something went wrong. Please try again.'

                );

            }

        } finally {


            /* =========================================
               RESTORE FORM CONTROLS
               ========================================= */

            isSubmitting = false;

            originalStates.forEach(
                ({ control, disabled }) => {

                    control.disabled = disabled;

                }
            );

            if (submitButton) {

                submitButton.classList.remove(
                    'is-sending'
                );

                submitButton.removeAttribute(
                    'aria-busy'
                );

            }

            if (submitText) {

                submitText.textContent = isDemo

                    ? 'Request a Demo'

                    : 'Send Message';

            }

        }


        /* =========================================
           CONFIRMED SUCCESS STATE
           ========================================= */

        if (submissionSucceeded) {

            contactForm.reset();

            contactForm.querySelectorAll(

                'input, select, textarea'

            ).forEach(field => {

                field.setCustomValidity('');

            });

            selectEnquiry(
                selectedEnquiry,
                false
            );

            showFormStatus(

                'success',

                isDemo

                    ? 'Demo request submitted successfully! Thank you for your interest in CLUSTRA.'

                    : 'Message submitted successfully! Thank you for contacting CLUSTRA.'

            );

        }

    });

}


/* =========================================
   CONTACT HERO — PLAY ONCE
   ========================================= */

(function initializeContactHeroAnimation() {

    const contactHero = document.querySelector(
        '.contact-hero'
    );

    if (!contactHero) return;

    if (

        motionPreference.matches ||

        !('IntersectionObserver' in window)

    ) return;

    contactHero.classList.add(
        'contact-hero-motion-ready'
    );

    const heroObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add(
                    'contact-hero-visible'
                );

                observer.unobserve(entry.target);

            });

        },

        {
            threshold: 0.05
        }

    );

    heroObserver.observe(contactHero);

})();


/* =========================================
   GLOBAL SCROLL REVEAL
   ONCE PER PAGE VISIT
   ========================================= */

function initializeContactScrollReveals() {


    /* REMOVE PREVIOUS REVEAL CLASSES */

    document.querySelectorAll(

        '.conversation-reveal'

    ).forEach(element => {

        element.classList.remove(

            'conversation-reveal',

            'reveal-ready',

            'is-visible'

        );

    });


    /* GET IN TOUCH SECTION */

    registerClustraReveals([

        {
            selector: '.contact-introduction .contact-heading'
        },

        {
            selector: '.contact-introduction .enquiry-option',
            stagger: true
        }

    ]);


    /* CONTACT FORM — LEFT CONTENT */

    registerClustraReveals([

        {
            selector: '.conversation-content > .section-label'
        },

        {
            selector: '.conversation-content > h2',
            delay: 100
        },

        {
            selector: '.conversation-content > p',
            delay: 200
        }

    ]);


    /*
       CONTACT IMAGE

       The meeting image is intentionally excluded
       from scroll reveal animations.
    */


    /* DISCUSSION TOPICS */

    registerClustraReveals([

        {
            selector: '.conversation-topics > h3'
        },

        {
            selector: '.conversation-topics li',
            stagger: true
        }

    ]);


    /* CONTACT FORM CARD */

    registerClustraReveals([

        {
            selector: '.contact-form-card',
            delay: 100
        }

    ]);


    /* CTA SECTION */

    registerClustraReveals([

        {
            selector: '.discover-cta-content'
        },

        {
            selector: '.discover-dashboard-visual',
            delay: 100
        }

    ]);

}

initializeContactScrollReveals();


/* =========================================
   CONTACT FORM — INTERACTIVE MOTION
   ========================================= */

(function initializeContactFormMotion() {

    const section = document.querySelector(
        '.contact-form-section'
    );

    if (!section) return;

    const formCard = section.querySelector(
        '.contact-form-card'
    );

    const formHeading = section.querySelector(
        '.conversation-form-heading'
    );

    const formTitleElement = section.querySelector(
        '#contact-form-title'
    );


    /* =========================================
       CURSOR SPOTLIGHT
       ========================================= */

    if (formCard) {

        const supportsHover = window.matchMedia(
            '(hover: hover) and (pointer: fine)'
        );

        formCard.addEventListener(

            'pointermove',

            event => {

                if (

                    !supportsHover.matches ||

                    motionPreference.matches

                ) return;

                const rect = formCard.getBoundingClientRect();

                formCard.style.setProperty(

                    '--contact-mouse-x',

                    `${event.clientX - rect.left}px`

                );

                formCard.style.setProperty(

                    '--contact-mouse-y',

                    `${event.clientY - rect.top}px`

                );

            },

            { passive: true }

        );

    }


    /* =========================================
       MESSAGE / DEMO TAB TRANSITION
       ========================================= */

    function replayTabAnimation(element) {

        if (

            !element ||

            motionPreference.matches

        ) return;

        element.classList.remove(
            'contact-tab-transition'
        );

        void element.offsetWidth;

        element.classList.add(
            'contact-tab-transition'
        );

    }

    if (

        formTitleElement &&

        'MutationObserver' in window

    ) {

        let previousTitle = formTitleElement
            .textContent
            .trim();

        const tabObserver = new MutationObserver(() => {

            const currentTitle = formTitleElement
                .textContent
                .trim();

            if (currentTitle === previousTitle) return;

            previousTitle = currentTitle;

            replayTabAnimation(formHeading);

            section.querySelectorAll(

                '.demo-only:not([hidden]), ' +

                '.message-only:not([hidden])'

            ).forEach(field => {

                if (field.getClientRects().length) {

                    replayTabAnimation(field);

                }

            });

        });

        tabObserver.observe(formTitleElement, {

            childList: true,

            characterData: true,

            subtree: true

        });

    }

})();


/* =========================================
   CONTACT PAGE — OVERALL ANIMATION SYSTEM
   ========================================= */

(function initializeContactPageAnimations() {

    if (!document.querySelector('.contact-hero')) {

        return;

    }

    if (

        document.body.classList.contains(

            'contact-page-motion'

        )

    ) {

        return;

    }

    document.body.classList.add(
        'contact-page-motion'
    );

    const desktopView = window.matchMedia(
        '(min-width: 1200px)'
    );


    /* =========================================
       SCROLL PROGRESS INDICATOR
       ========================================= */

    let progressBar = null;

    if (!document.querySelector(

        '.contact-page-progress, ' +

        '.clustra-scroll-progress'

    )) {

        const progressContainer =
            document.createElement('div');

        progressContainer.className =
            'contact-page-progress';

        progressContainer.setAttribute(
            'aria-hidden',
            'true'
        );

        progressBar = document.createElement('div');

        progressBar.className =
            'contact-page-progress-bar';

        progressContainer.appendChild(progressBar);

        document.body.appendChild(progressContainer);

    }


    /* =========================================
       AMBIENT BACKGROUND EFFECTS
       ========================================= */

    const ambientSections = document.querySelectorAll(

        '.contact-introduction, ' +

        '.contact-form-section'

    );

    const ambientLayers = [];

    ambientSections.forEach(section => {

        section.classList.add(
            'contact-ambient-section'
        );

        const layer = document.createElement('div');

        layer.className = 'contact-ambient-layer';

        layer.setAttribute(
            'aria-hidden',
            'true'
        );

        section.prepend(layer);

        ambientLayers.push({

            section,

            layer

        });

    });


    /* =========================================
       SCROLL PROGRESS AND PARALLAX
       ========================================= */

    let ticking = false;

    function updatePage() {

        const scrollTop = window.scrollY;

        const viewportHeight = window.innerHeight;

        const totalHeight =

            document.documentElement.scrollHeight -

            viewportHeight;


        /* PROGRESS INDICATOR */

        const progress = totalHeight > 0

            ? Math.max(

                0,

                Math.min(

                    scrollTop / totalHeight,

                    1

                )

            )

            : 0;

        if (progressBar) {

            progressBar.style.transform =
                `scaleX(${progress})`;

        }


        /* DESKTOP BACKGROUND PARALLAX */

        if (

            desktopView.matches &&

            !motionPreference.matches

        ) {

            ambientLayers.forEach(
                ({ section, layer }) => {

                    const rect =
                        section.getBoundingClientRect();

                    if (

                        rect.bottom < 0 ||

                        rect.top > viewportHeight

                    ) {

                        return;

                    }

                    const centre =

                        rect.top +

                        rect.height / 2;

                    const offset = Math.max(

                        -55,

                        Math.min(

                            55,

                            (viewportHeight / 2 - centre) * 0.09

                        )

                    );

                    layer.style.setProperty(

                        '--contact-ambient-offset',

                        `${offset}px`

                    );

                }
            );

        } else {

            ambientLayers.forEach(({ layer }) => {

                layer.style.setProperty(

                    '--contact-ambient-offset',

                    '0px'

                );

            });

        }

        ticking = false;

    }


    function requestUpdate() {

        if (ticking) return;

        ticking = true;

        window.requestAnimationFrame(updatePage);

    }


    /* =========================================
       PAGE EVENT LISTENERS
       ========================================= */

    window.addEventListener(

        'scroll',

        requestUpdate,

        { passive: true }

    );

    window.addEventListener(
        'resize',
        requestUpdate
    );

    window.addEventListener(
        'pageshow',
        requestUpdate
    );

    window.addEventListener(
        'load',
        requestUpdate
    );

    motionPreference.addEventListener(
        'change',
        requestUpdate
    );

    desktopView.addEventListener(
        'change',
        requestUpdate
    );

    if ('ResizeObserver' in window) {

        const resizeObserver = new ResizeObserver(
            requestUpdate
        );

        resizeObserver.observe(document.body);

    }

    requestUpdate();

})();