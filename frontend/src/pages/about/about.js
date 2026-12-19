// import './about.css';

/* =========================================
   ABOUT PAGE — MOBILE NAVIGATION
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

// new js

/* =========================================
   ABOUT PAGE — SCROLL REVEAL ANIMATION
   ========================================= */

const aboutRevealElements =
    document.querySelectorAll('.about-reveal');

const aboutReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)');

if (
    'IntersectionObserver' in window &&
    !aboutReducedMotion.matches
) {

    const aboutRevealObserver =
        new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('is-visible');

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

    aboutRevealElements.forEach(element => {

        element.classList.add('reveal-ready');

        aboutRevealObserver.observe(element);

    });

}

/* =========================================
   ABOUT — INTERACTIVE CORE PRINCIPLES
   ========================================= */

const principlePanels = document.querySelectorAll(
    '.principle-panel'
);

const principleIndicators = document.querySelectorAll(
    '.principle-indicator'
);

function activatePrinciple(index) {

    principlePanels.forEach((panel, panelIndex) => {

        const isActive = panelIndex === index;

        panel.classList.toggle('active', isActive);

        panel.setAttribute(
            'aria-expanded',
            String(isActive)
        );

    });

    principleIndicators.forEach((indicator, indicatorIndex) => {

        const isActive = indicatorIndex === index;

        indicator.classList.toggle('active', isActive);

        indicator.setAttribute(
            'aria-pressed',
            String(isActive)
        );

    });

}


/* PANEL CLICK */

principlePanels.forEach((panel, index) => {

    panel.addEventListener('click', () => {

        activatePrinciple(index);

    });

});


/* INDICATOR CLICK */

principleIndicators.forEach((indicator, index) => {

    indicator.addEventListener('click', () => {

        activatePrinciple(index);

    });

});

/* ==========================================
   EXPERIENCE CLUSTRA — INTERACTIVE SHOWCASE
   ========================================== */

const experienceSection = document.querySelector(
    '.clustra-experience'
);

