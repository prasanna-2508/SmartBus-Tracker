// ===== SmartBus Tracker — Main Script =====
document.addEventListener('DOMContentLoaded', () => {

    // --- Theme Toggle ---
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('smartbus-theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('smartbus-theme', next);
        updateThemeIcon(next);
    });

    function updateThemeIcon(theme) {
        themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }

    // --- Mobile Menu ---
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    mobileMenuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        });
    });

    // --- Active Nav on Scroll ---
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(sec => {
            const top = sec.offsetTop - 120;
            if (window.scrollY >= top) current = sec.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) link.classList.add('active');
        });
        // Header shrink on scroll
        const header = document.getElementById('header');
        if (window.scrollY > 50) header.style.boxShadow = '0 4px 30px rgba(0,0,0,0.2)';
        else header.style.boxShadow = 'none';
    });

    // --- Animated Counter ---
    const counters = document.querySelectorAll('.hero-stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));

    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = Math.floor(current).toLocaleString();
        }, 16);
    }

    // --- Scroll Reveal Animations ---
    const revealEls = document.querySelectorAll('.glass-card, .section-header, .station-item, .hero-text, .hero-visual');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    revealEls.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });

    // --- Search Route ---
    const searchBtn = document.getElementById('searchRouteBtn');
    const searchResult = document.getElementById('searchResult');
    const fromInput = document.getElementById('fromInput');
    const toInput = document.getElementById('toInput');

    searchBtn.addEventListener('click', () => {
        if (fromInput.value.trim() === '') fromInput.value = 'Central Station';
        if (toInput.value.trim() === '') toInput.value = 'Tech Park';
        searchResult.classList.remove('hidden');
        searchResult.style.animation = 'none';
        // force reflow
        void searchResult.offsetWidth;
        searchResult.style.animation = 'fadeInUp 0.5s ease';
    });

    // Swap button
    const swapBtn = document.getElementById('swapBtn');
    swapBtn.addEventListener('click', () => {
        const temp = fromInput.value;
        fromInput.value = toInput.value;
        toInput.value = temp;
    });

    // --- Track My Bus Button ---
    const trackBtns = document.querySelectorAll('#trackMyBusBtn, #heroTrackBtn');
    trackBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const mapBus = document.getElementById('mapBus');
            if (mapBus) {
                mapBus.style.animation = 'none';
                void mapBus.offsetWidth;
                mapBus.style.animation = 'busFloat 3s ease-in-out infinite';
            }
            // Scroll to live tracking
            document.getElementById('live-tracking').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // --- Book Now Buttons ---
    const bookBtns = document.querySelectorAll('.btn-book');
    const bookingModal = document.getElementById('bookingModal');
    const closeModal = document.getElementById('closeModal');

    bookBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            bookingModal.classList.add('active');
            // Reset checkmark animation
            const check = bookingModal.querySelector('.checkmark-check');
            if (check) {
                check.style.animation = 'none';
                void check.offsetWidth;
                check.style.animation = 'checkDraw 0.6s 0.3s ease forwards';
            }
        });
    });

    closeModal.addEventListener('click', () => {
        bookingModal.classList.remove('active');
    });

    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) bookingModal.classList.remove('active');
    });

    // --- Payment Option Selection ---
    const paymentOptions = document.querySelectorAll('.payment-option');
    paymentOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            paymentOptions.forEach(o => {
                o.style.borderColor = '';
                o.style.background = '';
            });
            opt.style.borderColor = 'var(--accent-blue)';
            opt.style.background = 'rgba(59,130,246,0.08)';
        });
    });

    // --- Chatbot ---
    const chatbotBtn = document.getElementById('chatbotBtn');
    const chatbotPanel = document.getElementById('chatbotPanel');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const chatMessages = document.getElementById('chatbotMessages');

    chatbotBtn.addEventListener('click', () => {
        chatbotPanel.classList.toggle('active');
        const badge = chatbotBtn.querySelector('.chatbot-badge');
        if (badge) badge.style.display = 'none';
    });
    chatbotClose.addEventListener('click', () => chatbotPanel.classList.remove('active'));

    function addChatMessage(text, sender) {
        const msg = document.createElement('div');
        msg.className = 'chat-message ' + sender;
        msg.innerHTML = '<div class="chat-bubble">' + text + '</div>';
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    const botReplies = [
        "I can help you find bus routes! Try searching in the route planner above. 🗺️",
        "Route 42X Express runs every 10 minutes from Central Station. ⏱️",
        "You can book tickets directly from the Tickets section! 🎟️",
        "Our buses are GPS-tracked in real-time for your convenience. 📡",
        "Need help with something specific? I'm here to assist! 😊",
        "The day pass at ₹150 gives you unlimited rides on all routes! 🚌",
    ];
    let replyIndex = 0;

    function sendChat() {
        const text = chatInput.value.trim();
        if (!text) return;
        addChatMessage(text, 'user');
        chatInput.value = '';
        setTimeout(() => {
            addChatMessage(botReplies[replyIndex % botReplies.length], 'bot');
            replyIndex++;
        }, 800);
    }

    chatSendBtn.addEventListener('click', sendChat);
    chatInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendChat(); });

    // --- Notification Popup ---
    const notifPopup = document.getElementById('notificationPopup');
    const notifClose = document.getElementById('notificationClose');
    setTimeout(() => { notifPopup.classList.add('active'); }, 4000);
    notifClose.addEventListener('click', () => notifPopup.classList.remove('active'));
    // Auto-hide after 8 seconds
    setTimeout(() => { notifPopup.classList.remove('active'); }, 12000);

    // --- Progress Bar Animation ---
    let progress = 55;
    const progressFill = document.getElementById('progressFill');
    const progressBus = document.getElementById('progressBus');
    function updateProgress(val) {
        progressFill.style.width = val + '%';
        progressBus.style.left = val + '%';
    }
    // Simulate slow progress
    setInterval(() => {
        if (progress < 98) {
            progress += 0.3;
            updateProgress(progress);
        }
    }, 3000);

    // --- Use My Location Button ---
    const useMyLoc = document.getElementById('useMyLocation');
    useMyLoc.addEventListener('click', () => {
        fromInput.value = '📍 My Current Location';
        fromInput.style.color = 'var(--accent-green)';
        setTimeout(() => { fromInput.style.color = ''; }, 2000);
    });

    // --- Keyboard shortcut: Escape to close modals ---
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            bookingModal.classList.remove('active');
            chatbotPanel.classList.remove('active');
            notifPopup.classList.remove('active');
        }
    });
});
