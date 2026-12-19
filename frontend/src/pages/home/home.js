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


/* =========================================
   VERSION 3 — INDUSTRY SLIDER
   ========================================= */

(() => {

    const showcase = document.querySelector(
        '.industry-showcase'
    );

    if (!showcase) return;

    const viewport = showcase.querySelector(
        '.industry-slider-viewport'
    );

    const slides = Array.from(
        showcase.querySelectorAll('.industry-slide')
    );

    const previous = document.getElementById(
        'industry-slider-prev'
    );

    const next = document.getElementById(
        'industry-slider-next'
    );

    const dotsContainer = document.getElementById(
        'industry-slider-dots'
    );

    if (
        !viewport ||
        !slides.length ||
        !previous ||
        !next ||
        !dotsContainer
    ) return;

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    const slideInterval = 2000;

    let currentSlide = 0;
    let sliderTimer = null;

    let sliderInView = false;
    let sliderHovered = false;


    /* Create pagination dots */

    slides.forEach((slide, index) => {

        const dot = document.createElement('button');

        dot.type = 'button';

        dot.className = 'industry-slider-dot';

        const industryName = slide.querySelector('h3')
            .textContent.trim();

        dot.setAttribute(
            'aria-label',
            `Show ${industryName}`
        );

        dot.addEventListener('click', () => {

            showSlide(index);

        });

        dotsContainer.appendChild(dot);

    });

    const dots = dotsContainer.querySelectorAll(
        '.industry-slider-dot'
    );


    /* Update active pagination */

    function updateDots() {

        dots.forEach((dot, index) => {

            const active = index === currentSlide;

            dot.classList.toggle('is-active', active);

            dot.setAttribute(
                'aria-pressed',
                String(active)
            );

        });

        slides.forEach((slide, index) => {

            const link = slide.querySelector('a');

            if (link) {

                link.tabIndex =
                    index === currentSlide ? 0 : -1;

            }

        });

    }


    /* Display selected industry */

    function showSlide(index) {

        const wrapped =
            index < 0 || index >= slides.length;

        currentSlide =
            (index + slides.length) % slides.length;

        viewport.scrollTo({

            left: currentSlide * viewport.clientWidth,

            behavior:
                reducedMotion.matches || wrapped
                    ? 'instant'
                    : 'smooth'

        });

        updateDots();

        restartSlider();

    }


    /* Previous and next controls */

    previous.addEventListener('click', () => {

        showSlide(currentSlide - 1);

    });

    next.addEventListener('click', () => {

        showSlide(currentSlide + 1);

    });


    /* Update pagination while swiping */

    viewport.addEventListener('scroll', () => {

        if (!viewport.clientWidth) return;

        currentSlide = Math.max(
            0,
            Math.min(
                slides.length - 1,
                Math.round(
                    viewport.scrollLeft /
                    viewport.clientWidth
                )
            )
        );

        updateDots();

        restartSlider();

    }, {
        passive: true
    });


    /* Automatic sliding */

    function stopSlider() {

        clearTimeout(sliderTimer);

        sliderTimer = null;

    }

    function restartSlider() {

        stopSlider();

        if (
            reducedMotion.matches ||
            !sliderInView ||
            sliderHovered ||
            document.hidden ||
            showcase.contains(document.activeElement)
        ) {
            return;
        }

        sliderTimer = setTimeout(() => {

            showSlide(currentSlide + 1);

        }, slideInterval);

    }


    /* Pause while the visitor reads the card */

    showcase.addEventListener('pointerenter', event => {

        if (event.pointerType === 'mouse') {

            sliderHovered = true;

            stopSlider();

        }

    });

    showcase.addEventListener('pointerleave', event => {

        if (event.pointerType === 'mouse') {

            sliderHovered = false;

            restartSlider();

        }

    });


    /* Prevent automatic movement during keyboard use */

    showcase.addEventListener('focusin', stopSlider);

    showcase.addEventListener('focusout', () => {

        setTimeout(restartSlider, 0);

    });


    /* Keyboard navigation */

    viewport.addEventListener('keydown', event => {

        if (event.key === 'ArrowRight') {

            event.preventDefault();

            showSlide(currentSlide + 1);

        }

        if (event.key === 'ArrowLeft') {

            event.preventDefault();

            showSlide(currentSlide - 1);

        }

    });


    /* Animate only when visible on screen */

    if ('IntersectionObserver' in window) {

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    sliderInView = entry.isIntersecting;

                    restartSlider();

                });

            },
            {
                threshold: 0.2
            }
        );

        observer.observe(showcase);

    } else {

        sliderInView = true;

    }


    /* Pause when browser tab is inactive */

    document.addEventListener(
        'visibilitychange',
        restartSlider
    );

    reducedMotion.addEventListener(
        'change',
        restartSlider
    );


    /* Maintain alignment when screen size changes */

    window.addEventListener('resize', () => {

        viewport.scrollTo({

            left: currentSlide * viewport.clientWidth,

            behavior: 'instant'

        });

    });


    /* Initialize */

    updateDots();

    restartSlider();

})();


