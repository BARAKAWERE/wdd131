const quoteForm = document.querySelector(`#quote-form`);
const formMessage = document.querySelector(`#form-message`);
const clearButton = document.querySelector(`#clear-requests`);
const fieldNames = [`name`, `email`, `phone`, `service`, `details`];

function getQuoteData() {
    const data = new FormData(quoteForm);
    const select = document.querySelector(`#service`);

    return {
        name: `${data.get(`name`)}`.trim(),
        email: `${data.get(`email`)}`.trim(),
        phone: `${data.get(`phone`)}`.trim(),
        service: `${data.get(`service`)}`,
        serviceLabel: `${select.selectedOptions[0].textContent}`,
        details: `${data.get(`details`)}`.trim()
    };
}

function validateQuote(data) {
    const errors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\+?[0-9\s]{9,15}$/;

    if (data.name.length < 2) {
        errors.name = `Please enter your full name.`;
    }
    if (!emailPattern.test(data.email)) {
        errors.email = `Please enter a valid email address, for example name@example.com.`;
    }
    if (data.phone !== `` && !phonePattern.test(data.phone)) {
        errors.phone = `Use 9 to 15 digits, for example +255 700 000 000.`;
    }
    if (data.service === ``) {
        errors.service = `Please choose a service.`;
    }
    if (data.details.length < 10) {
        errors.details = `Please describe your project in at least 10 characters.`;
    }

    return errors;
}

function showErrors(errors) {
    fieldNames.forEach((field) => {
        const message = errors[field] ?? ``;

        document.querySelector(`#error-${field}`).textContent = message;
        document.querySelector(`#${field}`).setAttribute(`aria-invalid`, `${message !== ``}`);
    });

    const firstField = fieldNames.find((field) => errors[field]);

    if (firstField) {
        document.querySelector(`#${firstField}`).focus();
    }
}

function showEstimateSummary() {
    const box = document.querySelector(`#estimate-summary`);
    const saved = readSaved(`tzco-estimate`, null);

    if (!saved) {
        box.innerHTML = `<p>No estimate yet. <a href="pricing.html">Use the pricing calculator</a> to add one to your request.</p>`;
        return;
    }

    const result = calculateEstimate(saved.serviceIds, saved.packageId);
    const names = result.chosen.map((service) => service.name).join(`, `);

    box.innerHTML = `
        <p><strong>Your saved estimate</strong></p>
        <p>${escapeHtml(names)}</p>
        <p>${result.selectedPackage.name} package: ${formatPrice(result.total)}</p>
        <p><a href="pricing.html">Change the estimate</a></p>`;
}

function showRequests() {
    const list = document.querySelector(`#requests`);
    const requests = readSaved(`tzco-requests`, []);

    clearButton.hidden = requests.length === 0;

    if (requests.length === 0) {
        list.innerHTML = `<li>No saved requests yet.</li>`;
        return;
    }

    list.innerHTML = requests.map((request) => {
        const estimateText = request.estimate === null
            ? `No estimate`
            : `Estimate ${formatPrice(request.estimate)}`;

        return `<li>
            <strong>${escapeHtml(request.name)}</strong> on ${request.date}<br>
            ${escapeHtml(request.service)}<br>
            ${estimateText}
        </li>`;
    }).join(``);
}

function saveRequest(data) {
    const requests = readSaved(`tzco-requests`, []);
    const saved = readSaved(`tzco-estimate`, null);
    const estimate = saved ? calculateEstimate(saved.serviceIds, saved.packageId).total : null;

    requests.push({
        name: data.name,
        date: new Date().toLocaleDateString(`en-GB`),
        service: data.serviceLabel,
        estimate
    });

    writeSaved(`tzco-requests`, requests);
    writeSaved(`tzco-estimate`, null);
}

function submitQuote(event) {
    event.preventDefault();

    const data = getQuoteData();
    const errors = validateQuote(data);

    showErrors(errors);

    if (Object.keys(errors).length > 0) {
        formMessage.textContent = `Please fix the highlighted fields and try again.`;
        return;
    }

    saveRequest(data);
    showRequests();
    showEstimateSummary();
    quoteForm.reset();
    formMessage.textContent = `Thank you, ${data.name}. Your request is saved in this browser. This demo site does not send it to a server.`;
}

function clearRequests() {
    writeSaved(`tzco-requests`, []);
    showRequests();
    formMessage.textContent = `Saved requests cleared.`;
}

quoteForm.addEventListener(`submit`, submitQuote);
clearButton.addEventListener(`click`, clearRequests);
showEstimateSummary();
showRequests();
