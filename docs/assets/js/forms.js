// Local file downloads only. No backend, network submission or storage.
const downloadTypes = {
    project: { title: 'Forvanta project enquiry', filename: 'forvanta-enquiry.txt' },
    consultation: { title: 'Forvanta consultation enquiry', filename: 'forvanta-consultation.txt' },
};

for (const form of document.querySelectorAll('[data-download-form]')) {
    const config = downloadTypes[form.dataset.downloadForm];
    if (!config) continue;
    form.addEventListener('submit', event => {
        event.preventDefault();
        const lines = Array.from(new FormData(form), ([key, value]) => `${key}: ${value}`);
        const blob = new Blob([[config.title, '', ...lines].join('\n')], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = config.filename;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        const status = form.querySelector('[role="status"]');
        if (status) status.textContent = 'Enquiry downloaded. It has not been sent.';
    });
    const submit = form.querySelector('button[type="submit"]');
    if (submit) submit.disabled = false;
}