/* =========================================
   VERSION 3 — FAQ SPLIT SCANNING
   ========================================= */

(() => {

    const faqSection = document.getElementById('faq');

    if (!faqSection) return;

    const faqList = faqSection.querySelector('.faq-list');

    if (!faqList) return;

    const faqItems = Array.from(
        faqList.querySelectorAll('.faq-item')
    );

    if (!faqItems.length) return;


    /* Create the split layout */

    const splitLayout = document.createElement('div');

    splitLayout.className = 'faq-split-layout';


    /* Create the right answer panel */

    const answerPanel = document.createElement('div');

    answerPanel.className = 'faq-scan-panel';

    answerPanel.innerHTML = `

        <div class="faq-scan-content"
             aria-live="polite"
             aria-atomic="true">

            <h3></h3>

            <p></p>

        </div>

    `;


    /* Insert the existing FAQ list and new panel */

    faqList.before(splitLayout);

    splitLayout.appendChild(faqList);

    splitLayout.appendChild(answerPanel);

    faqSection.classList.add('faq-split-enhanced');


    const panelQuestion = answerPanel.querySelector('h3');

    const panelAnswer = answerPanel.querySelector('p');

    const desktopView = window.matchMedia(
        '(min-width: 768px)'
    );

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    let lastActiveItem = null;


    /* Check whether a question is visible */

    function isVisible(item) {

        return (
            !item.hidden &&
            window.getComputedStyle(item).display !== 'none'
        );

    }


    /* Find the selected question */

    function getActiveItem() {

        return faqItems.find(item => {

            return (
                isVisible(item) &&
                item.classList.contains('is-open')
            );

        });

    }


    /* Update answer panel */

    function updateAnswerPanel(animate = true) {

        const activeItem = getActiveItem();

        if (!activeItem) {

            lastActiveItem = null;

            panelQuestion.textContent =
                'Select a question';

            panelAnswer.textContent =
                'Choose a question to view its answer.';

            return;

        }

        if (activeItem === lastActiveItem) return;


        const question = activeItem.querySelector(
            '.faq-question span:first-child'
        );

        const answer = activeItem.querySelector(
            '.faq-answer-inner'
        );

        if (!question || !answer) return;

        lastActiveItem = activeItem;


        /* Copy the existing question and answer */

        panelQuestion.textContent =
            question.textContent.trim();

        panelAnswer.textContent =
            answer.textContent.trim();


        /* Restart scanning animation */

        answerPanel.classList.remove('is-scanning');

        if (
            animate &&
            desktopView.matches &&
            !reducedMotion.matches
        ) {

            void answerPanel.offsetWidth;

            answerPanel.classList.add('is-scanning');

        }

    }


    /* Keep the selected question open on desktop */

    faqList.addEventListener('click', event => {

        const button = event.target.closest('.faq-question');

        if (!button || !desktopView.matches) return;

        const item = button.closest('.faq-item');

        if (item && item.classList.contains('is-open')) {

            event.preventDefault();

            event.stopPropagation();

        }

    }, true);


    /* Observe existing FAQ selection changes */

    const faqObserver = new MutationObserver(() => {

        updateAnswerPanel(true);

    });

    faqObserver.observe(faqList, {

        subtree: true,

        attributes: true,

        attributeFilter: [
            'class',
            'hidden',
            'aria-expanded',
            'style'
        ]

    });


    /* Synchronize after category selection */

    faqSection.querySelectorAll('.faq-filter')
        .forEach(filter => {

            filter.addEventListener('click', () => {

                requestAnimationFrame(() => {

                    if (desktopView.matches && !getActiveItem()) {

                        const firstVisibleItem = faqItems.find(
                            isVisible
                        );

                        if (firstVisibleItem) {

                            firstVisibleItem.querySelector(
                                '.faq-question'
                            )?.click();

                        }

                    }

                    updateAnswerPanel(true);

                });

            });

        });


    /* Synchronize responsive layout */

    desktopView.addEventListener('change', () => {

        lastActiveItem = null;

        updateAnswerPanel(false);

    });


    /* Initial answer */

    updateAnswerPanel(false);

})();

