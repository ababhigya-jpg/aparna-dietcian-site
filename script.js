
const menuButton = document.querySelector("#menu-button");
const navLinks = document.querySelector("#nav-links");


menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});


const testimonials = [
    {
        name: "Neena, Lucknow",
        text: "After consulting Dietician Aparna Srivastava and following the structured diet plan she put together for me, managing my blood sugar became much more consistent. Her guidance was practical and easy to stick to, helping me bring my diabetes under better control."
    },
    {
        name: "Sunita, Lucknow",
        text: "Following Dietician Aparna Srivastava's plan made a real difference in both my weight loss and my diabetes management. She listens carefully, tailors guidance to everyday routines, and is someone you can genuinely trust when she is guiding your care."
    },
    {
        name: "Priya, Lucknow",
        text: "Dietician Aparna Srivastava's personalized approach to nutrition helped me understand my body's needs better. Her support and expertise have been invaluable in my journey towards a healthier lifestyle."
    },
    {
        name: "Rita, Lucknow",
        text: "Working with Dietician Aparna Srivastava has been a game-changer for my health. Her evidence-based approach and personalized meal plans have helped me achieve my weight loss goals while managing my diabetes effectively."
    }
];

let currentIndex = 0;

const testimonialText = document.querySelector("#testimonial-text");
const testimonialName = document.querySelector("#testimonial-name");
const nextButton = document.querySelector("#next-testimonial");


function showTestimonial() {
    testimonialText.textContent = testimonials[currentIndex].text;
    testimonialName.textContent = testimonials[currentIndex].name;
}


function nextTestimonial() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial();
}


if (testimonialText !== null) {
    nextButton.addEventListener("click", nextTestimonial);
    setInterval(nextTestimonial, 6000);
}