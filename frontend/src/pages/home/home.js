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
            closeMenu();
        }

    });

    window.addEventListener('resize', () => {

        if (window.innerWidth > 767) {
            closeMenu();
        }

    });

}


/* =========================================
   CLUSTRA — INTERACTIVE WORKFLOW
   ========================================= */

/* =========================================
   CLUSTRA — ADVANCED INTERACTIVE WORKFLOW
   ========================================= */

const workflowSection = document.querySelector(
    '.home-workflow'
);

if (workflowSection) {

    const workflowVisual = workflowSection.querySelector(
        '.workflow-visual'
    );

    const workplaceMap = workflowSection.querySelector(
        '.workplace-map'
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

    const motionPreference = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    const workflowMessages = [

        'Connecting employees',

        'Tracking employee locations',

        'Centralised workforce overview',

        'Supporting safety decisions'

    ];

    let currentWorkflowStep = 0;

    let workflowTimer = null;

    let workflowPlaying = !motionPreference.matches;

    let workflowInView = false;

    let manuallyPaused = false;


    /* =========================================
       ADVANCED MAP VISUALS
       ========================================= */

    workflowVisual.classList.add(
        'workflow-showpiece'
    );

    const originalConnections =
        workplaceMap.querySelector('.map-connections');

    const showpieceMarkup = `

        <g class="workflow-showpiece-layer"
           aria-hidden="true">

            <!-- STAGE 1 — CONNECT -->

            <g class="workflow-stage-layer stage-connect">

                <path class="workflow-connect-line"
                      pathLength="1"
                      d="M190 125 H145"/>

                <path class="workflow-connect-line"
                      pathLength="1"
                      d="M420 125 H470"/>

                <path class="workflow-connect-line"
                      pathLength="1"
                      d="M220 280 H245"/>

                <path class="workflow-connect-line"
                      pathLength="1"
                      d="M425 275 H475"/>

                <circle class="workflow-signal-point"
                        cx="145" cy="125" r="5"/>

                <circle class="workflow-signal-point"
                        cx="470" cy="125" r="5"/>

                <circle class="workflow-signal-point"
                        cx="245" cy="280" r="5"/>

                <circle class="workflow-signal-point"
                        cx="475" cy="275" r="5"/>

            </g>


            <!-- STAGE 2 — TRACK -->

            <g class="workflow-stage-layer stage-track">

                <path class="workflow-track-route"
                      pathLength="1"
                      d="M420 125 V175 H505 V220"/>

                <g class="workflow-tracking-marker">

                    <circle r="23"
                            class="workflow-tracking-ring"/>

                    <circle r="13"
                            fill="none"
                            stroke="#087e8c"
                            stroke-width="1.5"/>

                    <circle r="6"
                            fill="#087e8c"
                            stroke="#ffffff"
                            stroke-width="2"/>

                </g>

            </g>


            <!-- STAGE 3 — OVERVIEW -->

            <g class="workflow-stage-layer stage-overview">

                <path class="workflow-overview-line"
                      pathLength="1"
                      style="--line-delay:0ms"
                      d="M190 125 L280 175"/>

                <path class="workflow-overview-line"
                      pathLength="1"
                      style="--line-delay:150ms"
                      d="M420 125 L280 175"/>

                <path class="workflow-overview-line"
                      pathLength="1"
                      style="--line-delay:300ms"
                      d="M220 280 L280 175"/>

                <path class="workflow-overview-line"
                      pathLength="1"
                      style="--line-delay:450ms"
                      d="M425 275 L280 175"/>

                <circle cx="280" cy="175" r="45"
                        class="workflow-hub-ring"/>

                <circle cx="280" cy="175" r="34"
                        class="workflow-hub-ring-inner"/>

            </g>


            <!-- STAGE 4 — SAFETY -->

            <g class="workflow-stage-layer stage-safety">

                <rect x="295" y="190"
                      width="245" height="140"
                      rx="7"
                      class="workflow-safety-zone"/>

                <path d="M425 275 L280 175"
                      pathLength="1"
                      class="workflow-safety-line"/>

                <circle cx="425" cy="275" r="25"
                        class="workflow-safety-ring"/>

                <rect x="365" y="310"
                      width="132" height="17"
                      rx="4"
                      fill="#fff4dc"/>

                <text x="431" y="322"
                      text-anchor="middle"
                      fill="#94651b"
                      font-size="10"
                      font-weight="600">
                    Area for review
                </text>

            </g>

        </g>

    `;

    if (originalConnections) {

        originalConnections.insertAdjacentHTML(

            'afterend',

            showpieceMarkup

        );

    } else {

        workplaceMap.insertAdjacentHTML(

            'beforeend',

            showpieceMarkup

        );

    }


    /* =========================================
       UPDATE SELECTED WORKFLOW STEP
       ========================================= */

    function showWorkflowStep(index) {

        currentWorkflowStep =

            (index + workflowSteps.length) %

            workflowSteps.length;

        workflowSteps.forEach((step, stepIndex) => {

            const isActive =

                stepIndex === currentWorkflowStep;

            step.classList.toggle(
                'is-active',
                isActive
            );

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

            String(currentWorkflowStep);

        if (mapStatus) {

            mapStatus.textContent =

                workflowMessages[currentWorkflowStep];

        }

    }


    /* =========================================
       AUTOMATIC PLAYBACK
       ========================================= */

    function stopWorkflowTimer() {

        clearInterval(workflowTimer);

        workflowTimer = null;

    }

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

            showWorkflowStep(

                currentWorkflowStep + 1

            );

        }, 4500);

    }


    /* =========================================
       PLAYBACK STATE
       ========================================= */

    function updateWorkflowPlayback() {

        if (playButton) {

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

        }

        workflowVisual.classList.toggle(

            'is-paused',

            !workflowInView ||

            document.hidden ||

            manuallyPaused

        );

        startWorkflowTimer();

    }


    /* =========================================
       MANUAL STEP SELECTION
       ========================================= */

    function selectWorkflowStep(index) {

        workflowPlaying = false;

        manuallyPaused = false;

        showWorkflowStep(index);

        updateWorkflowPlayback();

    }

    workflowSteps.forEach((step, index) => {

        step.addEventListener('click', () => {

            selectWorkflowStep(index);

        });

    });


    /* PREVIOUS BUTTON */

    previousButton?.addEventListener('click', () => {

        selectWorkflowStep(

            currentWorkflowStep - 1

        );

    });


    /* NEXT BUTTON */

    nextButton?.addEventListener('click', () => {

        selectWorkflowStep(

            currentWorkflowStep + 1

        );

    });


    /* PLAY / PAUSE BUTTON */

    playButton?.addEventListener('click', () => {

        workflowPlaying = !workflowPlaying;

        manuallyPaused = !workflowPlaying;

        updateWorkflowPlayback();

    });


    /* =========================================
       PLAY ONLY WHEN MAP IS VISIBLE
       ========================================= */

    if ('IntersectionObserver' in window) {

        const workflowObserver = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    workflowInView =

                        entry.isIntersecting &&

                        entry.intersectionRatio >= 0.15;

                    updateWorkflowPlayback();

                });

            },

            {
                threshold: [0, 0.15]
            }

        );

        workflowObserver.observe(workflowVisual);

    } else {

        workflowInView = true;

    }


    /* PAUSE WHEN BROWSER TAB IS INACTIVE */

    document.addEventListener(

        'visibilitychange',

        updateWorkflowPlayback

    );


    /* ACCESSIBILITY */

    motionPreference.addEventListener('change', () => {

        if (motionPreference.matches) {

            workflowPlaying = false;

            manuallyPaused = false;

        }

        updateWorkflowPlayback();

    });


    /* INITIALIZE */

    showWorkflowStep(0);

    updateWorkflowPlayback();

}

