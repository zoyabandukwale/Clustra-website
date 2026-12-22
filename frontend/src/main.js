/* ==========================================
   CLUSTRA — COMMON COMPONENTS
   ========================================== */

import { loadFooter } from './components/footer/footer.js';

/* Initialize common components */

loadFooter();


/* ==========================================
   CLUSTRA — GLOBAL SCROLL REVEAL SYSTEM
   ========================================== */

const motionPreference = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
);

const registeredElements = new WeakSet();

const pendingElements = new Set();


/* Reveal an element only once */

function revealElement(element) {

    element.classList.add('is-revealed');

    pendingElements.delete(element);

    if (revealObserver) {

        revealObserver.unobserve(element);

    }

}


/* Shared scroll observer */

const revealObserver =
    'IntersectionObserver' in window

        ? new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        revealElement(entry.target);

                    }

                });

            },

            {

                threshold: 0,

                rootMargin: '0px 0px -20px 0px'

            }

        )

        : null;


/* ==========================================
   REGISTER PAGE ANIMATIONS
   ========================================== */

export function registerClustraReveals(groups) {

    if (!revealObserver || motionPreference.matches) {

        return;

    }

    const staggerDuration = parseFloat(

        getComputedStyle(document.documentElement)
            .getPropertyValue('--clustra-reveal-stagger')

    ) || 100;


    groups.forEach(group => {

        const elements = document.querySelectorAll(
            group.selector
        );

        elements.forEach((element, index) => {

            if (

                registeredElements.has(element) ||

                element.closest('[hidden]')

            ) {

                return;

            }

            registeredElements.add(element);

            pendingElements.add(element);


            /* Calculate animation delay */

            const delay =

                (group.delay || 0) +

                (group.stagger
                    ? index * staggerDuration
                    : 0);


            element.style.setProperty(

                '--clustra-delay',

                `${delay}ms`

            );


            /* Apply shared animation */

            element.classList.add(
                'clustra-global-reveal'
            );


            /* Observe the element */

            revealObserver.observe(element);

        });

    });

}


/* ==========================================
   KEYBOARD ACCESSIBILITY
   ========================================== */

document.addEventListener('focusin', event => {

    pendingElements.forEach(element => {

        if (element.contains(event.target)) {

            revealElement(element);

        }

    });

});


/* ==========================================
   REDUCED MOTION ACCESSIBILITY
   ========================================== */

motionPreference.addEventListener('change', event => {

    if (!event.matches) return;

    pendingElements.forEach(element => {

        revealElement(element);

    });

});