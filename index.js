const seal = document.querySelector(".seal");

document.addEventListener("mousemove", (e) => {
    const rect = seal.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    seal.style.setProperty("--x", `${mouseX}px`);
    seal.style.setProperty("--y", `${mouseY}px`);

    document.body.style.setProperty("--x", `${e.clientX}px`);
    document.body.style.setProperty("--y", `${e.clientY}px`);
});