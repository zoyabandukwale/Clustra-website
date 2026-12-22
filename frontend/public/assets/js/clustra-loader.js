/* =========================================
   CLUSTRA — CONNECTED NETWORK INTRO
   HOMEPAGE ONLY / ONCE PER SESSION
   ========================================= */

(function initializeClustraIntro() {

    /* HOMEPAGE ONLY */

    if (!document.body.classList.contains('clustra-home')) {

        return;

    }


    /* CHECK SESSION */

    const sessionKey = 'clustra_loading_completed';

    try {

        if (sessionStorage.getItem(sessionKey)) {

            return;

        }

        sessionStorage.setItem(sessionKey, 'true');

    } catch (error) {

        return;

    }


    /* REDUCED MOTION */

    if (window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches) {

        return;

    }


    /* CREATE LOADING SCREEN */

    const loader = document.createElement('div');

    loader.id = 'clustra-first-loader';

    loader.setAttribute(
        'aria-label',
        'CLUSTRA website introduction'
    );

    loader.innerHTML = `

        <div class="clustra-network-intro">

            <div class="clustra-intro-network"
                 aria-hidden="true">

                <!-- RADAR RINGS -->

                <div class="clustra-network-ring"></div>

                <div class="clustra-network-ring
                            ring-outer"></div>


                <!-- CONNECTING LINES -->

                <div class="clustra-network-line
                            line-top"></div>

                <div class="clustra-network-line
                            line-right"></div>

                <div class="clustra-network-line
                            line-left"></div>


                <!-- TRACKING POINTS -->

                <div class="clustra-network-node
                            node-top"></div>

                <div class="clustra-network-node
                            node-right"></div>

                <div class="clustra-network-node
                            node-left"></div>


                <!-- CENTRAL SAFETY SYMBOL -->

                <div class="clustra-network-core">

                    &#10003;

                </div>

            </div>


            <!-- CLUSTRA LOGO -->

            <div class="clustra-network-logo">

                CLUSTRA<span>.</span>

            </div>


            <!-- SCANNING LINE -->

            <div class="clustra-network-scan"
                 aria-hidden="true"></div>

        </div>


        <!-- SKIP INTRO -->

        <button
            type="button"
            class="clustra-intro-skip"
        >

            Skip intro

        </button>

    `;


    document.documentElement.classList.add('clustra-intro-running');

document.body.prepend(loader);


    /* ANIMATION TIMING */

    const startTime = performance.now();

    let completed = false;


    /* HIDE ANIMATION */

    function hideLoader() {

        if (completed) return;

        completed = true;

        document.removeEventListener(
            'keydown',
            handleEscape
        );

        loader.classList.add(
            'clustra-loader-hidden'
        );

        setTimeout(() => {

    loader.remove();

    document.documentElement.classList.remove(
        'clustra-intro-running'
    );

}, 450);
    }


    /* COMPLETE LOADING */

    function finishLoading() {

        const elapsed =
            performance.now() - startTime;

        const remaining =
            Math.max(2800 - elapsed, 0);

        setTimeout(hideLoader, remaining);

    }


    /* SKIP INTRO BUTTON */

    loader.querySelector(
        '.clustra-intro-skip'
    ).addEventListener('click', hideLoader);


    /* ESCAPE KEY */

    function handleEscape(event) {

        if (event.key === 'Escape') {

            hideLoader();

        }

    }

    document.addEventListener(
        'keydown',
        handleEscape
    );


    /* WEBSITE READY */

    if (document.readyState === 'complete') {

        finishLoading();

    } else {

        window.addEventListener(
            'load',
            finishLoading,
            { once: true }
        );

    }


    /* SAFETY FALLBACK */

    setTimeout(hideLoader, 3200);


    /* REMOVE WHEN LEAVING THE PAGE */

    window.addEventListener('pagehide', () => {

        loader.remove();

    }, { once: true });

})();