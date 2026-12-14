
// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme preference
const currentTheme = localStorage.getItem('theme') || 'light';

// Apply saved theme on page load
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');

    if (themeToggle) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
} else {
    body.classList.remove('dark-mode');

    if (themeToggle) {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
}

// Toggle theme on button click
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
}

// Professional Footer
function addProfessionalFooter() {

    // Prevent duplicate footers
    if (document.querySelector('.site-footer')) {
        return;
    }

    // Automatically update copyright year
    const currentYear = new Date().getFullYear();

    // Identify the homepage
    const isHomePage = document.body.classList.contains('home-page');

    // Display social links only on secondary pages
    const socialLinks = isHomePage ? '' : `
        <div class="footer-socials">

            <a href="https://www.linkedin.com/in/davidmadison95"
               target="_blank"
               rel="noopener noreferrer"
               aria-label="LinkedIn"
               title="LinkedIn">
                <i class="fab fa-linkedin"></i>
            </a>

            <a href="https://github.com/davidmadison95"
               target="_blank"
               rel="noopener noreferrer"
               aria-label="GitHub"
               title="GitHub">
                <i class="fab fa-github"></i>
            </a>

            <a href="Resume - David Madison.pdf"
               download
               aria-label="Download Resume"
               title="Download Resume">
                <i class="fas fa-file-download"></i>
            </a>

        </div>
    `;

    // Create footer
    const footer = document.createElement('footer');
    footer.className = 'site-footer';

    footer.innerHTML = `
        <div class="footer-content">

            <div class="footer-name">
                David Madison
            </div>

            <p class="footer-description">
                Data Analytics | Finance | Machine Learning
            </p>

            ${socialLinks}

            <div class="footer-bottom">
                &copy; ${currentYear} David Madison.
                All rights reserved.
            </div>

        </div>
    `;

    document.body.appendChild(footer);
}

// Page Transitions
document.addEventListener('DOMContentLoaded', () => {

    // Add professional footer
    addProfessionalFooter();

    // Fade in page
    document.body.style.opacity = '0';

    setTimeout(() => {
        document.body.style.transition = 'opacity 0.3s';
        document.body.style.opacity = '1';
    }, 10);

    // Handle navigation links
    const navLinks = document.querySelectorAll('a[href$=".html"]');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            if (href && !link.hasAttribute('target')) {
                e.preventDefault();

                document.body.style.opacity = '0';

                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            }
        });
    });
});
