// =========================
// ENABLE JAVASCRIPT
// =========================

document.documentElement.classList.add("js-enabled");


// =========================
// NAVBAR SCROLL EFFECT
// =========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


// =========================
// TYPING EFFECT
// =========================

const typingText = document.getElementById("typing");

const words = [
    "Poet",
    "Freedom Fighter",
    "Political Leader",
    "The Nightingale of India"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();


// =========================
// SCROLL REVEAL
// =========================

const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
);

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(function (element) {

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// =========================
// COUNTER ANIMATION
// =========================

const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function startCounters() {

    const counterSection =
        document.querySelector(".counter-section");

    if (!counterSection || counterStarted) return;

    const sectionTop =
        counterSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight) {

        counterStarted = true;

        counters.forEach(function (counter) {

            const target =
                Number(counter.getAttribute("data-target"));

            let current = 0;

            const increment = target / 80;

            function updateCounter() {

                current += increment;

                if (current < target) {

                    counter.textContent =
                        Math.floor(current);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.textContent = target;

                }

            }

            updateCounter();

        });

    }

}

window.addEventListener("scroll", startCounters);

startCounters();


// =========================
// QUOTES
// =========================

const quotes = [

    "We want deeper sincerity of motive, a greater courage in speech and earnestness in action.",

    "A country's greatness lies in its undying ideals of love and sacrifice.",

    "It is the unity of purpose and effort which makes a nation strong.",

    "Her life continues to inspire people to work for freedom and equality."

];

let quoteIndex = 0;

const quoteText =
    document.getElementById("quoteText");

const nextQuote =
    document.getElementById("nextQuote");

const prevQuote =
    document.getElementById("prevQuote");


function showQuote() {

    if (!quoteText) return;

    quoteText.style.opacity = "0";

    setTimeout(function () {

        quoteText.textContent =
            quotes[quoteIndex];

        quoteText.style.opacity = "1";

    }, 250);

}


if (nextQuote) {

    nextQuote.addEventListener("click", function () {

        quoteIndex++;

        if (quoteIndex >= quotes.length) {
            quoteIndex = 0;
        }

        showQuote();

    });

}


if (prevQuote) {

    prevQuote.addEventListener("click", function () {

        quoteIndex--;

        if (quoteIndex < 0) {
            quoteIndex = quotes.length - 1;
        }

        showQuote();

    });

}


// =========================
// BACK TO TOP
// =========================

const backTop =
    document.getElementById("backTop");

if (backTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 500) {
            backTop.style.display = "block";
        } else {
            backTop.style.display = "none";
        }

    });

    backTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =========================
// NAVBAR MOBILE CLOSE
// =========================

const navLinks =
    document.querySelectorAll(".navbar-nav .nav-link");

const navbarCollapse =
    document.querySelector(".navbar-collapse");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (
            navbarCollapse &&
            navbarCollapse.classList.contains("show")
        ) {

            const bsCollapse =
                bootstrap.Collapse.getInstance(
                    navbarCollapse
                );

            if (bsCollapse) {
                bsCollapse.hide();
            }

        }

    });

});


// =========================
// CONSOLE MESSAGE
// =========================

console.log(
    "Sarojini Naidu Website Loaded Successfully!"
);