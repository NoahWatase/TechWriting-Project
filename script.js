// Sample project data
const projects = [
    {
        id: 1,
        title: "E-Commerce Platform",
        shortDescription: "A full-stack e-commerce solution with payment integration",
        fullDescription: "A comprehensive e-commerce platform built with React and Node.js. Features include user authentication, product catalog, shopping cart, payment processing with Stripe, and admin dashboard. The platform supports multiple payment methods and includes real-time inventory management.",
        technologies: ["React", "Node.js", "MongoDB", "Stripe API", "Express"],
        image: "🛒"
    },
    {
        id: 2,
        title: "Task Management App",
        shortDescription: "Collaborative task management with real-time updates",
        fullDescription: "A modern task management application that allows teams to collaborate in real-time. Built with Vue.js and Socket.io, it features drag-and-drop task organization, team chat, file attachments, and deadline tracking. Includes both web and mobile responsive design.",
        technologies: ["Vue.js", "Socket.io", "PostgreSQL", "Express", "WebSockets"],
        image: "📋"
    },
    {
        id: 3,
        title: "Weather Dashboard",
        shortDescription: "Real-time weather data visualization with interactive maps",
        fullDescription: "An interactive weather dashboard that displays real-time weather data from multiple sources. Features include interactive maps, 7-day forecasts, weather alerts, and location-based recommendations. Built with React and integrated with multiple weather APIs.",
        technologies: ["React", "D3.js", "OpenWeather API", "Leaflet", "TypeScript"],
        image: "🌤️"
    },
    {
        id: 4,
        title: "Social Media Analytics",
        shortDescription: "Analytics platform for social media performance tracking",
        fullDescription: "A comprehensive analytics platform that tracks and visualizes social media performance across multiple platforms. Features include engagement metrics, audience insights, content scheduling, and automated reporting. Includes machine learning for trend prediction.",
        technologies: ["Python", "Django", "React", "Chart.js", "TensorFlow", "REST API"],
        image: "📊"
    },
    {
        id: 5,
        title: "Fitness Tracker",
        shortDescription: "Personal fitness tracking app with workout plans",
        fullDescription: "A mobile-first fitness tracking application that helps users monitor their workouts, nutrition, and progress. Features include workout plan generation, calorie tracking, progress charts, and social sharing. Includes integration with wearable devices.",
        technologies: ["React Native", "Firebase", "Redux", "Chart.js", "HealthKit API"],
        image: "💪"
    },
    {
        id: 6,
        title: "Recipe Sharing Platform",
        shortDescription: "Community-driven recipe sharing and meal planning",
        fullDescription: "A social platform for sharing recipes and meal planning. Users can create, share, and rate recipes, create meal plans, generate shopping lists, and follow other chefs. Includes advanced search, dietary filters, and nutritional information.",
        technologies: ["Next.js", "Prisma", "PostgreSQL", "AWS S3", "Tailwind CSS"],
        image: "🍳"
    }
];

// DOM Elements
const introPage = document.getElementById('intro-page');
const mainPage = document.getElementById('main-page');
const projectsGrid = document.getElementById('projects-grid');
const projectModal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');
const views = document.querySelectorAll('.view');
const navButtons = document.querySelectorAll('.nav-btn, .back-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeIntroPage();
    initializeViewSwitching();
    initializeProjects();
    initializeModal();
});

// Introduction Page Click Handler
function initializeIntroPage() {
    introPage.addEventListener('click', () => {
        introPage.classList.add('fade-out');
        setTimeout(() => {
            introPage.classList.add('hidden');
            mainPage.classList.remove('hidden');
        }, 800);
    });
}

// View Switching
function initializeViewSwitching() {
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetView = button.getAttribute('data-view');
            switchView(targetView);
        });
    });
}

function switchView(viewName) {
    views.forEach(view => {
        view.classList.remove('active');
    });
    
    const targetView = document.getElementById(`${viewName}-view`);
    if (targetView) {
        targetView.classList.add('active');
    }
}

// Initialize Projects
function initializeProjects() {
    projects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsGrid.appendChild(projectCard);
    });
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.addEventListener('click', () => openProjectModal(project));

    card.innerHTML = `
        <div class="project-image">${project.image}</div>
        <div class="project-info">
            <h3>${project.title}</h3>
            <p>${project.shortDescription}</p>
            <div class="project-tags">
                ${project.technologies.slice(0, 3).map(tech => 
                    `<span class="project-tag">${tech}</span>`
                ).join('')}
            </div>
        </div>
    `;

    return card;
}

// Modal Functions
function initializeModal() {
    closeModal.addEventListener('click', () => {
        closeProjectModal();
    });

    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !projectModal.classList.contains('hidden')) {
            closeProjectModal();
        }
    });
}

function openProjectModal(project) {
    modalBody.innerHTML = `
        <div class="modal-image">${project.image}</div>
        <h2 class="modal-title">${project.title}</h2>
        <p class="modal-description">${project.fullDescription}</p>
        <div class="modal-details">
            <h4>Technologies Used</h4>
            <ul>
                ${project.technologies.map(tech => `<li>${tech}</li>`).join('')}
            </ul>
        </div>
    `;
    projectModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    projectModal.classList.add('hidden');
    document.body.style.overflow = 'hidden';
}
