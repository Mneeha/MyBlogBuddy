const blogPosts = [
  {id:1,title: "AI in 2025", category: "tech", date: "2025-01-10", description: "Exploring the future of Artificial Intelligence."},
  {id:2,title: "Backpacking in Europe", category: "travel", date: "2025-02-12", description: "A guide to budget travel across Europe." },
  {id:3,title: "Healthy Eating Tips", category: "food", date: "2025-03-01", description: "How to maintain a balanced diet every day."},
  {id:4,title: "Web Development Trends", category: "tech", date: "2025-03-15", description: "Top trends to watch in modern web dev." },
  {id:5,title: "Hiking the Himalayas", category: "travel", date: "2025-04-01", description: "An adventure through the Himalayan trails." },
  {id:6,title: "Vegan Recipes", category: "food", date: "2025-04-05", description: "Easy and delicious vegan meals." },
  {id:7,title: "Cloud Computing Basics", category: "tech", date: "2025-04-12", description: "Getting started with cloud services."},
  {id:8,title: "Exploring Pakistan", category: "travel", date: "2025-04-20", description: "Hidden gems and cultural heritage of Pakistan."},
  {id:9,title: "Street Food Around the World", category: "food", date: "2025-04-25", description: "Best street food experiences globally."}
];

let currentCategory = "all";
let searchQuery = "";
let currentPage = 1;
const pageSize = 6;
const postsGrid = document.getElementById("postsGrid");
const filterButtons = document.querySelectorAll(".filters button");
const searchInput = document.getElementById("searchInput");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

// color function (category-based)
function getColor(category) {
  switch(category) {
    case "tech": return "#4e73df";   // blue
    case "travel": return "#1cc88a"; // green
    case "food": return "#f6c23e";   // yellow
    default: return "#858796";       // gray
  }
}

function renderPosts() {
  let filtered = blogPosts.filter(post => {
    const matchesCategory = currentCategory === "all" || post.category === currentCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filtered.length / pageSize);
  if (currentPage > totalPages) currentPage = totalPages || 1;

  const start = (currentPage - 1) * pageSize;
  const visiblePosts = filtered.slice(start, start + pageSize);

  postsGrid.innerHTML = "";
  if (visiblePosts.length === 0) {
    postsGrid.innerHTML = "<p>No posts found.</p>";
  } else {
    visiblePosts.forEach(post => {
      postsGrid.innerHTML += `
        <div class="card">
          <div class="card-color" style="background:${getColor(post.category)};"></div>
          <div class="card-content">
            <h3>${post.title}</h3>
            <p>${post.description}</p>
            <p class="date">${new Date(post.date).toDateString()}</p>
          </div>
        </div>
      `;
    });
  }
  pageInfo.textContent = `Page ${currentPage} of ${totalPages || 1}`;
  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages || totalPages === 0;
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.getAttribute("data-category");
    currentPage = 1;
    renderPosts();
  });
});

searchInput.addEventListener("input", e => {
  searchQuery = e.target.value;
  currentPage = 1;
  renderPosts();
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderPosts();
  }
});

nextBtn.addEventListener("click", () => {
  currentPage++;
  renderPosts();
});

renderPosts();