/* ==========================================
   CLUSTRA — FAQ FUNCTIONALITY
   ========================================== */

const faqSection = document.querySelector('.home-faq');

if (faqSection) {

    const faqFilters = faqSection.querySelectorAll('.faq-filter');

    const faqItems = faqSection.querySelectorAll('.faq-item');


    /* Open or close a question */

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


    /* Question accordion functionality */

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


    /* Category filtering */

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


            /* Automatically open the first visible question */

            if (firstVisibleItem) {

                setFaqState(firstVisibleItem, true);

            }

        });

    });

}


/* =========================================
   VERSION 3 — INDUSTRY SLIDER
   ========================================= */

/* =========================================
   CLUSTRA — INDUSTRY SLIDER
   ========================================= */

(() => {

    const showcase = document.querySelector('.industry-showcase');

    if (!showcase) return;

    const viewport = showcase.querySelector(
        '.industry-slider-viewport'
    );

    const slides = Array.from(
        showcase.querySelectorAll('.industry-slide')
    );

    const controls = showcase.querySelector(
        '.industry-slider-controls'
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
        !controls ||
        !previous ||
        !next ||
        !dotsContainer
    ) return;


    /* Animation settings */

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    const slideInterval = 4500;

    let currentSlide = 0;
    let sliderTimer = null;
    let sliderInView = false;
    let sliderPaused = reducedMotion.matches;


    /* Create pause/play button */

    const playPause = document.createElement('button');

    playPause.type = 'button';

    playPause.id = 'industry-slider-play';

    playPause.className =
        'industry-slider-arrow industry-slider-toggle';

    controls.appendChild(playPause);


    function updatePlaybackButton() {

       playPause.textContent = '';

playPause.dataset.state =
    sliderPaused ? 'paused' : 'playing';

        playPause.setAttribute(
            'aria-label',
            sliderPaused
                ? 'Play industry slider'
                : 'Pause industry slider'
        );

        playPause.title =
            sliderPaused ? 'Play' : 'Pause';

    }


    playPause.addEventListener('click', () => {

        sliderPaused = !sliderPaused;

        updatePlaybackButton();

        restartSlider();

    });


    /* Create pagination dots */

    dotsContainer.innerHTML = '';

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


    /* Previous and next buttons */

    previous.addEventListener('click', () => {

        showSlide(currentSlide - 1);

    });


    next.addEventListener('click', () => {

        showSlide(currentSlide + 1);

    });


    /* Automatic slider */

    function stopSlider() {

        clearTimeout(sliderTimer);

        sliderTimer = null;

    }


    function restartSlider() {

        stopSlider();


        const activeElement = document.activeElement;

        const keyboardFocus =

            activeElement &&

            activeElement !== playPause &&

            showcase.contains(activeElement) &&

            activeElement.matches(':focus-visible');


        if (

            sliderPaused ||

            !sliderInView ||

            document.hidden ||

            keyboardFocus

        ) return;


        sliderTimer = setTimeout(() => {

            showSlide(currentSlide + 1);

        }, slideInterval);

    }


    /* Synchronize pagination during swiping */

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


    /* Keyboard accessibility */

    showcase.addEventListener('focusin', () => {

        restartSlider();

    });


    showcase.addEventListener('focusout', () => {

        setTimeout(restartSlider, 0);

    });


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


    /* Start automatically when visible */

    if ('IntersectionObserver' in window) {

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    sliderInView = entry.isIntersecting;

                    restartSlider();

                });

            },

            {

                threshold: 0.05

            }

        );


        observer.observe(viewport);

    } else {

        sliderInView = true;

    }


    /* Pause when browser tab becomes inactive */

    document.addEventListener(

        'visibilitychange',

        restartSlider

    );


    /* Reduced-motion accessibility */

    reducedMotion.addEventListener('change', event => {

        if (event.matches) {

            sliderPaused = true;

        }


        updatePlaybackButton();

        restartSlider();

    });


    /* Maintain alignment on resize */

    window.addEventListener('resize', () => {

        viewport.scrollTo({

            left: currentSlide * viewport.clientWidth,

            behavior: 'instant'

        });

        restartSlider();

    });


    /* Initialize slider */

    updateDots();

    updatePlaybackButton();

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
   HOMEPAGE — GLOBAL SCROLL ANIMATIONS
   ========================================= */

registerClustraReveals([

    /* Get to Know CLUSTRA */

    {

        selector: '.overview-heading'

    },

    {

        selector: '.overview-description',

        delay: 100

    },

    {

        selector: '.overview-pillar',

        stagger: true

    },


    /* How CLUSTRA Works */

    {

        selector: '.workflow-heading'

    },

    {

        selector: '.workflow-visual'

    },

    {

        selector: '.workflow-content',

        delay: 100

    },


    /* Industries */

    {

        selector: '.home-industries-heading'

    },

    {

        selector: '.industry-showcase',

        delay: 100

    },

    {

        selector: '.home-industries-action',

        delay: 100

    },


    /* Frequently Asked Questions */

    {

        selector: '.faq-heading'

    },

    {

        selector: '.faq-filters',

        delay: 100

    },

    {

        selector: '.faq-list'

    },

    {

        selector: '.faq-scan-panel',

        delay: 100

    },


    /* Contact CTA */

    {

        selector: '.contact-cta-content'

    },

    {

        selector: '.contact-cta-visual',

        delay: 100

    }

]);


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