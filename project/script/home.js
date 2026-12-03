function serviceCard(service) {
    return `<article class="card">
        <h3>${service.name}</h3>
        <p>${service.description}</p>
    </article>`;
}

render(`#services`, services, serviceCard);
render(`#projects`, projects.filter((project) => project.featured), projectCard);
