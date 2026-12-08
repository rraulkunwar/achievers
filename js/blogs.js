(function(){
  var rt = document.documentElement, nv = document.getElementById("nv");
  document.getElementById("th").onclick = function() {
    rt.dataset.theme = rt.dataset.theme === "dark" ? "light" : "dark";
  };
  document.getElementById("bg").onclick = function() {
    nv.classList.toggle("open");
  };
  nv.onclick = function() {
    nv.classList.remove("open");
  };
  document.getElementById("up").onclick = function() {
    scrollTo({top: 0, behavior: "smooth"});
  };
})();

document.addEventListener("DOMContentLoaded", function() {
  const searchInput = document.getElementById("searchInput");
  const articlesGrid = document.getElementById("articlesGrid");
  const cards = Array.from(articlesGrid.querySelectorAll(".article-card"));
  const categoryItems = document.querySelectorAll(".category-item");
  const tagBadges = document.querySelectorAll(".tag-badge");
  const activeFilterStatus = document.getElementById("activeFilterStatus");
  const filterStatusText = document.getElementById("filterStatusText");
  const clearFilterBtn = document.getElementById("clearFilterBtn");

  let currentCategory = "";
  let currentTag = "";
  let searchQuery = "";

  function filterArticles() {
    let visibleCount = 0;
    cards.forEach(card => {
      const cat = card.getAttribute("data-category") || "";
      const tags = card.getAttribute("data-tags") || "";
      const text = card.textContent.toLowerCase();

      const matchesCategory = !currentCategory || cat === currentCategory;
      const matchesTag = !currentTag || tags.includes(currentTag);
      const matchesSearch = !searchQuery || text.includes(searchQuery);

      if (matchesCategory && matchesTag && matchesSearch) {
        card.style.display = "flex";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    let noResultsEl = articlesGrid.querySelector(".no-results");
    if (visibleCount === 0) {
      if (!noResultsEl) {
        noResultsEl = document.createElement("div");
        noResultsEl.className = "no-results";
        noResultsEl.textContent = "No articles found matching your criteria.";
        articlesGrid.appendChild(noResultsEl);
      }
    } else if (noResultsEl) {
      noResultsEl.remove();
    }

    if (currentCategory || currentTag || searchQuery) {
      activeFilterStatus.classList.add("visible");
      let statusParts = [];
      if (currentCategory) statusParts.push(`Category: "${currentCategory}"`);
      if (currentTag) statusParts.push(`Tag: "${currentTag}"`);
      if (searchQuery) statusParts.push(`Search: "${searchQuery}"`);
      filterStatusText.textContent = "Filtering by: " + statusParts.join(" | ");
    } else {
      activeFilterStatus.classList.remove("visible");
    }
  }

  searchInput.addEventListener("input", function(e) {
    searchQuery = e.target.value.toLowerCase().trim();
    filterArticles();
  });

  categoryItems.forEach(item => {
    item.addEventListener("click", function() {
      const cat = this.getAttribute("data-category");
      if (currentCategory === cat) {
        currentCategory = "";
        this.classList.remove("active");
      } else {
        categoryItems.forEach(ci => ci.classList.remove("active"));
        currentCategory = cat;
        this.classList.add("active");
      }
      filterArticles();
    });
  });

  tagBadges.forEach(badge => {
    badge.addEventListener("click", function() {
      const tag = this.getAttribute("data-tag");
      if (currentTag === tag) {
        currentTag = "";
        this.classList.remove("active");
      } else {
        tagBadges.forEach(tb => tb.classList.remove("active"));
        currentTag = tag;
        this.classList.add("active");
      }
      filterArticles();
    });
  });

  clearFilterBtn.addEventListener("click", function() {
    currentCategory = "";
    currentTag = "";
    searchQuery = "";
    searchInput.value = "";
    categoryItems.forEach(ci => ci.classList.remove("active"));
    tagBadges.forEach(tb => tb.classList.remove("active"));
    filterArticles();
  });
});