if (experienceSection) {

    const experienceData = [

        {
            title: 'Know where your employees are.',

            descriptionOne:
                'In large workplaces, employees often move between departments, production areas and other working locations. Keeping track of their whereabouts through manual communication can be time-consuming and inefficient.',

            descriptionTwo:
                'CLUSTRA helps organisations understand employee locations, making it easier to coordinate teams, locate personnel and maintain better workplace awareness.',

            example:
                'A factory supervisor needs to locate an employee who frequently moves between the production floor and warehouse. Employee location information can help reduce the time spent searching or contacting multiple departments.'
        },

        {
            title: 'Understand how your workforce is distributed.',

            descriptionOne:
                'Managing employees across different working areas requires more than knowing who is present. Organisations also need to understand where their employees are positioned throughout the workplace.',

            descriptionTwo:
                'Workforce location information can help management understand employee distribution, identify areas requiring attention and coordinate available personnel more effectively.',

            example:
                'An operations manager needs to understand how employees are distributed across production, storage and dispatch areas before coordinating the next shift.'
        },

        {
            title: 'Make better decisions with workforce information.',

            descriptionOne:
                'Effective workplace management depends on having relevant information when decisions need to be made. Employee location and distribution information can provide valuable context for planning activities, coordinating teams and responding to unexpected situations.',

            descriptionTwo:
                'This supports a more informed approach to workforce management, operational efficiency and employee safety.',

            example:
                'When an unexpected issue occurs in a production area, management can use available workforce location information to understand which employees may be affected and coordinate an appropriate response.'
        }

    ];


    /* ELEMENTS */

    const experienceTabs = Array.from(
        experienceSection.querySelectorAll('.experience-tab')
    );

    const experienceDots = Array.from(
        experienceSection.querySelectorAll('.experience-dot')
    );

    const experienceContent = document.getElementById(
        'experience-content'
    );

    const experienceScreen = document.getElementById(
        'experience-screen'
    );

    const experiencePanel = document.getElementById(
        'experience-panel'
    );

    let experienceIndex = 0;


    /* VISUAL 1 — EMPLOYEE LOCATION TRACKING */

    function createExperienceMap() {

        const zones = [
            { x: 8, y: 8, name: 'Production' },
            { x: 205, y: 8, name: 'Warehouse' },
            { x: 8, y: 138, name: 'Administration' },
            { x: 205, y: 138, name: 'Dispatch' }
        ];

        const points = [
            [40, 65],
            [85, 100],
            [150, 70],
            [165, 105],
            [245, 60],
            [300, 90],
            [350, 65],
            [55, 195],
            [145, 220],
            [250, 200],
            [345, 220]
        ];

        return `
            <h4 class="experience-screen-title">
                Workplace Location Overview
            </h4>

            <svg class="experience-map"
                 viewBox="0 0 400 260"
                 role="img"
                 aria-label="Illustrative workplace map showing employee locations">

                ${zones.map(zone => `
                    <rect
                        x="${zone.x}"
                        y="${zone.y}"
                        width="187"
                        height="120"
                        rx="6"
                        class="experience-map-zone"
                    />

                    <text
                        x="${zone.x + 12}"
                        y="${zone.y + 20}"
                        class="experience-map-label">
                        ${zone.name}
                    </text>
                `).join('')}

                ${points.map(point => `
                    <circle
                        cx="${point[0]}"
                        cy="${point[1]}"
                        r="5"
                        class="experience-map-point"
                    />
                `).join('')}

                <circle
                    cx="85"
                    cy="100"
                    r="11"
                    class="experience-map-pulse"
                />

                <path
                    d="M85 93 L85 76"
                    stroke="#102a43"
                    stroke-width="1.5"
                />

                <rect
                    x="40"
                    y="38"
                    width="116"
                    height="38"
                    rx="5"
                    fill="#102a43"
                />

                <text
                    x="50"
                    y="53"
                    font-size="10"
                    fill="#ffffff">
                    Employee 024
                </text>

                <text
                    x="50"
                    y="66"
                    font-size="9"
                    fill="#83dcd1">
                    Production Area
                </text>

            </svg>

            <div class="experience-map-legend">
                <span></span>
                Example employee locations
            </div>
        `;
    }


    /* VISUAL 2 — WORKFORCE DISTRIBUTION */

    function createExperienceChart() {

        const areas = [
            { name: 'Production', employees: 42 },
            { name: 'Warehouse', employees: 26 },
            { name: 'Administration', employees: 18 },
            { name: 'Dispatch', employees: 12 }
        ];

        return `
            <h4 class="experience-screen-title">
                Workforce Distribution by Area
            </h4>

            <div class="experience-chart">

                ${areas.map((area, index) => `
                    <div class="experience-chart-row">

                        <div class="experience-chart-label">

                            <span>${area.name}</span>

                            <strong>
                                ${area.employees} employees
                            </strong>

                        </div>

                        <div class="experience-bar-track">

                            <div
                                class="experience-bar-fill"
                                style="
                                    --bar-width:
                                    ${(area.employees / 50) * 100}%;
                                    animation-delay:
                                    ${index * 0.12}s;
                                ">
                            </div>

                        </div>

                    </div>
                `).join('')}

            </div>

            <p class="experience-chart-note">
                Example distribution of 98 employees across
                four working areas. Chart scale: 0–50 employees.
            </p>
        `;
    }


    /* VISUAL 3 — OPERATIONAL DECISION-MAKING */

    function createExperienceDecisionFlow() {

        return `
            <h4 class="experience-screen-title">
                From Information to Action
            </h4>

            <div class="experience-decision-flow">

                <div class="experience-decision-item">

                    <div class="experience-decision-icon">

                        <svg viewBox="0 0 24 24"
                             fill="none"
                             stroke="currentColor"
                             stroke-width="1.6"
                             stroke-linecap="round"
                             stroke-linejoin="round"
                             aria-hidden="true">

                            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/>
                            <circle cx="12" cy="10" r="2.5"/>

                        </svg>

                    </div>

                    <div>
                        <h4>Understand Employee Locations</h4>

                        <p>
                            Identify where employees are
                            positioned within the workplace.
                        </p>
                    </div>

                </div>

                <div class="experience-decision-item">

                    <div class="experience-decision-icon">

                        <svg viewBox="0 0 24 24"
                             fill="none"
                             stroke="currentColor"
                             stroke-width="1.6"
                             stroke-linecap="round"
                             stroke-linejoin="round"
                             aria-hidden="true">

                            <circle cx="9" cy="7" r="3"/>
                            <path d="M3 21v-3a6 6 0 0 1 12 0v3"/>
                            <path d="M16 4a3 3 0 0 1 0 6"/>
                            <path d="M21 21v-3a6 6 0 0 0-4-5.5"/>

                        </svg>

                    </div>

                    <div>
                        <h4>Assess Workforce Distribution</h4>

                        <p>
                            Understand which teams and
                            working areas may be affected.
                        </p>
                    </div>

                </div>

                <div class="experience-decision-item">

                    <div class="experience-decision-icon">

                        <svg viewBox="0 0 24 24"
                             fill="none"
                             stroke="currentColor"
                             stroke-width="1.6"
                             stroke-linecap="round"
                             stroke-linejoin="round"
                             aria-hidden="true">

                            <rect x="5" y="4"
                                  width="14" height="17"
                                  rx="2"/>

                            <rect x="9" y="2"
                                  width="6" height="4"
                                  rx="1" fill="#e8f5f4"/>

                            <path d="M9 13l2 2 4-4"/>

                        </svg>

                    </div>

                    <div>
                        <h4>Coordinate an Appropriate Response</h4>

                        <p>
                            Use available workforce information
                            to support operational decisions.
                        </p>
                    </div>

                </div>

            </div>
        `;
    }


    /* UPDATE CONTENT AND VISUALS */

    function updateExperience(index) {

        experienceIndex =
            (index + experienceData.length) %
            experienceData.length;

        const data = experienceData[experienceIndex];

        document.getElementById(
            'experience-number'
        ).textContent =
            `0${experienceIndex + 1} / 03`;

        document.getElementById(
            'experience-title'
        ).textContent = data.title;

        document.getElementById(
            'experience-description-one'
        ).textContent = data.descriptionOne;

        document.getElementById(
            'experience-description-two'
        ).textContent = data.descriptionTwo;

        document.getElementById(
            'experience-example-text'
        ).textContent = data.example;


        /* UPDATE ACTIVE TAB */

        experienceTabs.forEach((tab, tabIndex) => {

            const isActive =
                tabIndex === experienceIndex;

            tab.classList.toggle('active', isActive);

            tab.setAttribute(
                'aria-selected',
                String(isActive)
            );

            tab.tabIndex = isActive ? 0 : -1;

        });

        experiencePanel.setAttribute(
            'aria-labelledby',
            `experience-tab-${experienceIndex}`
        );


        /* UPDATE PAGINATION */

        experienceDots.forEach((dot, dotIndex) => {

            const isActive =
                dotIndex === experienceIndex;

            dot.classList.toggle('active', isActive);

            dot.setAttribute(
                'aria-pressed',
                String(isActive)
            );

        });


        /* UPDATE VISUAL */

        const visuals = [
            createExperienceMap,
            createExperienceChart,
            createExperienceDecisionFlow
        ];

        experienceScreen.innerHTML =
            visuals[experienceIndex]();


        /* RESTART CONTENT ANIMATION */

        experienceContent.classList.remove(
            'experience-enter'
        );

        experienceScreen.classList.remove(
            'experience-enter'
        );

        void experienceContent.offsetWidth;
        void experienceScreen.offsetWidth;

        experienceContent.classList.add(
            'experience-enter'
        );

        experienceScreen.classList.add(
            'experience-enter'
        );

    }


    /* TAB CLICK EVENTS */

    experienceTabs.forEach((tab, index) => {

        tab.addEventListener('click', () => {

            updateExperience(index);

        });

        tab.addEventListener('keydown', event => {

            let nextIndex = index;

            if (event.key === 'ArrowRight') {

                nextIndex =
                    (index + 1) % experienceTabs.length;

            } else if (event.key === 'ArrowLeft') {

                nextIndex =
                    (index - 1 + experienceTabs.length) %
                    experienceTabs.length;

            } else if (event.key === 'Home') {

                nextIndex = 0;

            } else if (event.key === 'End') {

                nextIndex = experienceTabs.length - 1;

            } else {

                return;

            }

            event.preventDefault();

            updateExperience(nextIndex);

            experienceTabs[nextIndex].focus();

        });

    });


    /* DOT NAVIGATION */

    experienceDots.forEach((dot, index) => {

        dot.addEventListener('click', () => {

            updateExperience(index);

        });

    });


    /* PREVIOUS AND NEXT BUTTONS */

    document.getElementById(
        'experience-prev'
    ).addEventListener('click', () => {

        updateExperience(experienceIndex - 1);

    });

    document.getElementById(
        'experience-next'
    ).addEventListener('click', () => {

        updateExperience(experienceIndex + 1);

    });


    /* INITIAL DISPLAY */

    updateExperience(0);

}

