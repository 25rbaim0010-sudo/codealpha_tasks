// =========================================
// MOBILE NAVIGATION
// =========================================

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");


if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });


    document.querySelectorAll(".nav-links a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

        });

    });

}


// =========================================
// TYPEWRITER EFFECT
// =========================================

const typingElement =
    document.getElementById("typing-text");


const roles = [

    "AI & ML DEVELOPER",
    "PYTHON DEVELOPER",
    "MACHINE LEARNING ENTHUSIAST",
    "PROBLEM SOLVER"

];


let roleIndex = 0;
let characterIndex = 0;
let deleting = false;


function typeRole() {

    if (!typingElement) {
        return;
    }


    const currentRole = roles[roleIndex];


    if (!deleting) {

        typingElement.textContent =
            currentRole.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;


        if (characterIndex === currentRole.length) {

            deleting = true;

            setTimeout(typeRole, 1800);

            return;

        }

    } else {

        typingElement.textContent =
            currentRole.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;


        if (characterIndex === 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {

                roleIndex = 0;

            }

        }

    }


    const speed = deleting ? 40 : 70;

    setTimeout(typeRole, speed);

}


typeRole();


// =========================================
// MOUSE FOLLOWING GLOW
// =========================================

const mouseGlow =
    document.querySelector(".mouse-glow");


if (mouseGlow) {

    document.addEventListener("mousemove", (event) => {

        mouseGlow.style.left =
            `${event.clientX}px`;

        mouseGlow.style.top =
            `${event.clientY}px`;

    });

}


// =========================================
// SCROLL PROGRESS
// =========================================

const scrollProgress =
    document.querySelector(".scroll-progress");


function updateScrollProgress() {

    if (!scrollProgress) {
        return;
    }


    const scrollTop =
        window.scrollY;


    const documentHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;


    if (documentHeight <= 0) {
        return;
    }


    const progress =
        (scrollTop / documentHeight) * 100;


    scrollProgress.style.width =
        `${progress}%`;

}


window.addEventListener(
    "scroll",
    updateScrollProgress
);


// =========================================
// NAVBAR SCROLL EFFECT
// =========================================

const navbar =
    document.querySelector(".navbar-container");


function updateNavbar() {

    if (!navbar) {
        return;
    }


    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

}


window.addEventListener(
    "scroll",
    updateNavbar
);


// =========================================
// SCROLL REVEAL
// =========================================

const animatedElements =
    document.querySelectorAll(

        ".section-heading, " +
        ".about-layout, " +
        ".skill-card, " +
        ".project-card, " +
        ".resume-terminal, " +
        ".contact-box"

    );


animatedElements.forEach((element) => {

    element.classList.add("hidden");

});


const observer =
    new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


animatedElements.forEach((element) => {

    observer.observe(element);

});


// =========================================
// 3D PROJECT CARD TILT
// =========================================

const projectCards =
    document.querySelectorAll(".project-card");


projectCards.forEach((card) => {

    card.addEventListener("mousemove", (event) => {

        if (window.innerWidth <= 768) {
            return;
        }


        const rect =
            card.getBoundingClientRect();


        const x =
            event.clientX - rect.left;


        const y =
            event.clientY - rect.top;


        const centerX =
            rect.width / 2;


        const centerY =
            rect.height / 2;


        const rotateX =
            ((y - centerY) / centerY) * -4;


        const rotateY =
            ((x - centerX) / centerX) * 4;


        card.style.transform =
            `perspective(900px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)
             scale(1.01)`;


        const mouseX =
            ((event.clientX - rect.left) /
                rect.width) * 100;


        const mouseY =
            ((event.clientY - rect.top) /
                rect.height) * 100;


        card.style.background = `
            radial-gradient(
                circle at ${mouseX}% ${mouseY}%,
                rgba(0, 240, 255, 0.07),
                rgba(12, 16, 27, 0.94) 45%
            )
        `;

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

        card.style.background = "";

    });

});


// =========================================
// MAGNETIC BUTTONS
// =========================================

const magneticElements =
    document.querySelectorAll(

        ".neon-button, " +
        ".outline-button, " +
        ".resume-button"

    );


magneticElements.forEach((button) => {

    button.addEventListener("mousemove", (event) => {

        if (window.innerWidth <= 768) {
            return;
        }


        const rect =
            button.getBoundingClientRect();


        const x =
            event.clientX -
            rect.left -
            rect.width / 2;


        const y =
            event.clientY -
            rect.top -
            rect.height / 2;


        button.style.transform =
            `translate(${x * 0.12}px, ${y * 0.12}px)`;

    });


    button.addEventListener("mouseleave", () => {

        button.style.transform = "";

    });

});


// =========================================
// ACTIVE NAVIGATION
// =========================================

const sections =
    document.querySelectorAll("main section[id]");


const navigationItems =
    document.querySelectorAll(".nav-links a");


function updateActiveNavigation() {

    let currentSection = "";


    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 180;


        const sectionBottom =
            sectionTop + section.offsetHeight;


        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationItems.forEach((link) => {

        link.classList.remove("active");


        const target =
            link.getAttribute("href");


        if (target === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);


// Run once when page loads

updateActiveNavigation();


// =========================================
// INITIALIZE SCROLL EFFECTS
// =========================================

updateScrollProgress();
updateNavbar();