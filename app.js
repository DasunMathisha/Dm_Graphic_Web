// 1. DARK / LIGHT MODE LOGIC HANDLERS
const themeToggleBtn = document.getElementById('theme-toggle');
const themeToggleMobileBtn = document.getElementById('theme-toggle-mobile');
const themeIcon = document.getElementById('theme-icon');
const themeIconMobile = document.getElementById('theme-icon-mobile');

function initTheme() {
    const cachedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (cachedTheme === 'dark' || (!cachedTheme && systemPrefersDark)) {
        document.documentElement.classList.add('dark');
        updateThemeIcons(true);
    } else {
        document.documentElement.classList.remove('dark');
        updateThemeIcons(false);
    }
}

function toggleTheme() {
    // Spin icon transition effect assignment
    themeToggleBtn.classList.add('rotate-45');
    themeToggleMobileBtn.classList.add('rotate-45');
    setTimeout(() => {
        themeToggleBtn.classList.remove('rotate-45');
        themeToggleMobileBtn.classList.remove('rotate-45');
    }, 500);

    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
        updateThemeIcons(false);
    } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
        updateThemeIcons(true);
    }
}

function updateThemeIcons(isDark) {
    if (isDark) {
        themeIcon.className = 'fas fa-moon text-sky-400';
        themeIconMobile.className = 'fas fa-moon text-sky-400';
    } else {
        themeIcon.className = 'fas fa-sun text-amber-500';
        themeIconMobile.className = 'fas fa-sun text-amber-500';
    }
}

themeToggleBtn.addEventListener('click', toggleTheme);
themeToggleMobileBtn.addEventListener('click', toggleTheme);
initTheme();


// 2. MOBILE HAMBURGER MENU DROPOUT ARCHITECTURE
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = menuBtn.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark');
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const icon = menuBtn.querySelector('i');
        icon.className = 'fas fa-bars';
    });
});


// 3. AUTO-TYPING ENGINE FOR HERO LAYER
const typingTarget = document.getElementById('typing-hero');
const textToType = "LETS TAKE YOUR BRAND TO NEXT LEVEL";
let letterIndex = 0;

function typeHeroText() {
    if (letterIndex < textToType.length) {
        typingTarget.textContent += textToType.charAt(letterIndex);
        letterIndex++;
        setTimeout(typeHeroText, 70);
    } else {
        typingTarget.classList.remove('typing-cursor');
    }
}

window.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeHeroText, 400);
});


// 4. SCROLL INTERSECTION OBSERVER PIPELINE
const observerOptions = {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -20px 0px'
};

const globalObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.id === 'services-grid') {
                const childCards = entry.target.querySelectorAll('.reveal-fade');
                childCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('active');
                    }, index * 120);
                });
            } else {
                entry.target.classList.add('active');
            }
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal-fade').forEach(element => {
    globalObserver.observe(element);
});
globalObserver.observe(document.getElementById('services-grid'));


// 5. MODAL ROUTER INTERACTIVE PIPELINE
const modalContainer = document.getElementById('workflow-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalAckBtn = document.getElementById('modal-ack-btn');
const modalBackdrop = document.getElementById('modal-backdrop');

const workflowDetails = {
    "1": {
        title: "Your Requirement",
        text: "We perform structured technical onboarding sessions to evaluate documentation, gather feature scopes, map dependencies, and extract operational constraints."
    },
    "2": {
        title: "Estimated & Advance Payment",
        text: "Upon baseline consensus, a clear itemized breakdown configuration is delivered along with an initial performance deposit clause to authorize visual generation."
    },
    "3": {
        title: "Work with Team",
        text: "Projects route inside functional asset pools containing modern visual engineers and full-stack software architects operating across standard review cycles."
    },
    "4": {
        title: "Happy Customer",
        text: "Final configurations pass thorough high-resolution pre-flight visual checks or unit functional code coverage tests prior to explicit deployment handoff."
    }
};

function openWorkflowModal(stepId) {
    const data = workflowDetails[stepId];
    if (!data) return;
    
    modalTitle.textContent = data.title;
    modalBody.textContent = data.text;
    
    modalContainer.classList.remove('opacity-0', 'pointer-events-none');
    modalContainer.querySelector('.transform').classList.remove('scale-95');
    modalContainer.querySelector('.transform').classList.add('scale-100');
}

function closeWorkflowModal() {
    modalContainer.classList.add('opacity-0', 'pointer-events-none');
    modalContainer.querySelector('.transform').classList.remove('scale-100');
    modalContainer.querySelector('.transform').classList.add('scale-95');
}

// Attach listeners to dynamic workflow element blocks
document.querySelectorAll('.workflow-card').forEach(card => {
    card.addEventListener('click', () => {
        const step = card.getAttribute('data-step');
        openWorkflowModal(step);
    });
});

modalCloseBtn.addEventListener('click', closeWorkflowModal);
modalAckBtn.addEventListener('click', closeWorkflowModal);
modalBackdrop.addEventListener('click', closeWorkflowModal);

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeWorkflowModal();
});