/* =========================================
   PURPOSE SECTION — REPEATABLE IMAGE REVEAL
   ========================================= */

(function initializePurposeAnimation() {

    const purposeSection = document.querySelector(
        '.clustra-purpose'
    );

    if (!purposeSection) return;

    if (!('IntersectionObserver' in window)) return;

    const purposeMotionPreference = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    if (purposeMotionPreference.matches) return;


    /* Remove previous animations from this section only */

    purposeSection.querySelectorAll(
        '.clustra-purpose-visual, ' +
        '.clustra-purpose-content'
    ).forEach(element => {

        element.classList.remove('about-reveal');

    });


    /* Enable cinematic animation */

    purposeSection.classList.add(
        'purpose-motion-ready'
    );


    /* Repeat animation whenever section re-enters view */

    const purposeObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                entry.target.classList.toggle(
                    'is-purpose-visible',
                    entry.isIntersecting
                );

            });

        },

        {
            threshold: 0
        }

    );

    purposeObserver.observe(purposeSection);

})();

/* =========================================
   CORE PRINCIPLES — REPEATABLE ANIMATION
   ========================================= */

(function initializePrinciplesAnimation() {

    const principlesSection = document.querySelector(
        '.clustra-principles'
    );

    if (!principlesSection) return;

    if (!('IntersectionObserver' in window)) return;

    const motionPreference = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    if (motionPreference.matches) return;


    /* Remove previous entrance animation */

    principlesSection.querySelectorAll(
        '.principles-heading, .principles-panels'
    ).forEach(element => {

        element.classList.remove('about-reveal');

    });


    /* Enable advanced animations */

    principlesSection.classList.add(
        'principles-motion-ready'
    );


    /* Assign sequential animation delay */

    principlesSection.querySelectorAll(
        '.principle-panel'
    ).forEach((panel, index) => {

        panel.style.setProperty(
            '--principle-delay',
            `${index * 90}ms`
        );

    });


    /* Register elements */

    const principlesElements =
        principlesSection.querySelectorAll(
            '.principles-heading, .principles-panels'
        );


    /* Repeat animation on every viewport entry */

    const principlesObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        'principles-visible'
                    );

                } else if (
                    !entry.target.contains(
                        document.activeElement
                    )
                ) {

                    entry.target.classList.remove(
                        'principles-visible'
                    );

                }

            });

        },

        {
            threshold: 0.08
        }

    );


    principlesElements.forEach(element => {

        principlesObserver.observe(element);

    });

})();


