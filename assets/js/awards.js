document.addEventListener("DOMContentLoaded", () => {
    const awards = {
        webdev: {
            title: "Best in Web Development",
            subtitle: "Outstanding Achievement",
            description: "Recognized for exceptional skills in full-stack web development, creating innovative and scalable solutions that deliver exceptional user experiences and meet complex business requirements.",
            images: [
                { src: "assets/images/webdev1.jfif", alt: "Best in Web Development award certificate" },
                { src: "assets/images/webdev.jpg", alt: "Additional Best in Web Development certificate" }
            ]
        },
        design: {
            title: "Best in UI/UX Design",
            subtitle: "Design Excellence",
            description: "Awarded for crafting intuitive, aesthetically pleasing user interfaces with meticulous attention to detail, creating designs that are both beautiful and highly functional across all devices.",
            images: [
                { src: "assets/images/uix1.jfif", alt: "Best in UI/UX Design award certificate" },
                { src: "assets/images/uix.jpg", alt: "Additional Best in UI/UX Design certificate" }
            ]
        }
    };

    const modal = document.getElementById("awards-modal");
    const title = document.getElementById("awards-modal-title");
    const subtitle = document.getElementById("awards-modal-subtitle");
    const description = document.getElementById("awards-modal-description");
    const image = document.getElementById("awards-modal-image");
    const counter = document.getElementById("awards-modal-counter");
    const previous = document.getElementById("awards-modal-prev");
    const next = document.getElementById("awards-modal-next");
    let activeAward = null;
    let activeIndex = 0;
    let previousFocus = null;
    let originalBodyOverflow = "";

    document.querySelectorAll(".award-image-preview").forEach((button, index) => {
        button.addEventListener("click", () => openAward(index === 0 ? "webdev" : "design", button));
    });

    function openAward(key, trigger) {
        activeAward = awards[key];
        activeIndex = 0;
        previousFocus = trigger;
        originalBodyOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        title.textContent = activeAward.title;
        subtitle.textContent = activeAward.subtitle;
        description.textContent = activeAward.description;
        modal.hidden = false;
        modal.setAttribute("aria-hidden", "false");
        updateImage();
        document.getElementById("awards-modal-close").focus();
    }

    function closeAward() {
        modal.hidden = true;
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = originalBodyOverflow;
        if (previousFocus) previousFocus.focus();
    }

    function updateImage() {
        const awardImage = activeAward.images[activeIndex];
        image.src = awardImage.src;
        image.alt = awardImage.alt;
        counter.textContent = `${activeIndex + 1} / ${activeAward.images.length}`;
        previous.disabled = activeIndex === 0;
        next.disabled = activeIndex === activeAward.images.length - 1;
    }

    function move(step) {
        const nextIndex = activeIndex + step;
        if (nextIndex < 0 || nextIndex >= activeAward.images.length) return;
        activeIndex = nextIndex;
        updateImage();
    }

    document.getElementById("awards-modal-close").addEventListener("click", closeAward);
    previous.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeAward();
    });

    document.addEventListener("keydown", (event) => {
        if (modal.hidden) return;
        if (event.key === "Tab") {
            const focusable = [...modal.querySelectorAll("button:not([hidden]):not(:disabled)")];
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
            return;
        }
        if (event.key === "Escape") closeAward();
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
    });
});
