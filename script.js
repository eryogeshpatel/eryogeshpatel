/* =========================================================
   YOGESH PATEL PORTFOLIO - MAIN JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       PRELOADER
    ===================================================== */

    const preloader = document.getElementById("preloader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            if (preloader) {
                preloader.classList.add("hide");
            }
        }, 1800);
    });


    /* =====================================================
       NAVBAR - MOBILE MENU
    ===================================================== */

    const menuIcon = document.querySelector(".menu-icon");
    const navbar = document.querySelector(".navbar");

    if (menuIcon && navbar) {

        menuIcon.addEventListener("click", () => {
            navbar.classList.toggle("active");

            const icon = menuIcon.querySelector("i");

            if (icon) {
                if (navbar.classList.contains("active")) {
                    icon.classList.remove("fa-bars");
                    icon.classList.add("fa-xmark");
                } else {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            }
        });

        document.querySelectorAll(".navbar a").forEach(link => {
            link.addEventListener("click", () => {
                navbar.classList.remove("active");

                const icon = menuIcon.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            });
        });
    }


    /* =====================================================
       STICKY HEADER
    ===================================================== */

    const header = document.querySelector(".header");

    function handleHeader() {

        if (!header) return;

        if (window.scrollY > 80) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }
    }

    window.addEventListener("scroll", handleHeader);

    handleHeader();


    /* =====================================================
       ACTIVE NAVIGATION LINK
    ===================================================== */

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navbar a");

    function updateActiveNav() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", updateActiveNav);

    updateActiveNav();


    /* =====================================================
       TYPING EFFECT
    ===================================================== */

    const typingElement = document.querySelector(".typing-text");

    if (typingElement) {

        const texts = [
            "Java Developer",
            "Aspiring Software Engineer",
            "Upcoming Assistant System Engineer at TCS"
        ];

        let textIndex = 0;
        let characterIndex = 0;
        let isDeleting = false;

        function typeEffect() {

            const currentText = texts[textIndex];

            if (isDeleting) {

                typingElement.textContent =
                    currentText.substring(0, characterIndex - 1);

                characterIndex--;

            } else {

                typingElement.textContent =
                    currentText.substring(0, characterIndex + 1);

                characterIndex++;
            }

            let typingSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && characterIndex === currentText.length) {

                typingSpeed = 1800;
                isDeleting = true;

            } else if (isDeleting && characterIndex === 0) {

                isDeleting = false;

                textIndex++;

                if (textIndex >= texts.length) {
                    textIndex = 0;
                }

                typingSpeed = 500;
            }

            setTimeout(typeEffect, typingSpeed);
        }

        typeEffect();
    }


    /* =====================================================
       SCROLL REVEAL ANIMATION
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".reveal, " +
        ".timeline-item, " +
        ".skill-card, " +
        ".project-card, " +
        ".certificate-card, " +
        ".about-content, " +
        ".about-image, " +
        ".contact-info, " +
        ".contact-form"
    );

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry, index) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    entry.target.style.transitionDelay =
                        `${(index % 5) * 0.08}s`;

                    observer.unobserve(entry.target);
                }
            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -50px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* =====================================================
       SKILL BAR ANIMATION
    ===================================================== */

    const skillBars = document.querySelectorAll(".skill-bar span");

    const skillObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const bar = entry.target;

                    const targetWidth =
                        bar.getAttribute("data-width") ||
                        bar.style.width;

                    bar.style.width = "0%";

                    setTimeout(() => {
                        bar.style.transition =
                            "width 1.5s cubic-bezier(0.25, 1, 0.5, 1)";

                        bar.style.width = targetWidth;
                    }, 150);

                    observer.unobserve(bar);
                }
            });

        },
        {
            threshold: 0.5
        }
    );

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });


    /* =====================================================
       ABOUT IMAGE 3D TILT EFFECT
    ===================================================== */

    const aboutImageBox =
        document.querySelector(".about-image-box");

    if (aboutImageBox && window.innerWidth > 768) {

        aboutImageBox.addEventListener("mousemove", event => {

            const rect =
                aboutImageBox.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;

            const rotateX =
                ((y - centerY) / centerY) * -5;

            const rotateY =
                ((x - centerX) / centerX) * 5;

            aboutImageBox.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-5px)`;
        });

        aboutImageBox.addEventListener("mouseleave", () => {

            aboutImageBox.style.transform =
                "perspective(1000px) rotateX(0deg) rotateY(0deg)";
        });
    }


    /* =====================================================
       HOME VISUAL MOUSE PARALLAX EFFECT
    ===================================================== */

    const homeVisual =
        document.querySelector(".home-visual");

    if (homeVisual && window.innerWidth > 991) {

        document.addEventListener("mousemove", event => {

            const x =
                (window.innerWidth / 2 - event.clientX) / 80;

            const y =
                (window.innerHeight / 2 - event.clientY) / 80;

            homeVisual.style.transform =
                `translate(${x}px, ${y}px)`;
        });
    }


    /* =====================================================
       FLOATING TECH ICONS RANDOM MOVEMENT
    ===================================================== */

    const floatingTech =
        document.querySelectorAll(".floating-tech");

    floatingTech.forEach((element, index) => {

        element.style.animationDelay =
            `${index * 0.4}s`;

        element.addEventListener("mouseenter", () => {

            element.style.transform =
                "scale(1.15) rotate(10deg)";

            element.style.boxShadow =
                "0 0 30px rgba(0, 229, 255, 0.5)";
        });

        element.addEventListener("mouseleave", () => {

            element.style.transform = "";
            element.style.boxShadow = "";
        });
    });


    /* =====================================================
       PROJECT CARD TILT EFFECT
    ===================================================== */

    const projectCards =
        document.querySelectorAll(".project-card");

    if (window.innerWidth > 768) {

        projectCards.forEach(card => {

            card.addEventListener("mousemove", event => {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;

                const rotateY =
                    ((x - rect.width / 2) /
                        (rect.width / 2)) * 3;

                const rotateX =
                    ((y - rect.height / 2) /
                        (rect.height / 2)) * -3;

                card.style.transform =
                    `perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-10px)`;
            });

            card.addEventListener("mouseleave", () => {

                card.style.transform =
                    "perspective(1000px) rotateX(0) rotateY(0)";
            });
        });
    }


    /* =====================================================
       SKILL CARD HOVER EFFECT
    ===================================================== */

    const skillCards =
        document.querySelectorAll(".skill-card");

    skillCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform =
                "translateY(-10px) scale(1.02)";
        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";
        });
    });


    /* =====================================================
       CERTIFICATE CARD STAGGER EFFECT
    ===================================================== */

    const certificateCards =
        document.querySelectorAll(".certificate-card");

    certificateCards.forEach((card, index) => {

        card.style.transitionDelay =
            `${index * 0.08}s`;
    });


    /* =====================================================
       VISITOR COUNTER
    ===================================================== */

    const visitorCount =
        document.querySelector(".visitor-count");

    if (visitorCount) {

        let storedVisits =
            localStorage.getItem("yogeshPortfolioVisits");

        if (!storedVisits) {
            storedVisits = 0;
        }

        storedVisits =
            parseInt(storedVisits, 10) + 1;

        localStorage.setItem(
            "yogeshPortfolioVisits",
            storedVisits
        );

        let currentCount = 0;

        const animateCounter = () => {

            const increment =
                Math.ceil(storedVisits / 60);

            currentCount += increment;

            if (currentCount >= storedVisits) {
                currentCount = storedVisits;
            }

            visitorCount.textContent =
                currentCount.toLocaleString();

            if (currentCount < storedVisits) {
                requestAnimationFrame(animateCounter);
            }
        };

        const visitorObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            animateCounter();

                            visitorObserver.unobserve(
                                entry.target
                            );
                        }
                    });
                },
                {
                    threshold: 0.5
                }
            );

        visitorObserver.observe(visitorCount);
    }


    /* =====================================================
       CONTACT FORM
    ===================================================== */

    const contactForm =
        document.querySelector(".contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const name =
                contactForm.querySelector(
                    'input[name="name"]'
                );

            const email =
                contactForm.querySelector(
                    'input[name="email"]'
                );

            const message =
                contactForm.querySelector(
                    'textarea[name="message"]'
                );

            if (!name || !email || !message) {
                return;
            }

            if (
                name.value.trim() === "" ||
                email.value.trim() === "" ||
                message.value.trim() === ""
            ) {

                alert(
                    "Please fill in all the fields."
                );

                return;
            }

            const subject =
                encodeURIComponent(
                    "Portfolio Contact - " +
                    name.value
                );

            const body =
                encodeURIComponent(
                    "Name: " +
                    name.value +
                    "\n\nEmail: " +
                    email.value +
                    "\n\nMessage:\n" +
                    message.value
                );

            window.location.href =
                `mailto:yogeshpatel0224@gmail.com` +
                `?subject=${subject}&body=${body}`;
        });
    }


    /* =====================================================
       SCROLL TO TOP BUTTON
    ===================================================== */

    const scrollTop =
        document.querySelector(".scroll-top");

    if (scrollTop) {

        window.addEventListener(
            "scroll",
            () => {

                if (window.scrollY > 500) {

                    scrollTop.classList.add("show");

                } else {

                    scrollTop.classList.remove("show");
                }
            }
        );

        scrollTop.addEventListener(
            "click",
            () => {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }
        );
    }


    /* =====================================================
       SMOOTH SCROLL FOR NAVIGATION
    ===================================================== */

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(anchor => {

        anchor.addEventListener(
            "click",
            event => {

                const targetId =
                    anchor.getAttribute("href");

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }

                const target =
                    document.querySelector(
                        targetId
                    );

                if (target) {

                    event.preventDefault();

                    const headerHeight =
                        header ?
                        header.offsetHeight :
                        0;

                    const targetPosition =
                        target.offsetTop -
                        headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: "smooth"
                    });
                }
            }
        );
    });


    /* =====================================================
       CURSOR GLOW EFFECT
    ===================================================== */

    const cursorGlow =
        document.createElement("div");

    cursorGlow.className =
        "cursor-glow";

    cursorGlow.style.position = "fixed";
    cursorGlow.style.width = "250px";
    cursorGlow.style.height = "250px";
    cursorGlow.style.borderRadius = "50%";
    cursorGlow.style.pointerEvents = "none";
    cursorGlow.style.zIndex = "-1";
    cursorGlow.style.background =
        "radial-gradient(circle, rgba(0,229,255,0.05), transparent 70%)";
    cursorGlow.style.transform =
        "translate(-50%, -50%)";
    cursorGlow.style.transition =
        "left 0.15s ease, top 0.15s ease";

    document.body.appendChild(cursorGlow);

    document.addEventListener(
        "mousemove",
        event => {

            cursorGlow.style.left =
                `${event.clientX}px`;

            cursorGlow.style.top =
                `${event.clientY}px`;
        }
    );


    /* =====================================================
       BUTTON RIPPLE EFFECT
    ===================================================== */

    document.querySelectorAll(".btn").forEach(button => {

        button.addEventListener(
            "click",
            function (event) {

                const ripple =
                    document.createElement("span");

                const rect =
                    this.getBoundingClientRect();

                const size =
                    Math.max(
                        rect.width,
                        rect.height
                    );

                ripple.style.position =
                    "absolute";

                ripple.style.width =
                    `${size}px`;

                ripple.style.height =
                    `${size}px`;

                ripple.style.left =
                    `${event.clientX - rect.left - size / 2}px`;

                ripple.style.top =
                    `${event.clientY - rect.top - size / 2}px`;

                ripple.style.borderRadius =
                    "50%";

                ripple.style.background =
                    "rgba(255,255,255,0.35)";

                ripple.style.transform =
                    "scale(0)";

                ripple.style.animation =
                    "buttonRipple 0.6s ease-out";

                ripple.style.pointerEvents =
                    "none";

                this.appendChild(ripple);

                setTimeout(() => {
                    ripple.remove();
                }, 600);
            }
        );
    });


    /* =====================================================
       DYNAMIC RIPPLE ANIMATION STYLE
    ===================================================== */

    const rippleStyle =
        document.createElement("style");

    rippleStyle.textContent = `
        @keyframes buttonRipple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;

    document.head.appendChild(rippleStyle);


    /* =====================================================
       DISABLE CONTEXT MENU
       Optional - Remove if you don't want this feature
    ===================================================== */

    // document.addEventListener("contextmenu", event => {
    //     event.preventDefault();
    // });


    /* =====================================================
       CONSOLE MESSAGE
    ===================================================== */

    console.log(
        "%c ER Yogesh Patel Portfolio ",
        "background:#00e5ff;color:#061018;font-size:16px;font-weight:bold;padding:8px;"
    );

    console.log(
        "%c Welcome to Yogesh Patel's Portfolio!",
        "color:#00e5ff;font-size:14px;"
    );

});