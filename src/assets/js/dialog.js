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
