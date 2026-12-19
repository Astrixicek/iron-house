
// 1. Plynulé posouvání na jednotlivé sekce
const navigationLinks = document.querySelectorAll('nav a, a[href="#pricing"]');

navigationLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        const targetId = this.getAttribute("href");

        if (targetId && targetId.startsWith("#")) {
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    });
});


// 2. Animace při scrollování
const sections = document.querySelectorAll(
    ".about, .services, .pricing, .contact"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});


// 3. Aktuální rok v patičce
const footer = document.querySelector("footer");

if (footer) {
    const year = new Date().getFullYear();
    footer.setAttribute("title", `IRON HOUSE ${year}`);
}
