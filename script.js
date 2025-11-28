const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const heroCta = document.querySelector('.hero .btn.primary');
const yearSpan = document.getElementById('year');
const form = document.querySelector('.contact-form');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });
}

if (heroCta) {
    heroCta.addEventListener('click', () => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
}

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

if (form) {
    form.addEventListener('submit', event => {
        event.preventDefault();
        form.reset();
        alert('\u0634\u0643\u0631\u0627\u064b \u0644\u062a\u0648\u0627\u0635\u0644\u0643\u060c \u0633\u0646\u0639\u0648\u062f \u0625\u0644\u064a\u0643 \u0642\u0631\u064a\u0628\u0627\u064b!');
    });
}
