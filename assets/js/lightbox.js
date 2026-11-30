document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("lightbox-modal");
    const image = document.getElementById("lightbox-image");
    const closeButton = document.getElementById("lightbox-close");
    const previousButton = document.getElementById("lightbox-prev");
    const nextButton = document.getElementById("lightbox-next");
    const zoomLabel = document.getElementById("zoom-level");
    const counter = document.getElementById("lightbox-counter");
    const zoomButtons = {
        in: document.getElementById("zoom-in-btn"),
        out: document.getElementById("zoom-out-btn"),
        reset: document.getElementById("zoom-reset-btn")
    };

    let activeGallery = [];
    let activeIndex = 0;
    let zoom = 100;
    let touchStartX = 0;
    let previousFocus = null;
    let originalBodyOverflow = "";

    document.querySelectorAll(".lightbox-image").forEach((trigger) => {
        trigger.addEventListener("click", () => openLightbox(trigger));
    });

    function openLightbox(trigger) {
        const galleryName = trigger.dataset.gallery;
        const gallery = galleryName && window.projectGalleries ? window.projectGalleries[galleryName] : null;
        activeGallery = gallery || [{ src: trigger.dataset.full || trigger.currentSrc || trigger.src, alt: trigger.alt }];
        const source = trigger.dataset.full || trigger.currentSrc || trigger.src;
        activeIndex = Math.max(0, activeGallery.findIndex((item) => item.src === source));
        previousFocus = trigger;
        originalBodyOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        modal.hidden = false;
        modal.setAttribute("aria-hidden", "false");
        resetZoom();
        showImage();
        closeButton.focus();
    }

    function closeLightbox() {
        modal.hidden = true;
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = originalBodyOverflow;
        image.src = "";
        if (previousFocus) previousFocus.focus();
    }

    function showImage() {
        const item = activeGallery[activeIndex];
        if (!item) return;
        image.src = item.src;
        image.alt = item.alt;
        image.style.transform = "scale(1)";
        counter.textContent = activeGallery.length > 1 ? `${activeIndex + 1} / ${activeGallery.length}` : "";
        previousButton.hidden = activeGallery.length < 2;
        nextButton.hidden = activeGallery.length < 2;
    }

    function navigate(step) {
        if (activeGallery.length < 2) return;
        activeIndex = (activeIndex + step + activeGallery.length) % activeGallery.length;
        resetZoom();
        showImage();
    }

    function updateZoom() {
        zoomLabel.textContent = `${zoom}%`;
        image.style.transform = `scale(${zoom / 100})`;
        image.style.cursor = zoom > 100 ? "grab" : "zoom-in";
    }

    function changeZoom(amount) {
        zoom = Math.max(50, Math.min(300, zoom + amount));
        updateZoom();
    }

    function resetZoom() {
        zoom = 100;
        updateZoom();
    }

    closeButton.addEventListener("click", closeLightbox);
    previousButton.addEventListener("click", () => navigate(-1));
    nextButton.addEventListener("click", () => navigate(1));
    zoomButtons.in.addEventListener("click", () => changeZoom(25));
    zoomButtons.out.addEventListener("click", () => changeZoom(-25));
    zoomButtons.reset.addEventListener("click", resetZoom);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeLightbox();
    });

    modal.addEventListener("wheel", (event) => {
        if (modal.hidden) return;
        event.preventDefault();
        changeZoom(event.deltaY < 0 ? 10 : -10);
    }, { passive: false });

    image.addEventListener("touchstart", (event) => {
        touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    image.addEventListener("touchend", (event) => {
        const distance = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(distance) > 50) navigate(distance < 0 ? 1 : -1);
    }, { passive: true });

    let dragStart = null;
    image.addEventListener("pointerdown", (event) => {
        if (zoom <= 100) return;
        dragStart = { x: event.clientX, y: event.clientY, translateX: 0, translateY: 0 };
        image.setPointerCapture(event.pointerId);
        image.style.cursor = "grabbing";
    });

    image.addEventListener("pointermove", (event) => {
        if (!dragStart) return;
        const x = event.clientX - dragStart.x;
        const y = event.clientY - dragStart.y;
        image.style.transform = `scale(${zoom / 100}) translate(${x}px, ${y}px)`;
    });

    image.addEventListener("pointerup", () => {
        dragStart = null;
        updateZoom();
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
        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") navigate(-1);
        if (event.key === "ArrowRight") navigate(1);
        if (event.key === "+" || event.key === "=") changeZoom(25);
        if (event.key === "-") changeZoom(-25);
        if (event.key === "0") resetZoom();
    });
});
