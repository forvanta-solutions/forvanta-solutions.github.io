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
