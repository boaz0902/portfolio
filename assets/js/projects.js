document.addEventListener("DOMContentLoaded", () => {
    const screenshotFiles = [
        "car.png",
        "car1.png",
        "car2.png",
        "car3.png",
        "car4.png",
        "car5.png",
        "car6.png",
        "car7.png",
        "car8.png",
        "car9.png",
        "car10.png",
        "car11.png",
        "car12.png",
        "car13.png",
        "car14.png",
        "car15.png",
        "car16.png",
        "car17.png"
    ];
    const gallery = screenshotFiles.map((filename, index) => ({
        src: `assets/images/car-rental/${filename}`,
        alt: `Car Rental Booking Website screenshot ${index + 1}`
    }));
    window.projectGalleries = { "car-rental": gallery };

    const mainImage = document.querySelector('[data-gallery="car-rental"].project-main-image');
    const thumbnailContainer = document.getElementById("car-rental-thumbnails");

    gallery.forEach((item, index) => {
        const button = document.createElement("button");
        const thumbnail = document.createElement("img");
        button.type = "button";
        button.className = "gallery-thumbnail";
        button.setAttribute("aria-label", `Show Car Rental screenshot ${index + 1}`);
        button.setAttribute("aria-current", String(index === 0));
        thumbnail.src = item.src;
        thumbnail.alt = "";
        thumbnail.width = 1919;
        thumbnail.height = 921;
        thumbnail.loading = "lazy";
        button.appendChild(thumbnail);
        button.addEventListener("click", () => {
            mainImage.classList.add("image-fade");
            window.setTimeout(() => {
                mainImage.src = item.src;
                mainImage.dataset.full = item.src;
                mainImage.alt = item.alt;
                mainImage.classList.remove("image-fade");
            }, 120);
            thumbnailContainer.querySelectorAll("button").forEach((thumbnailButton) => {
                thumbnailButton.setAttribute("aria-current", String(thumbnailButton === button));
            });
        });
        thumbnailContainer.appendChild(button);
    });

    const projectDetails = {
        cleaning: {
            title: "Cleaning Services Website",
            paragraphs: [
                "A comprehensive full-stack cleaning services platform with online booking, secure Stripe payments, automated PHPMailer notifications, and an intelligent chatbot.",
                "PHP backend, MySQL data management, and a responsive HTML5, CSS3, and JavaScript frontend.",
                "Live project: eaprimesolutions.com.au"
            ]
        },
        school: {
            title: "School Scheduling System",
            paragraphs: [
                "An advanced web-based scheduling system designed to automate subject assignment and timetable generation for educational institutions, including teacher workloads and subject assignments.",
                "The capstone project includes secure teacher authentication, personalized schedule dashboards, and administrative controls. It uses PHP for backend business logic and MySQL, managed through phpMyAdmin, for data management."
            ]
        },
        "car-rental": {
            title: "Car Rental Booking Website",
            paragraphs: [
                "A Laravel 12 and MySQL car-rental platform where customers can browse the fleet, check vehicle availability, and book self-drive or with-driver rentals.",
                "Self-drive bookings include driver's license submission for administrator review before approval. Customer accounts and an admin console support vehicle, booking, and verification management.",
                "Technologies: PHP, Laravel, MySQL (MariaDB), JavaScript, HTML, CSS, Vite, Bootstrap Icons, Visual Studio Code, and XAMPP."
            ]
        }
    };

    const modal = document.getElementById("project-modal");
    const modalTitle = document.getElementById("project-modal-title");
    const modalContent = document.getElementById("project-modal-content");
    const closeButton = document.getElementById("project-modal-close");
    let previousFocus = null;
    let originalBodyOverflow = "";

    document.querySelectorAll("[data-project-details]").forEach((button) => {
        button.addEventListener("click", () => openDetails(button.dataset.projectDetails, button));
    });

    function openDetails(key, trigger) {
        const details = projectDetails[key];
        if (!details) return;
        previousFocus = trigger;
        originalBodyOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        modalTitle.textContent = details.title;
        modalContent.replaceChildren(...details.paragraphs.map((text) => {
            const paragraph = document.createElement("p");
            paragraph.textContent = text;
            return paragraph;
        }));
        modal.hidden = false;
        modal.setAttribute("aria-hidden", "false");
        closeButton.focus();
    }

    function closeDetails() {
        modal.hidden = true;
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = originalBodyOverflow;
        if (previousFocus) previousFocus.focus();
    }

    closeButton.addEventListener("click", closeDetails);
    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeDetails();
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
        if (event.key === "Escape") closeDetails();
    });
});
