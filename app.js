
// ==========================================
// 01. MOBILE NAVIGATION
// ==========================================

const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

menu?.addEventListener('click', () => {
    if (!nav) return;

    // Toggle the mobile navigation menu
    const isOpen = nav.classList.toggle('open');

    // Update accessibility state
    menu.setAttribute('aria-expanded', String(isOpen));

    // Update the menu button text
    menu.textContent = isOpen ? 'Close −' : 'Menu +';
});


// ==========================================
// 02. DYNAMIC COPYRIGHT YEAR
// ==========================================

const yearElements = document.querySelectorAll('.year');
const currentYear = new Date().getFullYear();

yearElements.forEach((element) => {
    element.textContent = currentYear;
});


// ==========================================
// 03. MAIN CONTACT FORM
// ==========================================

document.addEventListener('submit', (event) => {

    // Only handle the main enquiry form
    if (event.target.id !== 'enquiry') return;

    // Prevent the default form submission
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);

    // Convert form data into readable text
    const enquiryText = [
        'Forvanta project enquiry',
        '',
        ...Array.from(
            formData.entries(),
            ([key, value]) => `${key}: ${value}`
        )
    ].join('\n');

    // Create a downloadable text file
    const file = new Blob(
        [enquiryText],
        { type: 'text/plain' }
    );

    const fileUrl = URL.createObjectURL(file);

    // Create a temporary download link
    const downloadLink = document.createElement('a');

    downloadLink.href = fileUrl;
    downloadLink.download = 'forvanta-enquiry.txt';

    // Trigger the download
    downloadLink.click();

    // Release the temporary object URL
    setTimeout(() => {
        URL.revokeObjectURL(fileUrl);
    }, 1000);

    // Update the form status message
    const formStatus = form.querySelector('#formstatus');

    if (formStatus) {
        formStatus.textContent =
            'Enquiry downloaded. It has not been sent.';
    }
});


// ==========================================
// 04. SOFTWARE SOLUTION TABS
// ==========================================

const choiceButtons = document.querySelectorAll('[data-choice]');

choiceButtons.forEach((button) => {

    button.addEventListener('click', () => {

        // Find the parent solution container
        const parent = button.closest('.choice');

        if (!parent) return;

        // Get the selected solution type
        const selectedChoice = button.dataset.choice;

        // Update all tab buttons
        const buttons = parent.querySelectorAll('[data-choice]');

        buttons.forEach((item) => {
            item.setAttribute(
                'aria-pressed',
                String(item === button)
            );
        });

        // Show the selected content panel
        const panels = parent.querySelectorAll('[data-panel]');

        panels.forEach((panel) => {
            panel.hidden = panel.dataset.panel !== selectedChoice;
        });

    });

});


// ==========================================
// 05. HEADER SCROLL BEHAVIOUR
// ==========================================

const header = document.querySelector('header');

/**
 * Switch the navigation bar to its compact
 * appearance when the user scrolls down.
 */
function updateNavigationState() {

    header?.classList.toggle(
        'compactnav',
        window.scrollY > 55
    );

}

// Listen for scrolling
window.addEventListener(
    'scroll',
    updateNavigationState,
    { passive: true }
);

// Initialize the navigation state
updateNavigationState();


// ==========================================
// 06. CONSULTATION MODAL
// ==========================================

const consultationDialog = document.querySelector('#consultation');

const consultationTriggers = document.querySelectorAll(
    '[data-consult]'
);


// ------------------------------------------
// Open Consultation Modal
// ------------------------------------------

consultationTriggers.forEach((trigger) => {

    trigger.addEventListener('click', (event) => {

        // Allow normal navigation if dialog is unsupported
        if (!consultationDialog?.showModal) return;

        event.preventDefault();

        // Open the consultation dialog
        if (!consultationDialog.open) {
            consultationDialog.showModal();
        }

    });

});


// ------------------------------------------
// Close Consultation Modal
// ------------------------------------------

const dialogCloseButton = consultationDialog?.querySelector(
    '.dialogclose'
);

dialogCloseButton?.addEventListener('click', () => {
    consultationDialog.close();
});


// ------------------------------------------
// Close Modal When Clicking the Backdrop
// ------------------------------------------

consultationDialog?.addEventListener('click', (event) => {

    if (event.target === consultationDialog) {
        consultationDialog.close();
    }

});


// ==========================================
// 07. QUICK CONSULTATION FORM
// ==========================================

const quickEnquiryForm = document.querySelector('#quick-enquiry');

quickEnquiryForm?.addEventListener('submit', (event) => {

    // Prevent default form submission
    event.preventDefault();

    const formData = new FormData(event.target);

    // Prepare the consultation enquiry text
    const enquiryText = [
        'Forvanta consultation enquiry\n',

        ...Array.from(
            formData.entries(),
            ([key, value]) => `${key}: ${value}\n`
        )
    ];

    // Create a downloadable text file
    const file = new Blob(
        enquiryText,
        { type: 'text/plain' }
    );

    const fileUrl = URL.createObjectURL(file);

    // Create a temporary download link
    const downloadLink = document.createElement('a');

    downloadLink.href = fileUrl;
    downloadLink.download = 'forvanta-consultation.txt';

    // Trigger the download
    downloadLink.click();

    // Release the temporary object URL
    setTimeout(() => {
        URL.revokeObjectURL(fileUrl);
    }, 1000);

    // Update the consultation form status
    const quickStatus = document.querySelector('#quick-status');

    if (quickStatus) {
        quickStatus.textContent =
            'Enquiry downloaded. It has not been sent.';
    }

});


// ==========================================
// 08. SCROLL REVEAL ANIMATIONS
// ==========================================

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
