// Dynamic Navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Highlight active nav item
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-menu a');
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Contact Form Validation
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

function validateField(input, errorEl, condition, errorMsg) {
    if (condition) {
        errorEl.textContent = '';
        input.style.borderColor = '';
        return true;
    } else {
        errorEl.textContent = errorMsg;
        input.style.borderColor = 'var(--error-color)';
        return false;
    }
}

['input', 'blur'].forEach(event => {
    nameInput.addEventListener(event, () => validateField(nameInput, document.getElementById('nameError'), nameInput.value.trim().length > 0, 'Name is required'));
    emailInput.addEventListener(event, () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        validateField(emailInput, document.getElementById('emailError'), emailRegex.test(emailInput.value), 'Enter a valid email');
    });
    messageInput.addEventListener(event, () => validateField(messageInput, document.getElementById('messageError'), messageInput.value.trim().length > 10, 'Message must be at least 10 characters'));
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const isNameValid = validateField(nameInput, document.getElementById('nameError'), nameInput.value.trim().length > 0, 'Name is required');
    const isEmailValid = validateField(emailInput, document.getElementById('emailError'), /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value), 'Enter a valid email');
    const isMessageValid = validateField(messageInput, document.getElementById('messageError'), messageInput.value.trim().length > 10, 'Message must be at least 10 characters');
    
    if (isNameValid && isEmailValid && isMessageValid) {
        alert('Form submitted successfully! (Demo)');
        form.reset();
    }
});

// Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);
themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
    const newTheme = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
});