const toggle = document.querySelector("#toggle");
const nav = document.querySelector("#portfolio");
const dialog = document.querySelector("dialog");
const video = document.querySelector("video");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Replace the corresponding href in index.html to open a real project instead.
const descriptions = {
    carlos: "Cleaning service website · Project link coming soon.",
    couleur: "A Python tool that turns photographs and film stills into color palettes with HEX codes.",
    wordpress: "WordPress project · Project link coming soon."

    
};

function syncVideo() {
    if (reducedMotion.matches) {
        video.pause();
        return;
    }

    video.play().catch(() => {
        video.parentElement.classList.remove("playing");
    });
}

video.addEventListener("playing", () => {
    video.parentElement.classList.add("playing");
});

video.addEventListener("error", () => {
    video.parentElement.classList.remove("playing");
});

reducedMotion.addEventListener("change", syncVideo);
syncVideo();

function setMenu(open) {
    document.body.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    nav.inert = !open;
}

// Stay open while the pointer moves from the button to a link.
toggle.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && window.matchMedia("(hover: hover)").matches) {
        setMenu(true);
    }
});

toggle.addEventListener("click", () => {
    setMenu(nav.inert);
});

nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");

    if (!link) {
        if (event.target === nav) {
            setMenu(false);
        }
        return;
    }

    if (!link.getAttribute("href").startsWith("#")) {
        return;
    }

    event.preventDefault();
    dialog.querySelector("h2").textContent = link.textContent;
    dialog.querySelector("p").textContent = descriptions[link.hash.slice(1)];
    dialog.showModal();
});

dialog.querySelector("button").addEventListener("click", () => {
    dialog.close();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !dialog.open && !nav.inert) {
        setMenu(false);
        toggle.focus();
    }
});
