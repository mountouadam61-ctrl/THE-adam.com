const card = document.querySelector(".card");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (card) {
    window.addEventListener("mousemove", (event) => {
        if (reducedMotion.matches) return;

        const x = (event.clientX / window.innerWidth - 0.5) * 2;
        const y = (event.clientY / window.innerHeight - 0.5) * 2;

        const moveX = x * 30;
        const moveY = y * 20;

        const rotateX = -y * 10;
        const rotateY = x * 10;

        card.style.transform = `
            perspective(800px)
            translate3d(${moveX}px, ${moveY}px, 0)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
        `;
    });

    function resetCard() {
        card.style.transform = "";
    }

    document.documentElement.addEventListener("mouseleave", resetCard);
    window.addEventListener("blur", resetCard);
    reducedMotion.addEventListener("change", resetCard);
}