// import './home.css';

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
            closeMenu();
        }

    });

    window.addEventListener('resize', () => {

        if (window.innerWidth > 767) {
            closeMenu();
        }

    });

}

// new js for version 2

/* =========================================
   PRODUCT OVERVIEW — SCROLL ANIMATION
   ========================================= */

const overviewElements = document.querySelectorAll(
    '.overview-heading, .overview-description, .overview-pillar'
);

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

if ('IntersectionObserver' in window && !reducedMotion) {

    const overviewObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('is-visible');

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    overviewElements.forEach(element => {

        element.classList.add('overview-reveal');

        overviewObserver.observe(element);

    });

}

/* =========================================
   CLUSTRA — INTERACTIVE WORKFLOW
   ========================================= */

const workflowSection = document.querySelector('.home-workflow');

if (workflowSection) {

    const workflowVisual = workflowSection.querySelector(
        '.workflow-visual'
    );

    const workflowSteps = workflowSection.querySelectorAll(
        '.workflow-step'
    );

    const workflowDots = workflowSection.querySelectorAll(
        '.workflow-progress span'
    );

    const mapStatus = document.getElementById('map-status');

    const previousButton = document.getElementById('workflow-prev');

    const nextButton = document.getElementById('workflow-next');

    const playButton = document.getElementById('workflow-play');

    // const workflowMessages = [
    //     'Connecting workforce',
    //     'Understanding locations',
    //     'Bringing information together',
    //     'Supporting workplace awareness'
    // ];
    const workflowMessages = [
    'Connecting employees',
    'Tracking employee locations',
    'Centralised workforce overview',
    'Supporting safety decisions'
];

    const workflowReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    let currentWorkflowStep = 0;

    let workflowTimer = null;

    let workflowPlaying = !workflowReducedMotion;

    let workflowInView = false;

    /* Update selected step */

    function showWorkflowStep(index) {

        currentWorkflowStep =
            (index + workflowSteps.length) %
            workflowSteps.length;

        workflowSteps.forEach((step, stepIndex) => {

            const isActive =
                stepIndex === currentWorkflowStep;

            step.classList.toggle('is-active', isActive);

            step.setAttribute(
                'aria-pressed',
                String(isActive)
            );

        });

        workflowDots.forEach((dot, dotIndex) => {

            dot.classList.toggle(
                'is-active',
                dotIndex === currentWorkflowStep
            );

        });

        workflowVisual.dataset.stage =
            currentWorkflowStep;

        mapStatus.textContent =
            workflowMessages[currentWorkflowStep];

    }

    /* Stop automatic playback */

    function stopWorkflowTimer() {

        clearInterval(workflowTimer);

        workflowTimer = null;

    }

    /* Start automatic playback */

    function startWorkflowTimer() {

        stopWorkflowTimer();

        if (
            !workflowPlaying ||
            !workflowInView ||
            document.hidden
        ) {
            return;
        }

        workflowTimer = setInterval(() => {

            showWorkflowStep(currentWorkflowStep + 1);

        }, 3000);

    }

    /* Update playback state */

    function updateWorkflowPlayback() {

        playButton.textContent =
    workflowPlaying ? 'Pause' : 'Play';

playButton.classList.toggle(
    'is-playing',
    workflowPlaying
);

        playButton.setAttribute(
            'aria-label',
            workflowPlaying
                ? 'Pause animation'
                : 'Play animation'
        );

        // workflowVisual.classList.toggle(
        //     'is-paused',
        //     !workflowPlaying ||
        //     !workflowInView ||
        //     document.hidden
        // );
        workflowVisual.classList.toggle(
    'is-paused',
    !workflowInView ||
    document.hidden ||
    workflowReducedMotion
);

        startWorkflowTimer();

    }

    /* Select a step manually */

    function selectWorkflowStep(index) {

        workflowPlaying = false;

        showWorkflowStep(index);

        updateWorkflowPlayback();

    }

    workflowSteps.forEach((step, index) => {

        step.addEventListener('click', () => {

            selectWorkflowStep(index);

        });

    });

    /* Previous button */

    previousButton.addEventListener('click', () => {

        selectWorkflowStep(currentWorkflowStep - 1);

    });

    /* Next button */

    nextButton.addEventListener('click', () => {

        selectWorkflowStep(currentWorkflowStep + 1);

    });

    /* Play and pause */

    playButton.addEventListener('click', () => {

        workflowPlaying = !workflowPlaying;

        updateWorkflowPlayback();

    });

    /* Play only when the section is visible */

    if ('IntersectionObserver' in window) {

        const workflowObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    workflowInView = entry.isIntersecting;

                    updateWorkflowPlayback();

                });

            },
            {
                threshold: 0.2
            }
        );

        workflowObserver.observe(workflowVisual);

    } else {

        workflowInView = true;

    }

    /* Pause when the browser tab is inactive */

    document.addEventListener('visibilitychange', () => {

        updateWorkflowPlayback();

    });

    /* Initialize */

    showWorkflowStep(0);

    updateWorkflowPlayback();

}

// FAQ
/* ==========================================
   CLUSTRA — FAQ FUNCTIONALITY
   ========================================== */

const faqSection = document.querySelector('.home-faq');

if (faqSection) {

    const faqFilters = faqSection.querySelectorAll('.faq-filter');
    const faqItems = faqSection.querySelectorAll('.faq-item');

    // Open or close a question

    function setFaqState(item, isOpen) {

        item.classList.toggle('is-open', isOpen);

        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

        answer.inert = !isOpen;

    }

    // Question accordion functionality

    faqItems.forEach(item => {

        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {

            const wasOpen = item.classList.contains('is-open');

            faqItems.forEach(otherItem => {
                setFaqState(otherItem, false);
            });

            if (!wasOpen) {
                setFaqState(item, true);
            }

        });

    });

    // Category filtering

    faqFilters.forEach(filter => {

        filter.addEventListener('click', () => {

            const selectedCategory = filter.dataset.category;

            faqFilters.forEach(button => {

                const isActive = button === filter;

                button.classList.toggle('is-active', isActive);

                button.setAttribute(
                    'aria-pressed',
                    String(isActive)
                );

            });

            let firstVisibleItem = null;

            faqItems.forEach(item => {

                const shouldShow =
                    selectedCategory === 'all' ||
                    item.dataset.category === selectedCategory;

                setFaqState(item, false);

                item.hidden = !shouldShow;

                item.classList.remove('faq-reveal');

                if (shouldShow) {

                    void item.offsetWidth;

                    item.classList.add('faq-reveal');

                    if (!firstVisibleItem) {
                        firstVisibleItem = item;
                    }

                }

            });

            // Automatically open the first visible question

            if (firstVisibleItem) {
                setFaqState(firstVisibleItem, true);
            }

        });

    });

}

// industries and applivations

/* ==========================================
   CLUSTRA — INDUSTRIES SCROLL ANIMATION
   ========================================== */

const homeIndustryElements = document.querySelectorAll(
    '.home-industries-heading, ' +
    '.home-industry-card, ' +
    '.home-industries-action'
);

const homeIndustryReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

if (
    'IntersectionObserver' in window &&
    !homeIndustryReducedMotion
) {

    const homeIndustryObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('is-visible');

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    homeIndustryElements.forEach(element => {

        element.classList.add('home-industry-reveal');

        homeIndustryObserver.observe(element);

    });

}