const estimateForm = document.querySelector(`#estimate-form`);
const estimateBox = document.querySelector(`#estimate`);
const estimateMessage = document.querySelector(`#estimate-message`);

function packageCard(item) {
    return `<article class="card">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <p class="price">Price multiplier: x${item.factor}</p>
    </article>`;
}

function getSelection() {
    const data = new FormData(estimateForm);

    return { serviceIds: data.getAll(`services`), packageId: `${data.get(`package`)}` };
}

function showEstimate() {
    const selection = getSelection();

    if (selection.serviceIds.length === 0) {
        estimateBox.innerHTML = `<p>Select at least one service to see an estimate.</p>`;
        return;
    }

    const result = calculateEstimate(selection.serviceIds, selection.packageId);
    let discountLine = ``;

    if (result.discount > 0) {
        discountLine = `<p>Bundle discount (10% for 3 or more services): -${formatPrice(result.discount)}</p>`;
    }

    estimateBox.innerHTML = `
        <p>Services subtotal: ${formatPrice(result.subtotal)}</p>
        <p>${result.selectedPackage.name} package (x${result.selectedPackage.factor}): ${formatPrice(result.packaged)}</p>
        ${discountLine}
        <p><strong>Estimated total: ${formatPrice(result.total)}</strong></p>`;
}

function restoreSelection() {
    const saved = readSaved(`tzco-estimate`, null);

    if (saved) {
        document.querySelector(`#package`).value = saved.packageId;
        estimateForm.querySelectorAll(`input[name="services"]`).forEach((box) => {
            box.checked = saved.serviceIds.includes(box.value);
        });
    }
}

function saveEstimate() {
    const selection = getSelection();

    if (selection.serviceIds.length === 0) {
        estimateMessage.textContent = `Choose at least one service before you continue.`;
        return;
    }

    writeSaved(`tzco-estimate`, selection);
    estimateMessage.textContent = `Estimate saved. Opening the quote request form.`;
    window.location.href = `contact.html`;
}

render(`#packages`, packages, packageCard);
restoreSelection();
showEstimate();
estimateForm.addEventListener(`change`, showEstimate);
document.querySelector(`#save-estimate`).addEventListener(`click`, saveEstimate);