/* =========================================
   VERSION 3 — ADVANCED HOMEPAGE SCROLL ENGINE
   ========================================= */

(() => {

    /* Run only on the homepage */

    if (!document.body.classList.contains('clustra-home')) {

        return;

    }


    /* Respect reduced-motion preferences */

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    if (
        reducedMotion.matches ||
        !('IntersectionObserver' in window)
    ) {

        return;

    }


    /* =========================================
       ANIMATION CONFIGURATION
       ========================================= */

    const animationGroups = [

        /* Get to Know CLUSTRA */

        {
            selector: '.overview-heading',
            animation: 'left',
            delay: 0
        },

        {
            selector: '.overview-description',
            animation: 'right',
            delay: 120
        },

        {
            selector: '.overview-pillar',
            animation: 'up',
            stagger: 150
        },


        /* How CLUSTRA Works */

        {
            selector: '.workflow-heading',
            animation: 'up',
            delay: 0
        },

        {
            selector: '.workflow-visual',
            animation: 'zoom',
            delay: 0
        },

        {
            selector: '.workflow-content',
            animation: 'right',
            delay: 160
        },


        /* Industries */

        {
            selector: '.home-industries-heading',
            animation: 'left',
            delay: 0
        },

        {
            selector: '.industry-showcase',
            animation: 'reveal',
            delay: 100
        },

        {
            selector: '.home-industries-action',
            animation: 'up',
            delay: 100
        },


        /* Frequently Asked Questions */

        {
            selector: '.faq-heading',
            animation: 'up',
            delay: 0
        },

        {
            selector: '.faq-filters',
            animation: 'up',
            delay: 100
        },

        {
            selector: '.faq-list',
            animation: 'left',
            delay: 0
        },

        {
            selector: '.faq-scan-panel',
            animation: 'right',
            delay: 150
        },


        /* Contact CTA */

        {
            selector: '.contact-cta-content',
            animation: 'left',
            delay: 0
        },

        {
            selector: '.contact-cta-visual',
            animation: 'zoom',
            delay: 180
        }

    ];


    /* =========================================
       REVEAL ELEMENT
       ========================================= */

    function revealElement(element) {

    element.classList.add(
        'clustra-scroll-visible'
    );

}


    /* =========================================
       SCROLL OBSERVER
       ========================================= */

    /* =========================================
   REPEATING SCROLL ANIMATIONS
   ========================================= */

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                revealElement(entry.target);

            } else if (
                !reducedMotion.matches &&
                !entry.target.contains(document.activeElement)
            ) {

                entry.target.classList.remove(
                    'clustra-scroll-visible'
                );

            }

        });

    },

    {
        threshold: 0.12,

        rootMargin: '0px'
    }

);

    /* =========================================
       REGISTER ANIMATED ELEMENTS
       ========================================= */

    animationGroups.forEach(group => {

        const elements = document.querySelectorAll(
            group.selector
        );

        elements.forEach((element, index) => {

            const delay = group.stagger
                ? index * group.stagger
                : group.delay || 0;


            /* Avoid duplicate entrance animations
               on the existing overview elements */

            element.classList.remove(
                'overview-reveal'
            );


            /* Add the new animation */

            element.classList.add(
                'clustra-scroll-reveal'
            );

            element.dataset.reveal =
                group.animation;

            element.style.setProperty(
                '--reveal-delay',
                `${delay}ms`
            );


            /* Observe the element */

            observer.observe(element);

        });

    });


    /* Reveal immediately if keyboard focus enters */

    document.addEventListener('focusin', event => {

        const element = event.target.closest(
            '.clustra-scroll-reveal'
        );

        if (element) {

            revealElement(element);

        }

    });


    /* Reveal remaining elements if motion settings change */

    reducedMotion.addEventListener('change', event => {

        if (!event.matches) return;

        document.querySelectorAll(
            '.clustra-scroll-reveal'
        ).forEach(element => {

            revealElement(element);

        });

    });

})();




