export function initProjects(): void {
    const projectCards = document.querySelectorAll<HTMLElement>(".projects__card");

    projectCards.forEach((card) => {
        let rect: DOMRect;

        card.addEventListener("mouseenter", () => {
            rect = card.getBoundingClientRect();
        });

        card.addEventListener("mousemove", (event: MouseEvent) => {
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / centerY * 5;
            const rotateY = (x - centerX) / centerX *5;

            card.style.setProperty("--rotate-x", `${rotateX}deg`);
            card.style.setProperty("--rotate-y", `${rotateY}deg`);
        })
        card.addEventListener("mouseleave", () => {
            card.style.setProperty("--rotate-x", "0deg");
            card.style.setProperty("--rotate-y", "0deg");
        })
    })
}
