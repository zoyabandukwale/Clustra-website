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

/* =========================================
   CONTACT HERO — REPEATABLE ANIMATION
   ========================================= */

(function initializeContactHeroAnimation() {

    const contactHero = document.querySelector(
        '.contact-hero'
    );

    if (!contactHero) return;

    if (!('IntersectionObserver' in window)) return;

    if (
        window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    ) return;

    contactHero.classList.add(
        'contact-hero-motion-ready'
    );

    const contactHeroObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    entry.target.classList.toggle(
                        'contact-hero-visible',
                        entry.isIntersecting
                    );

                });

            },

            {
                threshold: 0.12
            }

        );

    contactHeroObserver.observe(contactHero);

})();


/* =========================================
   GET IN TOUCH — REPEATABLE ANIMATIONS
   ========================================= */

(function initializeEnquiryAnimations() {

    const enquirySection = document.querySelector(
        '.contact-introduction'
    );

    if (!enquirySection) return;

    if (!('IntersectionObserver' in window)) return;

    if (
        window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    ) return;


    enquirySection.classList.add(
        'enquiry-motion-ready'
    );


    /* Sequential animation timing */

    enquirySection.querySelectorAll(
        '.enquiry-option'
    ).forEach((option, index) => {

        option.style.setProperty(

            '--enquiry-delay',

            `${index * 90}ms`

        );

    });


    /* Animated heading and enquiry grid */

    const enquiryElements =
        enquirySection.querySelectorAll(

            '.contact-heading, ' +
            '.enquiry-open-grid'

        );


    const enquiryObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            'enquiry-visible'
                        );

                    } else if (
                        !entry.target.contains(
                            document.activeElement
                        )
                    ) {

                        entry.target.classList.remove(
                            'enquiry-visible'
                        );

                    }

                });

            },

            {
                threshold: 0.1
            }

        );


    enquiryElements.forEach(element => {

        enquiryObserver.observe(element);

    });

})();




/* =========================================
   CONTACT FORM — ADVANCED ANIMATIONS
   ========================================= */

(function initializeContactFormMotion() {

    function init() {

        const section = document.querySelector(
            '.contact-form-section'
        );

        if (!section) return;

        const image = section.querySelector(
            '.conversation-image'
        );

        const formCard = section.querySelector(
            '.contact-form-card'
        );

        const formHeading = section.querySelector(
            '.conversation-form-heading'
        );

        const formTitle = section.querySelector(
            '#contact-form-title'
        );

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );


        /* REPEATABLE SCROLL ANIMATIONS */

        if ('IntersectionObserver' in window) {

            const observer = new IntersectionObserver(
                (entries) => {

                    entries.forEach((entry) => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                'contact-motion-visible'
                            );

                        } else {

                            entry.target.classList.remove(
                                'contact-motion-visible'
                            );

                        }

                    });

                },
                {
                    threshold: 0,
                    rootMargin: '0px 0px -30px 0px'
                }
            );
if (formCard) observer.observe(formCard);


/* IMAGE — INDEPENDENT SCROLL ANIMATION */

if (image) {

    const imageObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.intersectionRatio >= 0.45) {

                    entry.target.classList.add(
                        'contact-motion-visible'
                    );

                } else if (!entry.isIntersecting) {

                    entry.target.classList.remove(
                        'contact-motion-visible'
                    );

                }

            });

        },
        {
            threshold: [0, 0.45]
        }
    );

    // imageObserver.observe(image);

}
        }


        /* INTERACTIVE CURSOR SPOTLIGHT */

        if (formCard) {

            const supportsHover = window.matchMedia(
                '(hover: hover) and (pointer: fine)'
            );

            formCard.addEventListener(
                'pointermove',
                (event) => {

                    if (
                        !supportsHover.matches ||
                        reducedMotion.matches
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


        /* MESSAGE / DEMO TRANSITION */

        function replayTabAnimation(element) {

            if (!element || reducedMotion.matches) return;

            element.classList.remove(
                'contact-tab-transition'
            );

            void element.offsetWidth;

            element.classList.add(
                'contact-tab-transition'
            );

        }

        if (formTitle && 'MutationObserver' in window) {

            let previousTitle = formTitle.textContent.trim();

            const tabObserver = new MutationObserver(() => {

                const currentTitle =
                    formTitle.textContent.trim();

                if (currentTitle === previousTitle) return;

                previousTitle = currentTitle;

                replayTabAnimation(formHeading);

                section.querySelectorAll(
                    '.demo-only:not([hidden]), ' +
                    '.message-only:not([hidden])'
                ).forEach((field) => {

                    if (field.getClientRects().length) {
                        replayTabAnimation(field);
                    }

                });

            });

            tabObserver.observe(formTitle, {

                childList: true,
                characterData: true,
                subtree: true

            });

        }

    }

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            init,
            { once: true }
        );

    } else {

        init();

    }

})();

