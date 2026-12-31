const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

// Add your public profile URLs here after confirming your usernames.
const profiles = {
  github: "",   // Example: https://github.com/your-username
  linkedin: ""  // Example: https://www.linkedin.com/in/your-profile/
};
document.querySelectorAll(".profile-link").forEach(link => {
  const url = profiles[link.dataset.profile];
  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.querySelector("b").textContent = link.dataset.profile.toUpperCase() + " PROFILE ↗";
  } else {
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
    link.querySelector("b").textContent = link.dataset.profile.toUpperCase() + " LINK TO BE ADDED";
  }
});
