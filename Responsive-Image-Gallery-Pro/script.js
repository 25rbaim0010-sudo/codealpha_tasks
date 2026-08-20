/* ==========================================================
   Responsive Image Gallery Pro
   Version 2.0
========================================================== */

/* ===========================
   DOM ELEMENTS
=========================== */

const galleryItems = [...document.querySelectorAll(".gallery-item")];
const filterButtons = document.querySelectorAll(".filter-btn");

const searchInput = document.getElementById("searchInput");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");

const imageTitle = document.getElementById("image-title");
const imageCategory = document.getElementById("image-category");
const imageCount = document.getElementById("image-count");

const closeBtn = document.getElementById("closeBtn");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const scrollTopBtn = document.getElementById("scrollTop");


/* ===========================
   VARIABLES
=========================== */

let currentIndex = 0;

let visibleImages = [...galleryItems];

let activeFilter = "all";


/* ===========================
   UPDATE GALLERY
=========================== */

function updateGallery() {

    const searchValue = searchInput.value
        .trim()
        .toLowerCase();

    visibleImages = [];

    galleryItems.forEach(item => {

        const category =
            item.classList[1];

        const title =
            item.dataset.title.toLowerCase();

        const matchFilter =
            activeFilter === "all" ||
            category === activeFilter;

        const matchSearch =
            title.includes(searchValue);

        if (matchFilter && matchSearch) {

            item.style.display = "block";

            visibleImages.push(item);

        }

        else {

            item.style.display = "none";

        }

    });

}


/* ===========================
   FILTER BUTTONS
=========================== */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        activeFilter =
            button.dataset.filter;

        updateGallery();

    });

});


/* ===========================
   SEARCH
=========================== */

searchInput.addEventListener("input", () => {

    updateGallery();

});


/* ===========================
   OPEN LIGHTBOX
=========================== */

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        updateGallery();

        currentIndex =
            visibleImages.indexOf(item);

        if (currentIndex === -1) return;

        openLightbox();

    });

});


function openLightbox() {

    const item =
        visibleImages[currentIndex];

    const img =
        item.querySelector("img");

    const title =
        item.dataset.title;

    const category =
        item.classList[1];

    lightbox.classList.add("active");

    lightbox.style.animation =
        "fadeIn .35s ease";

    lightboxImage.src = img.src;

    imageTitle.textContent = title;

    imageCategory.textContent =
        category.charAt(0).toUpperCase() +
        category.slice(1);

    imageCount.textContent =
        `${currentIndex + 1} / ${visibleImages.length}`;

}
/* ===========================
   CLOSE LIGHTBOX
=========================== */

closeBtn.addEventListener("click", closeLightbox);

function closeLightbox() {

    lightbox.style.animation = "fadeOut .3s ease";

    setTimeout(() => {

        lightbox.classList.remove("active");

    }, 250);

}


/* ===========================
   UPDATE LIGHTBOX
=========================== */

function updateLightbox() {

    const item = visibleImages[currentIndex];

    if (!item) return;

    const img = item.querySelector("img");

    const title = item.dataset.title;

    const category = item.classList[1];

    lightboxImage.style.opacity = "0";

    setTimeout(() => {

        lightboxImage.src = img.src;

        imageTitle.textContent = title;

        imageCategory.textContent =
            category.charAt(0).toUpperCase() +
            category.slice(1);

        imageCount.textContent =
            `${currentIndex + 1} / ${visibleImages.length}`;

        lightboxImage.style.opacity = "1";

    }, 150);

}


/* ===========================
   NEXT IMAGE
=========================== */

nextBtn.addEventListener("click", () => {

    if (visibleImages.length === 0) return;

    currentIndex++;

    if (currentIndex >= visibleImages.length) {

        currentIndex = 0;

    }

    updateLightbox();

});


/* ===========================
   PREVIOUS IMAGE
=========================== */

prevBtn.addEventListener("click", () => {

    if (visibleImages.length === 0) return;

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = visibleImages.length - 1;

    }

    updateLightbox();

});


/* ===========================
   CLICK OUTSIDE TO CLOSE
=========================== */

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        closeLightbox();

    }

});


/* ===========================
   KEYBOARD SHORTCUTS
=========================== */

document.addEventListener("keydown", (e) => {

    if (!lightbox.classList.contains("active")) return;

    switch (e.key) {

        case "Escape":

            closeLightbox();

            break;

        case "ArrowRight":

            nextBtn.click();

            break;

        case "ArrowLeft":

            prevBtn.click();

            break;

    }

});

/* ==========================================================
   SCROLL TO TOP BUTTON
========================================================== */

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollTopBtn.style.display = "flex";

        scrollTopBtn.style.opacity = "1";

    } else {

        scrollTopBtn.style.opacity = "0";

        setTimeout(() => {

            if (window.scrollY <= 300) {
                scrollTopBtn.style.display = "none";
            }

        }, 200);

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ==========================================================
   IMAGE ANIMATION
========================================================== */

galleryItems.forEach((item, index) => {

    item.style.animationDelay = `${index * 0.08}s`;

});


/* ==========================================================
   SEARCH ENTER KEY
========================================================== */

searchInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        e.preventDefault();

        searchInput.blur();

    }

});


/* ==========================================================
   IMAGE HOVER EFFECT
========================================================== */

galleryItems.forEach(item => {

    item.addEventListener("mouseenter", () => {

        item.style.transition = "0.35s ease";

    });

});


/* ==========================================================
   INITIALIZE GALLERY
========================================================== */

updateGallery();


/* ==========================================================
   CONSOLE MESSAGE
========================================================== */

console.clear();

console.log(
    "%cResponsive Image Gallery Pro",
    "color:#8b5cf6;font-size:20px;font-weight:bold;"
);

console.log(
    "%c✔ Gallery Loaded Successfully",
    "color:#22c55e;font-size:14px;"
);

console.log(
    "%c✔ Search Enabled",
    "color:#38bdf8;font-size:14px;"
);

console.log(
    "%c✔ Filters Enabled",
    "color:#38bdf8;font-size:14px;"
);

console.log(
    "%c✔ Lightbox Enabled",
    "color:#38bdf8;font-size:14px;"
);

console.log(
    "%c✔ Keyboard Navigation Enabled",
    "color:#38bdf8;font-size:14px;"
);

console.log(
    "%cDeveloped using HTML • CSS • JavaScript",
    "color:#f59e0b;font-size:14px;"
);


/* ==========================================================
   END OF FILE
========================================================== */