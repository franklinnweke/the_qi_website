
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".mobile-nav-toggle");
    const nav = document.querySelector(".nav-links");
    
    if (toggle) {
        toggle.addEventListener("click", () => {
            nav.classList.toggle("active");
        });
    }

    // Fade-in effect on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    });
    document.querySelectorAll("h2, p, .article-image").forEach(el => observer.observe(el));
});