/* =========================================
   VERSION 3 — SCROLL PROGRESS AND PARALLAX
   ========================================= */

(() => {

    if (!document.body.classList.contains('clustra-home')) {

        return;

    }


    /* =========================================
       CREATE SCROLL PROGRESS
       ========================================= */

    const progressContainer = document.createElement('div');

    progressContainer.className =
        'clustra-scroll-progress';

    progressContainer.setAttribute(
        'aria-hidden',
        'true'
    );

    const progressBar = document.createElement('div');

    progressBar.className =
        'clustra-scroll-progress-bar';

    progressContainer.appendChild(progressBar);

    document.body.appendChild(progressContainer);


    /* =========================================
       CREATE AMBIENT BACKGROUNDS
       ========================================= */

    const ambientSections = document.querySelectorAll(

        '#about-clustra, #industries, #faq'

    );

    const ambientLayers = [];

    ambientSections.forEach(section => {

        section.classList.add(
            'clustra-ambient-section'
        );

        const layer = document.createElement('div');

        layer.className = 'clustra-ambient-layer';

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
       ANIMATION SETTINGS
       ========================================= */

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    const desktopView = window.matchMedia(
        '(min-width: 1200px)'
    );

    let frameRequested = false;


    /* =========================================
       UPDATE SCROLL EFFECTS
       ========================================= */

    function updateScrollEffects() {

        /* Reading progress */

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollHeight > 0

            ? Math.min(
                1,
                Math.max(0, scrollTop / scrollHeight)
            )

            : 0;

        progressBar.style.transform =
            `scaleX(${progress})`;


        /* Background parallax */

        if (
            desktopView.matches &&
            !reducedMotion.matches
        ) {

            ambientLayers.forEach(({ section, layer }) => {

                const rect =
                    section.getBoundingClientRect();

                /* Animate only nearby sections */

                if (
                    rect.bottom < 0 ||
                    rect.top > window.innerHeight
                ) {

                    return;

                }

                const sectionCentre =
                    rect.top + rect.height / 2;

                const viewportCentre =
                    window.innerHeight / 2;

                const movement = Math.max(

                    -60,

                    Math.min(

                        60,

                        (viewportCentre - sectionCentre) * 0.12

                    )

                );

                layer.style.setProperty(

                    '--ambient-offset',

                    `${movement}px`

                );

            });

        } else {

            ambientLayers.forEach(({ layer }) => {

                layer.style.setProperty(
                    '--ambient-offset',
                    '0px'
                );

            });

        }

        frameRequested = false;

    }


    /* =========================================
       PERFORMANCE — ANIMATION FRAME
       ========================================= */

    function requestUpdate() {

        if (frameRequested) return;

        frameRequested = true;

        window.requestAnimationFrame(
            updateScrollEffects
        );

    }


    /* =========================================
       EVENT LISTENERS
       ========================================= */

    window.addEventListener(
        'scroll',
        requestUpdate,
        {
            passive: true
        }
    );

    window.addEventListener(
        'resize',
        requestUpdate
    );

    reducedMotion.addEventListener(
        'change',
        requestUpdate
    );

    desktopView.addEventListener(
        'change',
        requestUpdate
    );


    /* Update correctly even when the page is
       refreshed in the middle */

    window.addEventListener(
        'pageshow',
        requestUpdate
    );

    window.addEventListener(
        'load',
        requestUpdate
    );

    requestUpdate();

})();