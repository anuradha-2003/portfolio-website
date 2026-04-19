// Text Animation (Fade + Slide)
const words = ["Anuradha", "Web Developer", "Programmer"];
let index = 0;

function changeText() {
    const text = document.getElementById("changingText");

    text.classList.add("fade-out");

    setTimeout(() => {
        index = (index + 1) % words.length;
        text.textContent = words[index];

        text.classList.remove("fade-out");
        text.classList.add("fade-in");
    }, 500);
}

setInterval(changeText, 2000);

// Dark Mode Toggle
document.getElementById("modeToggle").onclick = () => {
    document.body.classList.toggle("dark");
};

// Smooth Scroll
function scrollToProjects() {
    document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
}

// Contact Button
function showMessage() {
    alert("Thank you! I will contact you soon 😊");
}