/* =========================================
   EXPERIENCE CLUSTRA — REPEATABLE ANIMATIONS
   ========================================= */

(function initializeExperienceAnimations() {

    const experienceSection = document.querySelector(
        '.clustra-experience'
    );

    if (!experienceSection) return;

    if (!('IntersectionObserver' in window)) return;

    const motionPreference = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    if (motionPreference.matches) return;


    /* Remove previous heading animation */

    const experienceHeading =
        experienceSection.querySelector(
            '.experience-heading'
        );

    if (experienceHeading) {

        experienceHeading.classList.remove(
            'about-reveal'
        );

    }


    /* Enable new animation system */

    experienceSection.classList.add(
        'experience-motion-ready'
    );


    /* Observe existing section elements */

    const experienceElements =
        experienceSection.querySelectorAll(

            '.experience-heading, ' +
            '.experience-tabs, ' +
            '.experience-grid'

        );


    const experienceObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        'experience-visible'
                    );

                } else if (
                    !entry.target.contains(
                        document.activeElement
                    )
                ) {

                    entry.target.classList.remove(
                        'experience-visible'
                    );

                }

            });

        },

        {
            threshold: 0.08
        }

    );


    experienceElements.forEach(element => {

        experienceObserver.observe(element);

    });


    /* =========================================
       TAB SWITCHING ANIMATION
       ========================================= */

    const experienceTitle = document.getElementById(
        'experience-title'
    );

    const experienceContent = document.getElementById(
        'experience-content'
    );

    const experienceGrid = experienceSection.querySelector(
        '.experience-grid'
    );


    if (
        experienceTitle &&
        experienceContent &&
        experienceGrid &&
        'MutationObserver' in window
    ) {

        let previousTitle =
            experienceTitle.textContent.trim();


        const experienceChangeObserver =
            new MutationObserver(() => {

                const currentTitle =
                    experienceTitle.textContent.trim();

                if (currentTitle === previousTitle) return;

                previousTitle = currentTitle;

                if (motionPreference.matches) return;

                if (
                    !experienceGrid.classList.contains(
                        'experience-visible'
                    )
                ) return;


                experienceContent.classList.remove(
                    'experience-tab-changed'
                );


                /* Restart text animation */

                void experienceContent.offsetWidth;


                experienceContent.classList.add(
                    'experience-tab-changed'
                );

            });


        experienceChangeObserver.observe(
            experienceTitle,
            {
                childList: true,
                characterData: true,
                subtree: true
            }
        );

    }

})();


