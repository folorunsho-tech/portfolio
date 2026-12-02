const projects = [
	{
		name: "Sunnyside — landing page",
		link: "https://sunyysidefr.netlify.app/",
		image: "/images/sunnyside.png",
		description:
			"A responsive agency landing page with modern design and smooth interactions.",
		tags: ["HTML", "CSS", "JavaScript"],
	},
	{
		name: "Social Media Dashboard",
		link: "https://social-card-d.netlify.app/",
		image: "/images/social-media-dashboard.png",
		description:
			"A responsive social media dashboard with modern design and smooth interactions.",
		tags: ["HTML", "CSS", "SCSS", "JavaScript"],
	},
	{
		name: "Notez — note taking app",
		link: "https://noterz.netlify.app/",
		image: "/images/notez.png",
		description:
			"A browser-based note taking app with modern design and index db for storage.",
		tags: ["HTML", "CSS", "JavaScript", "IndexedDB", "React.js"],
	},
];

const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.querySelector(".theme-label");
const savedTheme = localStorage.getItem("portfolio-theme");
const projectsContainer = document.querySelector(".projects-grid");
if (savedTheme === "dark") root.dataset.theme = "dark";
function updateThemeButton() {
	const dark = root.dataset.theme === "dark";
	themeIcon.textContent = dark ? "☀" : "☾";
	themeLabel.textContent = dark ? "Light mode" : "Dark mode";
	themeToggle.setAttribute(
		"aria-label",
		dark ? "Switch to light mode" : "Switch to dark mode",
	);
}
updateThemeButton();
themeToggle.addEventListener("click", () => {
	root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
	localStorage.setItem("portfolio-theme", root.dataset.theme);
	updateThemeButton();
});

document.getElementById("year").textContent = new Date().getFullYear();
const observer = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add("visible");
				observer.unobserve(entry.target);
			}
		});
	},
	{ threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

projects.forEach((project) => {
	// Create project card element
	const projectCard = document.createElement("article");
	projectCard.classList.add("project-card");

	// Populate project card with content
	projectCard.innerHTML = `
		<div class="project-art">
            <img src="${project.image}" alt="${project.name}" />
		</div>
		<div class="project-info">
			<div class="project-head">
				<h3>${project.name}</h3>
				<a href="${project.link}" target="_blank" rel="noreferrer">Link ↗</a>
			</div>
			<p>${project.description}</p>
			<div class="project-tags">
				${project.tags.map((tag) => `<span>${tag}</span>`).join(" ")}
			</div>
		</div>
	`;

	// Append project card to the projects container
	projectsContainer.appendChild(projectCard);
});
