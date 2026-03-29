document.addEventListener("DOMContentLoaded", () => {
    
    /* 1. Loader Initialization */
    const loader = document.getElementById("loader");
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 600);
    }, 1200); // 1.2s loading screen

    /* 2. Set Current Year in Footer */
    const yearEl = document.getElementById("current-year");
    if(yearEl) yearEl.textContent = new Date().getFullYear();

    /* 3. Dark Mode Toggle (Desktop + Mobile) */
    const themeBtns = document.querySelectorAll("#theme-toggle, #theme-toggle-mobile");
    const body = document.body;
    
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        body.classList.add("dark-mode");
        themeBtns.forEach(btn => btn.innerHTML = '<i class="fa-solid fa-sun"></i> Toggle Light Mode');
    }

    themeBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            body.classList.toggle("dark-mode");
            const isDark = body.classList.contains("dark-mode");
            localStorage.setItem("theme", isDark ? "dark" : "light");
            
            themeBtns.forEach(b => {
                b.innerHTML = isDark 
                    ? '<i class="fa-solid fa-sun"></i> Toggle Light Mode'
                    : '<i class="fa-solid fa-moon"></i> Toggle Dark Mode';
            });
        });
    });

    /* 4. Mobile Menu Navigation */
    const mobileBtn = document.querySelector(".mobile-menu-btn");
    const closeBtn = document.querySelector(".menu-close");
    const mobileOverlay = document.querySelector(".mobile-menu-overlay");
    const backdrop = document.querySelector(".menu-backdrop");
    const mobileLinks = document.querySelectorAll(".mobile-links a");

    function toggleMenu() {
        mobileOverlay.classList.toggle("active");
        backdrop.classList.toggle("active");
        body.style.overflow = mobileOverlay.classList.contains("active") ? "hidden" : "";
    }

    mobileBtn.addEventListener("click", toggleMenu);
    closeBtn.addEventListener("click", toggleMenu);
    backdrop.addEventListener("click", toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener("click", toggleMenu);
    });

    /* 5. Sticky Navbar */
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 30) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    /* 6. Back to Top Button */
    const backToTopBtn = document.getElementById("back-to-top");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 600) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* 7. Scroll Reveal Animations System */
    const reveals = document.querySelectorAll('.reveal');
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    reveals.forEach(reveal => {
        appearOnScroll.observe(reveal);
    });

    /* 8. Rate Calculator with Counter Animation */
    const rateForm = document.getElementById("rate-form");
    const calcResult = document.getElementById("calc-result");
    const priceValue = document.getElementById("price-value");

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = (progress * (end - start) + start).toLocaleString('en-IN', { maximumFractionDigits: 2 });
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end.toLocaleString('en-IN', { maximumFractionDigits: 2 });
            }
        };
        window.requestAnimationFrame(step);
    }

    rateForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const weight = parseFloat(document.getElementById("weight").value);
        const distance = parseFloat(document.getElementById("distance").value);
        const service = document.getElementById("service").value;

        // Formula
        let estimate = 1000 + (distance * 15) + (weight * 5);
        if (service === "express") estimate *= 1.2;
        if (weight >= 1000) estimate *= 0.9;

        calcResult.classList.remove("hidden");
        
        // Counter Anim
        animateValue(priceValue, 0, estimate, 1000); // 1 second tally
    });

    /* 9. Awesome Shipment Tracking Engine */
    const trackBtn = document.getElementById("track-btn");
    const trackIdInput = document.getElementById("track-id");
    const trackResult = document.getElementById("tracking-result");
    const displayTrackId = document.getElementById("display-track-id");
    
    const progressFill = document.getElementById("progress-fill");
    const stepTransit = document.getElementById("step-transit");
    const stepDelivery = document.getElementById("step-delivery");
    const statusBadge = document.getElementById("status-badge");
    const estDateEl = document.getElementById("est-date");

    trackBtn.addEventListener("click", () => {
        const id = trackIdInput.value.trim();
        if (id === "") {
            trackIdInput.focus();
            trackIdInput.style.borderBottom = "2px solid red";
            setTimeout(() => trackIdInput.style.borderBottom = "", 1000);
            return;
        }

        displayTrackId.textContent = id.toUpperCase();
        
        // Reset Progress initially
        progressFill.style.width = "0%";
        progressFill.style.height = "0%";
        stepTransit.classList.remove("active");
        stepDelivery.classList.remove("active");
        statusBadge.textContent = "Checking...";
        statusBadge.style.backgroundColor = "#555";
        statusBadge.style.boxShadow = "none";
        
        trackResult.classList.remove("hidden");
        trackResult.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Simulate Future Date Date string
        const futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + Math.floor(Math.random() * 4) + 1);
        estDateEl.textContent = futureDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

        trackBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Locating...';
        trackBtn.disabled = true;

        setTimeout(() => {
            trackBtn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Track';
            trackBtn.disabled = false;

            const isDelivered = Math.random() > 0.6; // 40% chance transit
            const isMobile = window.innerWidth <= 768; // Vertical progress on mobile

            if (isDelivered) {
                statusBadge.textContent = "Delivered";
                statusBadge.style.backgroundColor = "var(--success)";
                statusBadge.style.boxShadow = "0 0 15px rgba(46, 204, 113, 0.5)";
                
                // Animate progress smoothly
                if(isMobile) progressFill.style.height = "100%";
                else progressFill.style.width = "100%";
                
                setTimeout(() => stepTransit.classList.add("active"), 500);
                setTimeout(() => stepDelivery.classList.add("active"), 1500);
            } else {
                statusBadge.textContent = "In Transit";
                statusBadge.style.backgroundColor = "var(--accent)";
                statusBadge.style.boxShadow = "0 0 15px rgba(243, 156, 18, 0.4)";
                
                if(isMobile) progressFill.style.height = "50%";
                else progressFill.style.width = "50%";
                
                setTimeout(() => stepTransit.classList.add("active"), 500);
            }
        }, 1500);
    });

    /* 10. Contact Form Animations */
    const contactForm = document.getElementById("contact-form");
    if(contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector("button");
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '<i class="fa-solid fa-gear fa-spin"></i> Sending Details...';
            btn.disabled = true;
            btn.style.opacity = '0.8';

            setTimeout(() => {
                btn.innerHTML = 'Delivered Successfully! <i class="fa-solid fa-check"></i>';
                btn.style.backgroundColor = "var(--success)";
                btn.style.boxShadow = "0 5px 15px rgba(46, 204, 113, 0.4)";
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.backgroundColor = "";
                    btn.style.boxShadow = "";
                    btn.disabled = false;
                    btn.style.opacity = '1';
                }, 4000);
            }, 2000);
        });
    }
});
