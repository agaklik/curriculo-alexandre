const elements = document.querySelectorAll(".fade-in");

function showOnScroll() {
    const trigger = window.innerHeight * 0.9;

    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < trigger) {
            el.style.animationPlayState = "running";
        }
    });
}

window.addEventListener("scroll", showOnScroll);
showOnScroll();
