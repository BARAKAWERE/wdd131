function servicePriceCard(service) {
    return `<article class="card">
        <h3>${service.name}</h3>
        <p>${service.description}</p>
        <p class="price">From ${formatPrice(service.price)}</p>
    </article>`;
}

render(`#services`, services, servicePriceCard);
