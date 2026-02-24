const data = [
  { title: "Intro to Baking", level: "Beginner", category: "Baking", duration: "2h" },
  { title: "Cake Basics", level: "Beginner", category: "Baking", duration: "1.5h" },
  { title: "Advanced Pastry", level: "Intermediate", category: "Baking", duration: "3h" },
  { title: "Healthy Home Cooking", level: "Beginner", category: "Cooking", duration: "2.5h" },
  { title: "Quick Indian Cooking", level: "Intermediate", category: "Cooking", duration: "2h" },
  { title: "UI Basics for Creators", level: "Beginner", category: "Design", duration: "2h" },
  { title: "Design Systems Starter", level: "Intermediate", category: "Design", duration: "2.5h" },
  { title: "Product UI Polish", level: "Advanced", category: "Design", duration: "3h" },
];

const searchInput = document.getElementById("search");
const levelFilter = document.getElementById("levelFilter");
const categoryFilter = document.getElementById("categoryFilter");
const clearBtn = document.getElementById("clearBtn");

const container = document.getElementById("courses");
const count = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

function createCard(course) {
  const div = document.createElement("div");
  div.className = "card";

  div.innerHTML = `
    <h3>${course.title}</h3>
    <p class="subtext">${course.duration} • ${course.level}</p>
    <span class="tag">${course.category}</span>
  `;
  return div;
}

function render() {
  const term = searchInput.value.toLowerCase().trim();
  const level = levelFilter.value;
  const category = categoryFilter.value;

  const filtered = data.filter(course => {
    const matchSearch = course.title.toLowerCase().includes(term);
    const matchLevel = level === "all" || course.level === level;
    const matchCategory = category === "all" || course.category === category;
    return matchSearch && matchLevel && matchCategory;
  });

  container.innerHTML = "";
  count.textContent = `${filtered.length} course${filtered.length === 1 ? "" : "s"} found`;

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
    filtered.forEach(course => container.appendChild(createCard(course)));
  }
}

searchInput.addEventListener("input", render);
levelFilter.addEventListener("change", render);
categoryFilter.addEventListener("change", render);

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  levelFilter.value = "all";
  categoryFilter.value = "all";
  render();
});

render();