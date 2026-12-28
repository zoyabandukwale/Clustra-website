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


/* =========================================
   CLUSTRA — EMERGENCY RESPONSE SIMULATION
   ========================================= */

(function initializeEmergencySimulation() {

    const section = document.getElementById('emergency-response');

    if (!section) return;

    const canvas = document.getElementById('emergency-canvas');
    const startButton = document.getElementById('emergency-start');
    const playButton = document.getElementById('emergency-play-pause');
    const controls = document.getElementById('emergency-controls');
    const stepsContainer = document.getElementById('emergency-steps');
    const status = document.getElementById('emergency-status');
    const caption = document.getElementById('emergency-caption');
    const progress = document.getElementById('emergency-progress');
    const timeDisplay = document.getElementById('emergency-time');

    const steps = section.querySelectorAll('.emergency-step');

    if (
        !canvas ||
        !startButton ||
        !playButton ||
        !controls ||
        !stepsContainer ||
        !status ||
        !caption ||
        !progress ||
        !timeDisplay
    ) return;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const duration = 28;

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    let elapsed = 0;
    let playing = false;
    let animationFrame = null;
    let lastTimestamp = null;
    let previousPhase = -1;


    /* =========================================
       ANIMATION HELPERS
       ========================================= */

    function mix(a, b, amount) {
        return a + (b - a) * amount;
    }

    function smooth(value) {

        const x = Math.max(0, Math.min(1, value));

        return x * x * (3 - 2 * x);

    }

    function project(x, y, z = 0) {

        return [
            392 + (x - y) * 35,
            87 + (x + y) * 18 - z * 40
        ];

    }

    function polygon(points, fill, stroke) {

        ctx.beginPath();

        points.forEach((point, index) => {

            if (index === 0) {
                ctx.moveTo(point[0], point[1]);
            } else {
                ctx.lineTo(point[0], point[1]);
            }

        });

        ctx.closePath();

        ctx.fillStyle = fill;
        ctx.fill();

        if (stroke) {

            ctx.strokeStyle = stroke;
            ctx.lineWidth = 1.3;
            ctx.stroke();

        }

    }

    function plane(x, y, w, d, z, color, stroke) {

        polygon(
            [
                project(x, y, z),
                project(x + w, y, z),
                project(x + w, y + d, z),
                project(x, y + d, z)
            ],
            color,
            stroke
        );

    }

    function box(
        x, y, w, d, h,
        top, front, side,
        z = 0
    ) {

        polygon(
            [
                project(x, y + d, z),
                project(x + w, y + d, z),
                project(x + w, y + d, z + h),
                project(x, y + d, z + h)
            ],
            front
        );

        polygon(
            [
                project(x + w, y, z),
                project(x + w, y + d, z),
                project(x + w, y + d, z + h),
                project(x + w, y, z + h)
            ],
            side
        );

        plane(x, y, w, d, z + h, top);

    }

    function line(points, color, width = 2, dash = []) {

        ctx.beginPath();

        points.forEach((point, index) => {

            if (index === 0) {
                ctx.moveTo(point[0], point[1]);
            } else {
                ctx.lineTo(point[0], point[1]);
            }

        });

        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';

        ctx.setLineDash(dash);
        ctx.stroke();
        ctx.setLineDash([]);

    }

    function ellipse(x, y, rx, ry, color, stroke) {

        ctx.beginPath();

        ctx.ellipse(
            x, y, rx, ry,
            0, 0, Math.PI * 2
        );

        if (color) {

            ctx.fillStyle = color;
            ctx.fill();

        }

        if (stroke) {

            ctx.strokeStyle = stroke;
            ctx.lineWidth = 2;
            ctx.stroke();

        }

    }

    function roundedRect(x, y, w, h, radius, fill, stroke) {

        ctx.beginPath();

        if (typeof ctx.roundRect === 'function') {

            ctx.roundRect(x, y, w, h, radius);

        } else {

            ctx.rect(x, y, w, h);

        }

        ctx.fillStyle = fill;
        ctx.fill();

        if (stroke) {

            ctx.strokeStyle = stroke;
            ctx.lineWidth = 1.5;
            ctx.stroke();

        }

    }

    function text(
        value, x, y,
        size = 19,
        color = '#d4e5eb',
        weight = 500
    ) {

        ctx.font = `${weight} ${size}px Arial, sans-serif`;
        ctx.fillStyle = color;
        ctx.fillText(value, x, y);

    }

    function label(value, x, y, color = '#8ce0d1') {

        ctx.font = '600 17px Arial, sans-serif';

        const width = ctx.measureText(value).width + 22;

        roundedRect(
            x - width / 2,
            y - 22,
            width,
            29,
            5,
            '#102a43ed',
            color
        );

        text(
            value,
            x - width / 2 + 11,
            y - 2,
            17,
            color,
            600
        );

    }


    /* =========================================
       INDUSTRIAL MACHINERY
       ========================================= */

    function drawMachine(x, y) {

        box(
            x, y, 1.55, 1.1, 0.22,
            '#859ba3', '#526d78', '#3b5967'
        );

        box(
            x + 0.12, y + 0.12,
            1.31, 0.88, 0.93,
            '#b5c7ca', '#69858e', '#4b6a79',
            0.22
        );

        box(
            x + 0.28, y + 0.24,
            0.83, 0.53, 0.12,
            '#28495a', '#1d394c', '#183746',
            1.15
        );

        box(
            x + 1.05, y + 0.14,
            0.19, 0.22, 0.28,
            '#84e1d1', '#347c7a', '#296465',
            1.15
        );

    }

    function drawShelves(x, y) {

        for (let n = 0; n < 3; n++) {

            box(
                x, y + n * 0.57,
                1.4, 0.48, 0.17,
                '#6c8d96', '#486674', '#335262',
                0.08
            );

            for (let k = 0; k < 2; k++) {

                box(
                    x + 0.08 + k * 0.65,
                    y + n * 0.57 + 0.04,
                    0.55, 0.39, 0.65,
                    '#b6a17e', '#8e7959', '#735d45',
                    0.25
                );

            }

        }

    }


    /* =========================================
       ANIMATED WORKERS
       ========================================= */

    function drawWorker(
        x, y, index,
        highlighted = false,
        walking = false,
        responder = false
    ) {

        const p = project(x, y);

        const px = p[0];
        const py = p[1];

        const sway = walking && !reducedMotion
            ? Math.sin(elapsed * 13 + index) * 5
            : 0;

        const skinColors = [
            '#c99774',
            '#80533d',
            '#c5a68c',
            '#94644c'
        ];

        ellipse(
            px, py + 2,
            12, 6,
            '#081b2e55'
        );


        /* Highlight the trapped employee */

        if (highlighted) {

            const pulse = reducedMotion
                ? 0
                : Math.sin(elapsed * 4) * 3;

            ellipse(
                px,
                py,
                23 + pulse,
                11 + pulse * 0.35,
                '#ff725536',
                '#ff9477'
            );

        }


        /* Legs */

        line(
            [
                [px - 4, py - 12],
                [px - 6 + sway, py]
            ],
            '#203c52',
            5
        );

        line(
            [
                [px + 4, py - 12],
                [px + 6 - sway, py]
            ],
            '#203c52',
            5
        );


        /* Arms */

        line(
            [
                [px - 6, py - 31],
                [px - 12, py - 17]
            ],
            '#a8b8bb',
            4
        );

        line(
            [
                [px + 6, py - 31],
                [px + 12, py - 17]
            ],
            '#a8b8bb',
            4
        );


        /* Safety jacket */

        roundedRect(
            px - 8,
            py - 36,
            16,
            25,
            4,
            responder ? '#3cb8b4' : '#e6b85a'
        );

        line(
            [
                [px - 6, py - 24],
                [px + 6, py - 24]
            ],
            '#e9f1e8',
            3
        );


        /* Head and helmet */

        ellipse(
            px, py - 42,
            7, 8,
            skinColors[index % 4]
        );

        ellipse(
            px, py - 46,
            9, 5,
            responder ? '#e7f7f5' : '#f2d185'
        );

        line(
            [
                [px - 10, py - 43],
                [px + 10, py - 43]
            ],
            responder ? '#e7f7f5' : '#f2d185',
            3
        );


        /* Employee identification label */

        if (highlighted) {

            line(
                [
                    [px, py - 52],
                    [px, py - 64]
                ],
                '#ff997e',
                2
            );

            label(
                'Worker 01 - Needs Help',
                px,
                py - 65,
                '#ffb199'
            );

        }

    }


    /* =========================================
       WORKER MOVEMENT PATHS
       ========================================= */

    const origins = [
        [2.8, 3.0],
        [4.3, 3.15],
        [7.9, 3.2],
        [3.2, 7.1]
    ];

    const destinations = [
        [6.4, 8.2],
        [7.5, 8.2],
        [8.6, 8.2],
        [5.5, 8.2]
    ];

    const evacuationStarts = [
        99,
        5.0,
        5.4,
        5.7
    ];

    const waypoints = [
        [],
        [[4.6, 5.8], [7.5, 6.4]],
        [[7.9, 5.8], [8.6, 6.7]],
        [[4.2, 7.6]]
    ];

    function along(points, amount) {

        const position = Math.min(
            points.length - 1,
            Math.max(0, amount) * (points.length - 1)
        );

        const index = Math.min(
            points.length - 2,
            Math.floor(position)
        );

        const fraction = smooth(position - index);

        return [
            mix(
                points[index][0],
                points[index + 1][0],
                fraction
            ),
            mix(
                points[index][1],
                points[index + 1][1],
                fraction
            )
        ];

    }


    /* =========================================
       DRAW THE COMPLETE 3D WORKPLACE
       ========================================= */

    function drawScene(stage) {

        ctx.clearRect(0, 0, 780, 528);

        const gradient = ctx.createLinearGradient(
            0, 0, 0, 528
        );

        gradient.addColorStop(0, '#102a43');
        gradient.addColorStop(1, '#1f465a');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 780, 528);

        ctx.save();


        /* Smooth camera movement */

        let zoom = 1;

        if (!reducedMotion) {

            if (stage === 1) {

                zoom = 1 + 0.1 * smooth(
                    (elapsed - 4) / 2
                );

            } else if (stage === 2) {

                zoom = 1.1;

            } else if (stage === 3) {

                zoom = 1 + 0.1 * (
                    1 - smooth((elapsed - 16) / 3)
                );

            }

        }

        ctx.translate(390, 270);
        ctx.scale(zoom, zoom);
        ctx.translate(-390, -270);


        /* Factory floor */

        box(
            0.15, 0.15, 9.7, 9.7, 0.22,
            '#36596a', '#1b3b50', '#27485a',
            -0.22
        );

        for (let n = 1; n < 10; n++) {

            line(
                [project(n, 0.2), project(n, 9.8)],
                '#95b7bd25',
                1
            );

            line(
                [project(0.2, n), project(9.8, n)],
                '#95b7bd25',
                1
            );

        }


        /* Factory walls */

        box(
            0.2, 0.2, 9.6, 0.2, 0.9,
            '#627e8a', '#3e606f', '#466777'
        );

        box(
            0.2, 0.2, 0.2, 9.6, 0.9,
            '#627e8a', '#3e606f', '#466777'
        );


        /* Production and storage zones */

        plane(
            0.65, 0.65, 5.05, 4.5, 0.014,
            '#4a6b79', '#72929d'
        );

        plane(
            6.05, 0.65, 3.2, 4.5, 0.014,
            '#415e6c', '#78939e'
        );


        /* Assembly area */

        plane(
            4.8, 7.25, 4.55, 2.1, 0.019,
            '#28655f', '#7ed1ba'
        );

        line(
            [
                project(1, 5.85),
                project(9, 5.85)
            ],
            '#d7c282b0',
            2,
            [8, 6]
        );


        /* Hazard zone highlight */

        if (stage >= 1) {

            plane(
                0.67, 0.68, 5.0, 4.45, 0.029,
                '#c0563b55',
                '#ff9c78'
            );

            const hazardPosition = project(2.2, 2.25);

            const pulse = reducedMotion
                ? 0
                : Math.sin(elapsed * 3) * 12;

            ellipse(
                hazardPosition[0],
                hazardPosition[1],
                65 + pulse,
                30 + pulse * 0.42,
                '#f17e4b20',
                '#ffae86'
            );

        }


        /* Objects arranged by depth */

        const objects = [

            {
                x: 1.1,
                y: 1.1,
                draw: () => drawMachine(1.1, 1.1)
            },

            {
                x: 3.1,
                y: 1.1,
                draw: () => drawMachine(3.1, 1.1)
            },

            {
                x: 6.4,
                y: 1.1,
                draw: () => drawShelves(6.4, 1.1)
            },

            {
                x: 1,
                y: 7,
                draw: () => {

                    box(
                        1, 7, 1.6, 0.75, 0.65,
                        '#7996a1',
                        '#557583',
                        '#3b5d6d'
                    );

                    box(
                        1.2, 7.1, 0.85, 0.12, 0.42,
                        '#70c8c1',
                        '#17394c',
                        '#2b5867',
                        0.65
                    );

                }
            }

        ];


        /* Employee movement during evacuation */

        origins.forEach((origin, index) => {

            let movement = 0;

            if (index === 0) {

                /* The first employee remains trapped */

                if (stage === 3) {

                    movement = reducedMotion
                        ? Number(elapsed >= 26)
                        : smooth((elapsed - 22) / 4);

                }

            } else if (stage >= 1) {

                movement = reducedMotion
                    ? Number(elapsed >= 9.7)
                    : smooth(
                        (elapsed - evacuationStarts[index]) / 4
                    );

            }

            const route = index === 0

                ? [
                    origin,
                    [3.1, 5.5],
                    [6.4, 6.7],
                    destinations[index]
                ]

                : [
                    origin,
                    ...waypoints[index],
                    destinations[index]
                ];

            let [x, y] = along(route, movement);


            /* Normal working movements */

            if (
                stage === 0 &&
                !reducedMotion &&
                playing
            ) {

                x += Math.sin(elapsed * 2.1 + index) * 0.18;

                y += Math.cos(elapsed * 1.4 + index) * 0.11;

            }

            objects.push({

                x,
                y,

                draw: () => drawWorker(

                    x,
                    y,
                    index,

                    stage >= 2 &&
                    index === 0 &&
                    movement < 0.98,

                    movement > 0 &&
                    movement < 1

                )

            });

        });


        /* Emergency responder */

        if (stage === 3) {

            const inbound = reducedMotion

                ? Number(elapsed >= 21)

                : smooth((elapsed - 16) / 5);

            const outbound = reducedMotion

                ? Number(elapsed >= 26)

                : smooth((elapsed - 22) / 4);

            const responseRoute = [

                [1.8, 7.0],
                [2.4, 5.8],
                [3.1, 4.3],
                [3.15, 3.3]

            ];

            const returnRoute = [

                [3.15, 3.3],
                [3.4, 5.5],
                [6.1, 6.8],
                [6.0, 7.65]

            ];

            const [x, y] = outbound > 0

                ? along(returnRoute, outbound)

                : along(responseRoute, inbound);

            objects.push({

                x,
                y,

                draw: () => drawWorker(

                    x,
                    y,
                    2,
                    false,

                    (inbound > 0 && inbound < 1) ||
                    (outbound > 0 && outbound < 1),

                    true

                )

            });

        }


        /* Render objects in correct 3D order */

        objects

            .sort(
                (a, b) => (a.x + a.y) - (b.x + b.y)
            )

            .forEach(object => object.draw());


        /* Machine malfunction smoke */

        if (stage >= 1) {

            const smokePosition = project(
                1.9, 1.7, 1.14
            );

            for (let i = 0; i < 5; i++) {

                const cycle = reducedMotion

                    ? i * 0.2

                    : (elapsed * 0.36 + i * 0.2) % 1;

                ellipse(

                    smokePosition[0] +
                    Math.sin(i * 2.2 + cycle) * 12,

                    smokePosition[1] -
                    cycle * 64,

                    8 + cycle * 14,

                    6 + cycle * 11,

                    `rgba(190,202,207,${0.32 * (1 - cycle)})`

                );

            }

        }


        /* Scene labels */

        if (stage === 0) {

            const p = project(3, 1.0, 1.5);

            label(
                'Production Zone',
                p[0] - 80,
                p[1] + 12
            );

        }

        if (stage === 1) {

            const p = project(1.5, 1.0, 1.55);

            label(
                'Hazard Reported',
                p[0] - 5,
                p[1] + 8,
                '#ffd394'
            );

        }

        if (stage >= 1) {

            const p = project(7, 9.15);

            label(
                'Assembly Area',
                p[0],
                p[1] + 42
            );

        }

        ctx.restore();


        /* =========================================
           SIMULATED SAFETY TEAM NOTIFICATION
           ========================================= */

        if (stage === 2) {

            ctx.save();

            ctx.globalAlpha = reducedMotion

                ? 1

                : smooth((elapsed - 10) / 0.8);

            roundedRect(

                450, 18, 307, 121, 11,

                '#102a43f2',

                '#ff9779'

            );

            text(
                'Safety Team Notified',
                465, 46, 22,
                '#f1f7fa', 700
            );

            ellipse(
                475, 76,
                6, 6,
                '#ff9678'
            );

            text(
                '1 Worker May Be Trapped',
                490, 82, 18,
                '#ffb199', 600
            );

            text(
                'Last Location: Production Zone',
                465, 113, 16,
                '#c9dce3'
            );

            ctx.restore();

        }


        /* =========================================
           EMERGENCY RESPONSE STATUS
           ========================================= */

        if (stage === 3) {

            const completed = elapsed >= 26;

            roundedRect(

                450, 18, 307, 106, 11,

                '#102a43f2',

                '#83dcd1'

            );

            text(

                completed

                    ? 'Assistance Completed'

                    : 'Safety Team Responding',

                465, 46, 22,

                '#a8efde',

                700

            );

            text(

                completed

                    ? '4 Workers At Assembly Area'

                    : 'Location Shared With Responders',

                465, 77, 16,

                '#d5e9e8'

            );

            if (completed) {

                text(
                    'Illustrative Outcome',
                    465, 103, 16,
                    '#a7c5d1'
                );

            }

        }

    }


    /* =========================================
       SYNCHRONIZED ANIMATION STAGES
       ========================================= */

    const statusMessages = [

        'Normal operations',

        'Machine incident reported',

        'Employee may be trapped',

        'Safety team responding',

        'Workers accounted for'

    ];

    const captions = [

        'Employees are working in different areas of the facility.',

        'A machine incident occurs. Three employees move away while one remains in the affected area.',

        'The remaining employee is highlighted using location information. The concern is reported to the safety team.',

        'The safety team coordinates assistance using the remaining employee’s location information.',

        'In this simulated scenario, all four employees reach the assembly area after assistance.'

    ];

    function render() {

        const stage =

            elapsed < 4 ? 0 :

            elapsed < 10 ? 1 :

            elapsed < 16 ? 2 : 3;

        const phase = elapsed >= 26 ? 4 : stage;

        if (phase !== previousPhase) {

            status.textContent = statusMessages[phase];

            caption.textContent = captions[phase];

            status.style.color =

                phase === 1 || phase === 2

                    ? '#ffb199'

                    : '#83dcd1';

            steps.forEach((step, index) => {

                step.classList.toggle(
                    'is-active',
                    stage === index + 1
                );

            });

            previousPhase = phase;

        }

        progress.style.width =

            `${(elapsed / duration) * 100}%`;

        timeDisplay.textContent =

            `0:${String(Math.floor(elapsed)).padStart(2, '0')} / 0:28`;

        drawScene(stage);

    }


    /* =========================================
       PLAY, PAUSE AND REPLAY FUNCTIONALITY
       ========================================= */

    function stopAnimation() {

        playing = false;

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

            animationFrame = null;

        }

        lastTimestamp = null;

        playButton.textContent =

            elapsed >= duration ? 'Replay' : 'Play';

    }

    function animationLoop(timestamp) {

        if (!playing) return;

        if (lastTimestamp === null) {

            lastTimestamp = timestamp;

        }

        const delta = Math.min(

            (timestamp - lastTimestamp) / 1000,

            0.1

        );

        lastTimestamp = timestamp;

        elapsed = Math.min(duration, elapsed + delta);

        render();

        if (elapsed >= duration) {

            stopAnimation();

            return;

        }

        animationFrame = requestAnimationFrame(
            animationLoop
        );

    }

    function playAnimation() {

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

            animationFrame = null;

        }

        if (elapsed >= duration) {

            elapsed = 0;

            previousPhase = -1;

        }

        playing = true;

        lastTimestamp = null;

        playButton.textContent = 'Pause';

        render();

        animationFrame = requestAnimationFrame(
            animationLoop
        );

    }


    /* Start animation only after clicking the button */

    startButton.addEventListener('click', function () {

        stopAnimation();

        controls.hidden = false;

        stepsContainer.hidden = false;

        startButton.setAttribute(
            'aria-expanded',
            'true'
        );

        elapsed = 0;

        previousPhase = -1;

        playAnimation();

    });


    /* Pause / Resume / Replay */

    playButton.addEventListener('click', function () {

        if (playing) {

            stopAnimation();

        } else {

            playAnimation();

        }

    });


    /* Pause if the visitor switches browser tabs */

    document.addEventListener('visibilitychange', function () {

        if (document.hidden && playing) {

            stopAnimation();

        }

    });


    /* Initial static workplace preview */

    render();

})();