/* =========================================
   ABOUT US — OVERALL PAGE ANIMATION SYSTEM
   ========================================= */

(function initializeAboutPageAnimations() {

    const aboutHero = document.querySelector(
        '.about-hero'
    );

    if (!aboutHero) return;

    if (
        document.body.classList.contains(
            'clustra-about'
        )
    ) return;

    document.body.classList.add(
        'clustra-about'
    );


    /* Animation preferences */

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    const desktopView = window.matchMedia(
        '(min-width: 1200px)'
    );


    /* =========================================
       1. SCROLL PROGRESS INDICATOR
       ========================================= */

    const progressContainer =
        document.createElement('div');

    progressContainer.className =
        'about-scroll-progress';

    progressContainer.setAttribute(
        'aria-hidden',
        'true'
    );

    const progressBar =
        document.createElement('div');

    progressBar.className =
        'about-scroll-progress-bar';

    progressContainer.appendChild(progressBar);

    document.body.appendChild(progressContainer);


    /* =========================================
       2. AMBIENT BACKGROUND LAYERS
       ========================================= */

    const ambientSections = document.querySelectorAll(

        '.clustra-purpose, ' +
        '.clustra-direction, ' +
        '.clustra-experience'

    );

    const ambientLayers = [];

    ambientSections.forEach(section => {

        section.classList.add(
            'about-ambient-section'
        );

        const layer =
            document.createElement('div');

        layer.className = 'about-ambient-layer';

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
       3. HERO REPLAY ANIMATION
       ========================================= */

    if (
        'IntersectionObserver' in window &&
        !reducedMotion.matches
    ) {

        const heroObserver =
            new IntersectionObserver(

                entries => {

                    entries.forEach(entry => {

                        entry.target.classList.toggle(

                            'about-hero-reset',

                            !entry.isIntersecting &&
                            !reducedMotion.matches

                        );

                    });

                },

                {
                    threshold: 0.08
                }

            );

        heroObserver.observe(aboutHero);

    }


    /* =========================================
       4. CTA — HOMEPAGE STYLE SCROLL REVEAL
       ========================================= */

    const aboutCTA = document.querySelector(
        '.home-contact-cta .contact-cta-wrapper'
    );

    if (
        aboutCTA &&
        'IntersectionObserver' in window &&
        !reducedMotion.matches
    ) {

        aboutCTA.classList.add(
            'about-cta-motion-ready'
        );

        const ctaObserver =
            new IntersectionObserver(

                entries => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                'about-cta-visible'
                            );

                        } else if (
                            !entry.target.contains(
                                document.activeElement
                            )
                        ) {

                            entry.target.classList.remove(
                                'about-cta-visible'
                            );

                        }

                    });

                },

                {
                    threshold: 0.12
                }

            );

        ctaObserver.observe(aboutCTA);

    }


    /* =========================================
       5. SCROLL PROGRESS AND PARALLAX
       ========================================= */

    let frameRequested = false;

    function updateAboutScrollEffects() {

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


        /* Desktop background movement */

        if (
            desktopView.matches &&
            !reducedMotion.matches
        ) {

            ambientLayers.forEach(({ section, layer }) => {

                const rect =
                    section.getBoundingClientRect();

                if (
                    rect.bottom < 0 ||
                    rect.top > window.innerHeight
                ) return;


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

                    '--about-ambient-offset',

                    `${movement}px`

                );

            });

        } else {

            ambientLayers.forEach(({ layer }) => {

                layer.style.setProperty(
                    '--about-ambient-offset',
                    '0px'
                );

            });

        }

        frameRequested = false;

    }


    function requestAboutUpdate() {

        if (frameRequested) return;

        frameRequested = true;

        requestAnimationFrame(
            updateAboutScrollEffects
        );

    }


    /* =========================================
       6. EVENT LISTENERS
       ========================================= */

    window.addEventListener(

        'scroll',

        requestAboutUpdate,

        {
            passive: true
        }

    );

    window.addEventListener(
        'resize',
        requestAboutUpdate
    );

    window.addEventListener(
        'load',
        requestAboutUpdate
    );

    window.addEventListener(
        'pageshow',
        requestAboutUpdate
    );


    reducedMotion.addEventListener(
        'change',
        requestAboutUpdate
    );

    desktopView.addEventListener(
        'change',
        requestAboutUpdate
    );


    if ('ResizeObserver' in window) {

        const aboutResizeObserver =
            new ResizeObserver(
                requestAboutUpdate
            );

        aboutResizeObserver.observe(
            document.body
        );

    }

    requestAboutUpdate();

})();