/* =========================================
   CLUSTRA — COMPLETE CONTACT PAGE ANIMATIONS
   ========================================= */

(function initializeContactPageAnimations() {

    function init() {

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

        document.body.classList.add('contact-page-motion');


        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        const desktopView = window.matchMedia(
            '(min-width: 1200px)'
        );


        /* =========================================
           SCROLL ANIMATION CONFIGURATION

           Hero, enquiry cards and contact form
           retain their existing local animations.
           ========================================= */

        const animationGroups = [

            /* Contact form — left content */

            {
                selector: '.conversation-content > .section-label',
                animation: 'left',
                delay: 0
            },

            {
                selector: '.conversation-content > h2',
                animation: 'left',
                delay: 70
            },

            {
                selector: '.conversation-content > p',
                animation: 'left',
                delay: 140
            },


            /* Discussion topics */

            {
                selector: '.conversation-topics > h3',
                animation: 'up',
                delay: 0
            },

            {
                selector: '.conversation-topics li',
                animation: 'left',
                stagger: 80
            },


            /* CTA — homepage animation */

            {
                selector: '.discover-cta-content',
                animation: 'left',
                delay: 0
            },

            {
                selector: '.discover-dashboard-visual',
                animation: 'zoom',
                delay: 180
            }

        ];


        /* =========================================
           REPEATABLE SCROLL OBSERVER
           ========================================= */

        if ('IntersectionObserver' in window) {

            const observer = new IntersectionObserver(
                (entries) => {

                    entries.forEach((entry) => {

                        if (reducedMotion.matches) {

                            entry.target.classList.remove(
                                'contact-page-inview'
                            );

                            return;

                        }

                        if (entry.intersectionRatio >= 0.12) {

                            entry.target.classList.add(
                                'contact-page-inview'
                            );

                        } else if (!entry.isIntersecting) {

                            entry.target.classList.remove(
                                'contact-page-inview'
                            );

                        }

                    });

                },
                {
                    threshold: [0, 0.12],
                    rootMargin: '0px'
                }
            );


            animationGroups.forEach((group) => {

                const elements = document.querySelectorAll(
                    group.selector
                );

                elements.forEach((element, index) => {

                    const delay = group.stagger
                        ? index * group.stagger
                        : group.delay || 0;

                    element.classList.add(
                        'contact-page-enter'
                    );

                    element.dataset.contactMotion =
                        group.animation;

                    element.style.setProperty(
                        '--contact-enter-delay',
                        `${delay}ms`
                    );

                    observer.observe(element);

                });

            });

        }


        /* =========================================
           CREATE SCROLL PROGRESS INDICATOR
           ========================================= */

        let progressBar = null;

        if (!document.querySelector(
            '.contact-page-progress, .clustra-scroll-progress'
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
           SIDE BACKGROUND EFFECTS
           ========================================= */

        const ambientSections = document.querySelectorAll(

            '.contact-introduction, ' +
            '.contact-form-section'

        );

        const ambientLayers = [];

        ambientSections.forEach((section) => {

            section.classList.add(
                'contact-ambient-section'
            );

            const layer = document.createElement('div');

            layer.className = 'contact-ambient-layer';

            layer.setAttribute('aria-hidden', 'true');

            section.prepend(layer);

            ambientLayers.push({
                section,
                layer
            });

        });


        /* =========================================
           SCROLL PROGRESS AND BACKGROUND PARALLAX
           ========================================= */

        let ticking = false;

        function updatePage() {

            const scrollTop = window.scrollY;

            const viewportHeight = window.innerHeight;

            const totalHeight =
                document.documentElement.scrollHeight -
                viewportHeight;


            /* Progress indicator */

            const progress = totalHeight > 0

                ? Math.max(
                    0,
                    Math.min(scrollTop / totalHeight, 1)
                )

                : 0;

            if (progressBar) {

                progressBar.style.transform =
                    `scaleX(${progress})`;

            }


            /* Gentle background parallax */

            if (
                desktopView.matches &&
                !reducedMotion.matches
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
                            rect.top + rect.height / 2;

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

            if (!ticking) {

                ticking = true;

                window.requestAnimationFrame(updatePage);

            }

        }


        /* =========================================
           INITIALIZE PAGE EVENTS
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

        reducedMotion.addEventListener(
            'change',
            requestUpdate
        );

        requestUpdate();

    }


    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            init,
            { once: true }
        );

    } else {

        init();

    }

})();