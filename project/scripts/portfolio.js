const filterButtons = document.querySelectorAll(`.filters button`);
const projectCount = document.querySelector(`#count`);
const projectTypes = [`All`, ...new Set(projects.map((project) => project.type))];

function showProjects(type) {
    const visible = type === `All`
        ? projects
        : projects.filter((project) => project.type === type);

    render(`#projects`, visible, projectCard);
    projectCount.textContent = `Showing ${visible.length} of ${projects.length} projects`;
    filterButtons.forEach((button) => {
        button.setAttribute(`aria-pressed`, `${button.dataset.type === type}`);
    });
    writeSaved(`tzco-filter`, type);
}

filterButtons.forEach((button) => {
    button.addEventListener(`click`, () => showProjects(button.dataset.type));
});

const savedType = readSaved(`tzco-filter`, `All`);
showProjects(projectTypes.includes(savedType) ? savedType : `All`);
