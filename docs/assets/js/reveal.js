// Check browser support for IntersectionObserver
const supportsIntersectionObserver =
    'IntersectionObserver' in window;

// Check the user's motion accessibility preference
const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;


// Enable animations only when supported and appropriate
if (supportsIntersectionObserver && !prefersReducedMotion) {

    // Select elements that should animate on scroll
    const revealElements = document.querySelectorAll(
        '.centerhead, ' +
        '.grovestep article, ' +
        '.choice, ' +
        '.showcase, ' +
        '.bentocard, ' +
        '.security, ' +
        '.faqs, ' +
        '.cta'
    );

    // Create the intersection observer
    const revealObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    // Reveal the element
                    entry.target.classList.add('revealed');

                    // Stop observing after the first reveal
                    revealObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.08
        }

    );

    // Register each element with the observer
    revealElements.forEach((element) => {

        element.setAttribute('data-reveal', '');

        revealObserver.observe(element);

    });

    // Enable CSS reveal animations
    document.body.classList.add('motion-ready');

}
