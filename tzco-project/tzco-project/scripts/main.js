const menuButton = document.querySelector(`#menu-button`);
const themeButton = document.querySelector(`#theme-button`);
const nav = document.querySelector(`#main-nav`);

function toggleMenu() {
    const isOpen = nav.classList.toggle(`open`);
    menuButton.setAttribute(`aria-expanded`, `${isOpen}`);
    menuButton.textContent = isOpen ? `Close ✕` : `Menu ☰`;
}

function applyTheme(theme) {
    const isDark = theme === `dark`;
    document.documentElement.classList.toggle(`dark`, isDark);
    themeButton.textContent = isDark ? `Light mode` : `Dark mode`;
    themeButton.setAttribute(`aria-pressed`, `${isDark}`);
}

function toggleTheme() {
    const isDark = document.documentElement.classList.contains(`dark`);
    const theme = isDark ? `light` : `dark`;
    localStorage.setItem(`tzco-theme`, theme);
    applyTheme(theme);
}

function setFooterDates() {
    document.querySelector(`#year`).textContent = `${new Date().getFullYear()}`;
    document.querySelector(`#modified`).textContent = `${document.lastModified}`;
}

menuButton.addEventListener(`click`, toggleMenu);
themeButton.addEventListener(`click`, toggleTheme);
setFooterDates();

const savedTheme = localStorage.getItem(`tzco-theme`);
const prefersDark = window.matchMedia(`(prefers-color-scheme: dark)`).matches;
applyTheme(savedTheme ?? (prefersDark ? `dark` : `light`));
