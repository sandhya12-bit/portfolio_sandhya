// =========================
// CONTACT FORM VALIDATION
// =========================
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let errors = "";

    if (name === "") errors += "• Name is required.\n";
    if (email === "" || !email.includes("@")) errors += "• Valid email is required.\n";
    if (message === "") errors += "• Message cannot be empty.\n";

    if (errors) {
        alert(errors);
    } else {
        alert("Thank you! Your message has been received.");
    }
});


// =========================
// SKILL BAR ANIMATION
// =========================

let animated = false;

function animateSkills() {
    const skillBars = document.querySelectorAll(".skill-bar span");

    let skillSection = document.querySelector(".skills");
    if (!skillSection) return;

    let position = skillSection.getBoundingClientRect().top;

    if (position < window.innerHeight && !animated) {
        skillBars.forEach(bar => {
            bar.style.width = bar.dataset.progress + "%";
        });
        animated = true;
    }
}

window.addEventListener("scroll", animateSkills);

// IMAGE SLIDER

let index = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove("active"));
    index = (n + slides.length) % slides.length;
    slides[index].classList.add("active");
}

document.getElementById("next").addEventListener("click", () => showSlide(index + 1));
document.getElementById("prev").addEventListener("click", () => showSlide(index - 1));

// Show first image initially
showSlide(index);


function toggleTheme() {
    document.body.classList.toggle("dark");
}




// SECTION SWITCHING

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");

// Hide all except home
sections.forEach(sec => sec.style.display = "none");
document.querySelector(".home").style.display = "block";

navLinks.forEach(link => {
    link.addEventListener("click", () => {

        // Remove active
        navLinks.forEach(a => a.classList.remove("active"));
        link.classList.add("active");

        // Hide all sections
        sections.forEach(sec => sec.style.display = "none");

        // Show selected section
        let target = link.dataset.section;
        document.querySelector("." + target).style.display = "block";
    });
});
