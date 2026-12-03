// Shared data and helpers. Loaded before the page scripts.

const services = [
    { id: `web`, name: `Web Development`, price: 800000, description: `Fast, responsive websites that help customers find and contact you.` },
    { id: `mobile`, name: `Mobile Apps`, price: 2500000, description: `Simple apps that bring your services to your customers' phones.` },
    { id: `custom`, name: `Custom Software`, price: 3500000, description: `Tools for records, sales and daily tasks, designed around your work.` },
    { id: `support`, name: `IT Support`, price: 300000, description: `Help with office computers, software setup and network problems.` }
];

const packages = [
    { id: `basic`, name: `Basic`, factor: 1, description: `Core features and the most important pages or screens. Best for a first version.` },
    { id: `standard`, name: `Standard`, factor: 1.5, description: `More pages and features, extra testing and one round of changes after launch.` },
    { id: `premium`, name: `Premium`, factor: 2, description: `Full features, priority support and three months of updates after launch.` }
];

const projects = [
    { title: `Online Shop`, type: `Website`, image: `shop`, featured: true, description: `A shop website with product search and WhatsApp ordering.` },
    { title: `Booking App`, type: `Mobile app`, image: `booking`, featured: true, description: `A phone app for booking tours and messaging the lodge.` },
    { title: `Student Records System`, type: `Custom software`, image: `records`, featured: true, description: `Attendance, exam results and printable report cards.` },
    { title: `Clinic Booking Page`, type: `Website`, image: `clinic`, featured: false, description: `Patients pick a time slot and the clinic sees the day's schedule.` },
    { title: `Delivery Tracker`, type: `Mobile app`, image: `delivery`, featured: false, description: `Customers follow their order on a map from shop to door.` },
    { title: `Stock Control`, type: `Custom software`, image: `stock`, featured: false, description: `Track products, low-stock alerts and daily sales for a shop.` }
];

function formatPrice(amount) {
    return `TZS ${amount.toLocaleString(`en-US`)}`;
}

function escapeHtml(text) {
    const replacements = { "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;`, "'": `&#39;` };
    return text.replace(/[&<>"']/g, (character) => replacements[character]);
}

function readSaved(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch (error) {
        return fallback;
    }
}

function writeSaved(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.warn(`Could not save ${key} in this browser.`);
    }
}

function render(selector, items, template) {
    const container = document.querySelector(selector);

    if (container) {
        container.innerHTML = items.map(template).join(``);
    }
}

function projectCard(project) {
    return `<article class="card">
        <img src="images/${project.image}.svg" alt="Illustration of the ${project.title} concept" width="400" height="250" loading="lazy">
        <h3>${project.title}</h3>
        <p class="tag">${project.type}</p>
        <p>${project.description}</p>
    </article>`;
}

function calculateEstimate(serviceIds, packageId) {
    const chosen = services.filter((service) => serviceIds.includes(service.id));
    const selectedPackage = packages.find((item) => item.id === packageId) ?? packages[0];
    const subtotal = chosen.reduce((sum, service) => sum + service.price, 0);
    const packaged = subtotal * selectedPackage.factor;
    let discount = 0;

    if (chosen.length >= 3) {
        discount = packaged * 0.1;
    }

    const total = Math.round((packaged - discount) / 1000) * 1000;

    return { chosen, selectedPackage, subtotal, packaged, discount, total };
}
