document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("chatbot-toggle");
    const close = document.getElementById("chatbot-close");
    const chatWindow = document.getElementById("chatbot-window");
    const messages = document.getElementById("chatbot-messages");
    const input = document.getElementById("chatbot-input");
    const form = document.getElementById("chatbot-form");
    const chatbotKnowledge = [
        {
            keywords: ["email", "gmail", "mail"],
            answer: "📧 You can email me at 09plasabas@gmail.com. Reply times vary, but I’ll get back to you as soon as I can."
        },
        {
            keywords: ["call", "text", "phone", "number", "contact", "sms", "mobile"],
            answer: "📱 Text or call me at 09686107611. You can also email 09plasabas@gmail.com or use the contact form on this page."
        },
        {
            keywords: ["hire", "available", "availability", "work with", "freelance", "job"],
            answer: "For project or role inquiries, send details to 09plasabas@gmail.com or call/text 09686107611 so we can discuss fit and availability."
        },
        {
            keywords: ["who", "about", "yourself", "introduce"],
            answer: "I'm Boaz Jay Plasabas, an AI-First Full-Stack Developer (junior level) building web applications with PHP, JavaScript, HTML5, Tailwind CSS, and MySQL."
        },
        {
            keywords: ["skill", "tech", "stack", "technology", "language", "tools"],
            answer: "Frontend: HTML5, CSS3, JavaScript, TypeScript, Tailwind CSS, Bootstrap, Flutter, and Dart. Backend: PHP, Laravel, MySQL, MariaDB, Firebase, and Supabase. Tools include Git & GitHub, Stripe API, PHPMailer, EmailJS, Vite, Bootstrap Icons, Visual Studio Code, and XAMPP."
        },
        {
            keywords: ["project", "portfolio", "work", "built", "made"],
            answer: "Featured projects include a Cleaning Services booking website with Stripe payments and email notifications, a School Scheduling System capstone, and a Car Rental Booking Website. Scroll to the Projects section to see them."
        },
        {
            keywords: ["cleaning", "booking", "stripe", "payment"],
            answer: "The Cleaning Services website has online booking, Stripe payments, automated PHPMailer email notifications, and a chatbot. You can view it live from the Projects section."
        },
        {
            keywords: ["school", "schedule", "scheduling", "capstone"],
            answer: "The School Scheduling System automates subject assignment and timetable generation, with teacher login, personal dashboards, and admin controls. It was my capstone, built with PHP and MySQL."
        },
        {
            keywords: ["car rental", "rental", "fleet"],
            answer: "I've also built a car rental booking platform with Laravel 12: fleet browsing, availability checking, and self-drive or with-driver bookings. Check the Projects section for details."
        },
        {
            keywords: ["website", "build me", "make me", "create", "develop", "custom"],
            answer: "I can build websites such as business sites, booking systems, and portfolios. Tell me what you need by email (09plasabas@gmail.com) or text (09686107611), and I'll get back to you."
        },
        {
            keywords: ["price", "cost", "rate", "how much", "quote", "budget", "fee"],
            answer: "Pricing depends on the features and size of the project. Send me your requirements for a free quote: 09plasabas@gmail.com or 09686107611."
        },
        {
            keywords: ["how long", "timeline", "deadline", "turnaround", "duration", "days"],
            answer: "Timelines depend on the scope and features. Share your requirements at 09plasabas@gmail.com or 09686107611 for an estimate."
        },
        {
            keywords: ["responsive", "mobile friendly", "phone friendly"],
            answer: "Yes, every site I build is responsive and works on phones, tablets, and desktops."
        },
        {
            keywords: ["ai", "copilot", "chatgpt", "vibe"],
            answer: "I'm an AI-First developer: I use tools like GitHub Copilot to build faster, while reviewing the code and learning the fundamentals behind security, debugging, and how the database, backend, and frontend connect."
        },
        {
            keywords: ["secure", "security", "safe"],
            answer: "I follow security basics such as input validation, prepared statements for database queries, and keeping API keys out of the frontend. Payments are handled through Stripe, so card details never touch my server."
        },
        {
            keywords: ["maintenance", "support", "update", "after", "fix", "bug"],
            answer: "I can help with fixes and updates after launch. Let's discuss the details when we talk about your project."
        },
        {
            keywords: ["award", "certificate", "achievement", "recognition"],
            answer: "I received Best in Web Development and Best in UI/UX Design. You can view the certificates in the Awards section."
        },
        {
            keywords: ["resume", "cv"],
            answer: "There isn't a resume download link on this page. Email me at 09plasabas@gmail.com to ask about my resume."
        },
        {
            keywords: ["github", "code", "source"],
            answer: "There isn't a public GitHub link on this portfolio. Email me at 09plasabas@gmail.com if you'd like to ask about code samples."
        },
        {
            keywords: ["facebook", "social", "messenger"],
            answer: "You can message me on Facebook using the link in the Contact section, or text 09686107611."
        },
        {
            keywords: ["hi", "hello", "hey", "good morning", "good afternoon"],
            answer: "Hello! 👋 Ask me about my skills, projects, pricing, or how to contact me."
        },
        {
            keywords: ["thanks", "thank you", "salamat"],
            answer: "You're welcome! 😊 Feel free to reach out anytime: 09plasabas@gmail.com or 09686107611."
        }
    ];
    const fallbackAnswer = "I'm not sure about that one. 😅 You can ask me about my skills, projects, pricing, or availability, or contact Boaz directly: 09plasabas@gmail.com / 09686107611.";

    function hasWholeWordOrPhrase(text, keyword) {
        const escapedKeyword = keyword
            .trim()
            .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
            .replace(/\s+/g, "\\s+");
        return new RegExp(`\\b${escapedKeyword}\\b`, "i").test(text);
    }

    function getChatbotReply(message) {
        const text = message.toLowerCase().trim();
        let bestAnswer = null;
        let bestScore = 0;

        for (const item of chatbotKnowledge) {
            let score = 0;
            for (const keyword of item.keywords) {
                if (hasWholeWordOrPhrase(text, keyword)) score += keyword.length;
            }
            if (score > bestScore) {
                bestScore = score;
                bestAnswer = item.answer;
            }
        }

        return bestAnswer || fallbackAnswer;
    }

    function setChatOpen(isOpen) {
        chatWindow.hidden = !isOpen;
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Close chat with Boaz" : "Open chat with Boaz");
        if (isOpen) input.focus();
        else toggle.focus();
    }

    toggle.addEventListener("click", () => setChatOpen(chatWindow.hidden));
    close.addEventListener("click", () => setChatOpen(false));

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !chatWindow.hidden) setChatOpen(false);
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const userMessage = input.value.trim();
        if (!userMessage) return;
        addMessage(userMessage, "user");
        input.value = "";
        window.setTimeout(() => addMessage(getChatbotReply(userMessage), "bot"), 250);
    });

    function addMessage(text, sender) {
        const message = document.createElement("div");
        message.className = `chat-message chat-message-${sender}`;
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        message.appendChild(paragraph);
        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
    }

});
