const slidesContainer = document.querySelector(".slides");
const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const indicatorsContainer = document.querySelector(".indicators");

// Choose transition mode: "slide" or "fade"
const transitionMode = "fade";

let currentIndex = 0;
let autoPlayTimer = null;

// Create indicators dynamically
slides.forEach((_, i) => {
    const btn = document.createElement("button");
    btn.setAttribute("aria-label", `Go to slide ${i + 1}`);
    if (i === 0) btn.classList.add("active");
    btn.addEventListener("click", () => {
        showSlide(i);
        resetAutoPlay();
    });
    indicatorsContainer.appendChild(btn);
});

const indicators = indicatorsContainer.querySelectorAll("button");

function showSlide(i) {
    if (i < 0) currentIndex = slides.length - 1;
    else if (i >= slides.length) currentIndex = 0;
    else currentIndex = i;

    if (transitionMode === "slide") {
        slidesContainer.style.transition = "transform 0.6s ease-in-out";
        slidesContainer.style.transform = `translateX(${-currentIndex * 100}%)`;
    } else if (transitionMode === "fade") {
        slides.forEach((slide, idx) => {
            slide.style.opacity = idx === currentIndex ? "1" : "0";
            slide.style.zIndex = idx === currentIndex ? "1" : "0";
        });
    }

    updateIndicators();
}

function updateIndicators() {
    indicators.forEach((btn, i) => {
        btn.classList.toggle("active", i === currentIndex);
        btn.setAttribute("aria-current", i === currentIndex ? "true" : "false");
    });
}

function startAutoPlay() {
    if (autoPlayTimer) return;
    autoPlayTimer = setInterval(() => {
        showSlide(currentIndex + 1);
    }, 5000);
}

function stopAutoPlay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = null;
}

function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
}

prevBtn.addEventListener("click", () => {
    showSlide(currentIndex - 1);
    resetAutoPlay();
});

nextBtn.addEventListener("click", () => {
    showSlide(currentIndex + 1);
    resetAutoPlay();
});

// Swipe support (only for slide mode)
let startX = 0;
let isSwiping = false;

if (transitionMode === "slide") {
    slidesContainer.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
        isSwiping = true;
        stopAutoPlay();
    });

    slidesContainer.addEventListener("touchmove", (e) => {
        if (!isSwiping) return;
        const diffX = e.touches[0].clientX - startX;

        slidesContainer.style.transition = "none";
        slidesContainer.style.transform =
            `translateX(${-currentIndex * 100 + (diffX / slidesContainer.clientWidth) * 100}%)`;
    });

    slidesContainer.addEventListener("touchend", (e) => {
        if (!isSwiping) return;
        isSwiping = false;

        const diffX = e.changedTouches[0].clientX - startX;
        slidesContainer.style.transition = "transform 0.6s ease-in-out";

        if (diffX > 50) {
            showSlide(currentIndex - 1);
        } else if (diffX < -50) {
            showSlide(currentIndex + 1);
        } else {
            showSlide(currentIndex);
        }

        resetAutoPlay();
    });
}

// Keyboard support
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
        showSlide(currentIndex - 1);
        resetAutoPlay();
    } else if (e.key === "ArrowRight") {
        showSlide(currentIndex + 1);
        resetAutoPlay();
    }
});

// Init setup
if (transitionMode === "fade") {
    slidesContainer.style.display = "grid";
    slidesContainer.style.position = "relative";
    slides.forEach((slide, idx) => {
        slide.style.position = "absolute";
        slide.style.top = "0";
        slide.style.left = "0";
        slide.style.width = "100%";
        slide.style.height = "100%";
        slide.style.transition = "opacity 0.6s ease-in-out";
        slide.style.opacity = idx === 0 ? "1" : "0";
        slide.style.zIndex = idx === 0 ? "1" : "0";
    });
}

startAutoPlay();
