// Main Application Script
document.addEventListener("DOMContentLoaded", function () {
  // Initialize all systems
  initializeApp();
});

function initializeApp() {
  // Check authentication status
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // Update UI based on authentication status
  updateHeaderUI(currentUser);

  // Initialize search functionality on all pages
  if (typeof SearchSystem !== "undefined") {
    window.searchSystem = new SearchSystem();
    // Load custom media immediately after search system initialization
    loadCustomMedia();
  }

  // Initialize auth system if on auth page
  if (
    typeof AuthSystem !== "undefined" &&
    document.getElementById("signinForm")
  ) {
    window.authSystem = new AuthSystem();
  }

  // Add click handlers to movie/drama/anime cards
  addCardClickHandlers();

  // Set up search bar functionality
  setupSearchBars();

  // Load and display custom media based on current page
  const pathname = window.location.pathname.toLowerCase();
  if (
    pathname.endsWith("index.html") ||
    pathname === "/" ||
    pathname.endsWith("/")
  ) {
    displayLatestAdditions();
    displayCustomMediaOnHomepage();
  } else if (
    pathname.includes("movie") ||
    pathname.includes("drama") ||
    pathname.includes("anime")
  ) {
    loadCustomMediaIntoPages();
  }
}

function updateHeaderUI(currentUser) {
  const authLink = document.querySelector('a[href*="auth"], a[href*="log"]');
  const userMenu = document.getElementById("userMenu");
  const welcomeUser = document.getElementById("welcomeUser");

  if (currentUser && userMenu && authLink) {
    authLink.style.display = "none";
    userMenu.style.display = "flex";

    if (welcomeUser) {
      welcomeUser.textContent = `Hello, ${currentUser.name}`;
    }

    // Add admin panel link if user is admin
    if (
      currentUser.type === "admin" &&
      !document.querySelector('a[href="admin.html"]')
    ) {
      const adminLink = document.createElement("a");
      adminLink.href = "admin.html";
      adminLink.textContent = "Admin Panel";
      adminLink.style.marginRight = "10px";
      userMenu.insertBefore(
        adminLink,
        userMenu.querySelector("#logoutBtn") || userMenu.firstChild
      );
    }

    // Add logout functionality
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", function (e) {
        e.preventDefault();
        localStorage.removeItem("currentUser");
        window.location.href = "index.html";
      });
    }
  } else if (authLink) {
    authLink.style.display = "inline-block";
    if (userMenu) userMenu.style.display = "none";
  }
}

function addCardClickHandlers() {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    // Add watchlist toggle button to each card
    addWatchlistToggle(card);

    // Make cards clickable to show details
    card.style.cursor = "pointer";

    // Add click handler for the card (not the watchlist button)
    const cardClickHandler = function (e) {
      // Don't trigger if clicking on watchlist button
      if (
        e.target.classList.contains("watchlist-toggle") ||
        e.target.closest(".watchlist-toggle")
      ) {
        return;
      }

      const titleElement = card.querySelector("h5 b");
      if (titleElement && window.searchSystem) {
        const title = titleElement.textContent.trim();
        const mediaType = getMediaTypeFromPage();
        window.searchSystem.showMediaDetails(title, mediaType);
      }
    };

    // Remove existing click handlers to avoid duplicates
    card.removeEventListener("click", cardClickHandler);
    card.addEventListener("click", cardClickHandler);

    // Add hover effects
    card.addEventListener("mouseenter", function () {
      if (!this.querySelector(".watchlist-toggle:hover")) {
        this.style.transform = "translateY(-5px)";
      }
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });
}

// Load custom media into category pages
function loadCustomMediaIntoPages() {
  const customMedia = JSON.parse(localStorage.getItem("customMedia")) || {
    movies: [],
    dramas: [],
    animes: [],
  };
  const pathname = window.location.pathname.toLowerCase();

  if (pathname.includes("movie") && customMedia.movies.length > 0) {
    const movieSections = document.querySelectorAll(".section");
    // Add to the last movies section
    const lastMovieSection = movieSections[movieSections.length - 1];
    if (lastMovieSection) {
      customMedia.movies.forEach((movie) => {
        const movieCard = createMediaCard(movie);
        movieCard.setAttribute("data-custom", "true");
        lastMovieSection.appendChild(movieCard);
      });
    }
  }

  if (pathname.includes("drama") && customMedia.dramas.length > 0) {
    const dramaSection = document.querySelector(".section");
    if (dramaSection) {
      customMedia.dramas.forEach((drama) => {
        const dramaCard = createMediaCard(drama);
        dramaCard.setAttribute("data-custom", "true");
        dramaSection.appendChild(dramaCard);
      });
    }
  }

  if (pathname.includes("anime") && customMedia.animes.length > 0) {
    const animeSection = document.querySelector(".section");
    if (animeSection) {
      customMedia.animes.forEach((anime) => {
        const animeCard = createMediaCard(anime);
        animeCard.setAttribute("data-custom", "true");
        animeSection.appendChild(animeCard);
      });
    }
  }

  // Re-add click handlers for new cards
  setTimeout(() => {
    addCardClickHandlers();
  }, 100);
}

function getMediaTypeFromPage() {
  const pathname = window.location.pathname.toLowerCase();
  if (pathname.includes("movie")) return "movie";
  if (pathname.includes("drama")) return "drama";
  if (pathname.includes("anime")) return "anime";
  return "movie"; // default
}

function setupSearchBars() {
  const searchBars = document.querySelectorAll(".search-bar, #globalSearch");

  searchBars.forEach((searchBar) => {
    // Make search bar position relative for suggestions
    searchBar.style.position = "relative";

    // Add search icon click handler
    searchBar.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        const query = this.value.trim();
        if (query && window.searchSystem) {
          window.searchSystem.performSearch(query);
        }
      }
    });
  });
}

// Utility functions
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.className = `notification ${type}`;
  notification.textContent = message;
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-family: cursive;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;

  // Set background color based on type
  switch (type) {
    case "success":
      notification.style.background = "#27ae60";
      break;
    case "error":
      notification.style.background = "#e74c3c";
      break;
    case "warning":
      notification.style.background = "#f39c12";
      break;
    default:
      notification.style.background = "#3498db";
  }

  document.body.appendChild(notification);

  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .card {
        transition: transform 0.3s ease;
    }
`;
document.head.appendChild(style);

// Load custom media from localStorage and merge with default data
function loadCustomMedia() {
  const customMedia = JSON.parse(localStorage.getItem("customMedia")) || {
    movies: [],
    dramas: [],
    animes: [],
  };

  if (window.searchSystem && window.searchSystem.mediaData) {
    // Merge custom media with default media
    window.searchSystem.mediaData.movies = [
      ...(window.searchSystem.mediaData.movies || []),
      ...customMedia.movies,
    ];
    window.searchSystem.mediaData.dramas = [
      ...(window.searchSystem.mediaData.dramas || []),
      ...customMedia.dramas,
    ];
    window.searchSystem.mediaData.animes = [
      ...(window.searchSystem.mediaData.animes || []),
      ...customMedia.animes,
    ];
  }
}

// Display latest additions section
function displayLatestAdditions() {
  const customMedia = JSON.parse(localStorage.getItem("customMedia")) || {
    movies: [],
    dramas: [],
    animes: [],
  };
  const allCustomMedia = [
    ...customMedia.movies.map((m) => ({ ...m, type: "movie" })),
    ...customMedia.dramas.map((d) => ({ ...d, type: "drama" })),
    ...customMedia.animes.map((a) => ({ ...a, type: "anime" })),
  ];

  if (allCustomMedia.length === 0) return;

  // Sort by date and get latest 6 items
  const latestItems = allCustomMedia
    .sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt))
    .slice(0, 6);

  const latestSection = document.getElementById("latestAdditions");
  const latestWrapper = document.getElementById("latestWrapper");

  if (latestSection && latestWrapper) {
    latestWrapper.innerHTML = "";

    latestItems.forEach((item) => {
      const card = createMediaCard(item, true);
      latestWrapper.appendChild(card);
    });

    latestSection.style.display = "block";

    // Re-add click handlers
    setTimeout(() => {
      addCardClickHandlers();
    }, 100);
  }
}

// Display custom media on homepage
function displayCustomMediaOnHomepage() {
  const customMedia = JSON.parse(localStorage.getItem("customMedia")) || {
    movies: [],
    dramas: [],
    animes: [],
  };

  // Add custom movies to the movies section (latest first)
  if (customMedia.movies.length > 0) {
    const moviesWrapper = document.getElementById("moviesWrapper");
    // Sort by addedAt date (latest first) and take first 3
    const latestMovies = customMedia.movies
      .sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt))
      .slice(0, 3);

    latestMovies.forEach((movie) => {
      const movieCard = createMediaCard(movie, true);
      moviesWrapper.insertBefore(movieCard, moviesWrapper.firstChild);
    });
  }

  // Add custom dramas to the dramas section (latest first)
  if (customMedia.dramas.length > 0) {
    const dramasWrapper = document.getElementById("dramasWrapper");
    const latestDramas = customMedia.dramas
      .sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt))
      .slice(0, 3);

    latestDramas.forEach((drama) => {
      const dramaCard = createMediaCard(drama, true);
      dramasWrapper.insertBefore(dramaCard, dramasWrapper.firstChild);
    });
  }

  // Add custom animes to the anime section (latest first)
  if (customMedia.animes.length > 0) {
    const animesWrapper = document.getElementById("animesWrapper");
    const latestAnimes = customMedia.animes
      .sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt))
      .slice(0, 3);

    latestAnimes.forEach((anime) => {
      const animeCard = createMediaCard(anime, true);
      animesWrapper.insertBefore(animeCard, animesWrapper.firstChild);
    });
  }

  // Re-add click handlers for new cards
  setTimeout(() => {
    addCardClickHandlers();
  }, 100);
}

// Create a media card element
function createMediaCard(media, isLatest = false) {
  const card = document.createElement("div");
  card.className = "card";
  card.setAttribute("data-custom", "true");

  // Check if media was added in the last 7 days
  const isNew =
    media.addedAt &&
    new Date() - new Date(media.addedAt) < 7 * 24 * 60 * 60 * 1000;

  card.innerHTML = `
        <img src="${media.image}" alt="${
    media.title
  }" onerror="this.src='https://via.placeholder.com/200x300/430451/ffffff?text=No+Image'">
        <div class="container">
            <h5><b>${media.title}</b></h5>
        </div>
        ${isLatest || isNew ? '<div class="latest-badge">NEW</div>' : ""}
    `;
  return card;
}

// Enhanced function to refresh media display
function refreshMediaDisplay() {
  // Remove existing custom media cards first
  document
    .querySelectorAll('.card[data-custom="true"]')
    .forEach((card) => card.remove());

  const pathname = window.location.pathname.toLowerCase();
  if (
    pathname.endsWith("index.html") ||
    pathname === "/" ||
    pathname.endsWith("/")
  ) {
    displayLatestAdditions();
    displayCustomMediaOnHomepage();
  } else if (
    pathname.includes("movie") ||
    pathname.includes("drama") ||
    pathname.includes("anime")
  ) {
    loadCustomMediaIntoPages();
  }
}

// Call this when media is added through admin panel
window.refreshMediaDisplay = refreshMediaDisplay;

// Scrolling functionality for homepage sections
function scrollSection(sectionType, direction) {
  const wrapper = document.getElementById(sectionType + "Wrapper");
  if (!wrapper) return;

  const scrollAmount = 220; // Width of card + gap
  const currentScroll = wrapper.scrollLeft;

  if (direction === "left") {
    wrapper.scrollTo({
      left: currentScroll - scrollAmount,
      behavior: "smooth",
    });
  } else {
    wrapper.scrollTo({
      left: currentScroll + scrollAmount,
      behavior: "smooth",
    });
  }
}

// Add touch/swipe support for mobile
function addTouchSupport() {
  const wrappers = document.querySelectorAll(".cards-wrapper");

  wrappers.forEach((wrapper) => {
    let isDown = false;
    let startX;
    let scrollLeft;

    wrapper.addEventListener("mousedown", (e) => {
      isDown = true;
      wrapper.classList.add("active");
      startX = e.pageX - wrapper.offsetLeft;
      scrollLeft = wrapper.scrollLeft;
    });

    wrapper.addEventListener("mouseleave", () => {
      isDown = false;
      wrapper.classList.remove("active");
    });

    wrapper.addEventListener("mouseup", () => {
      isDown = false;
      wrapper.classList.remove("active");
    });

    wrapper.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - wrapper.offsetLeft;
      const walk = (x - startX) * 2;
      wrapper.scrollLeft = scrollLeft - walk;
    });

    // Touch events for mobile
    wrapper.addEventListener("touchstart", (e) => {
      startX = e.touches[0].pageX - wrapper.offsetLeft;
      scrollLeft = wrapper.scrollLeft;
    });

    wrapper.addEventListener("touchmove", (e) => {
      const x = e.touches[0].pageX - wrapper.offsetLeft;
      const walk = (x - startX) * 2;
      wrapper.scrollLeft = scrollLeft - walk;
    });
  });
}

// Initialize touch support when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  setTimeout(addTouchSupport, 500);
});

// Make scrollSection function globally available
window.scrollSection = scrollSection;

// Watchlist Functionality
function addWatchlistToggle(card) {
  // Check if button already exists
  if (card.querySelector(".watchlist-toggle")) {
    return;
  }

  const titleElement = card.querySelector("h5 b");
  if (!titleElement) return;

  const title = titleElement.textContent.trim();
  const imgElement = card.querySelector("img");
  const imgSrc = imgElement ? imgElement.src : "";

  // Create watchlist toggle button
  const watchlistBtn = document.createElement("button");
  watchlistBtn.className = "watchlist-toggle";
  watchlistBtn.innerHTML = '<i class="fas fa-bookmark"></i>';
  watchlistBtn.title = "Add to Watchlist";

  // Check if item is already in watchlist
  const watchlist = getWatchlist();
  const isInWatchlist = watchlist.some((item) => item.title === title);

  if (isInWatchlist) {
    watchlistBtn.classList.add("added");
    watchlistBtn.innerHTML = '<i class="fas fa-bookmark"></i>';
    watchlistBtn.title = "Remove from Watchlist";
  }

  // Add click handler
  watchlistBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    e.preventDefault();

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      showWatchlistNotification(
        "Please sign in to add items to your watchlist",
        "error"
      );
      return;
    }

    toggleWatchlistItem(
      {
        title: title,
        image: imgSrc,
        type: getMediaTypeFromPage(),
        dateAdded: new Date().toISOString(),
      },
      watchlistBtn
    );
  });

  // Add button to card
  card.appendChild(watchlistBtn);
}

function getWatchlist() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) return [];

  const watchlists = JSON.parse(localStorage.getItem("watchlists")) || {};
  return watchlists[currentUser.email] || [];
}

function saveWatchlist(watchlist) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) return;

  const watchlists = JSON.parse(localStorage.getItem("watchlists")) || {};
  watchlists[currentUser.email] = watchlist;
  localStorage.setItem("watchlists", JSON.stringify(watchlists));
}

function toggleWatchlistItem(item, button) {
  const watchlist = getWatchlist();
  const existingIndex = watchlist.findIndex((w) => w.title === item.title);

  if (existingIndex > -1) {
    // Remove from watchlist
    watchlist.splice(existingIndex, 1);
    button.classList.remove("added");
    button.innerHTML = '<i class="fas fa-bookmark"></i>';
    button.title = "Add to Watchlist";
    showWatchlistNotification(`"${item.title}" removed from watchlist`, "info");
  } else {
    // Add to watchlist
    watchlist.push(item);
    button.classList.add("added");
    button.innerHTML = '<i class="fas fa-bookmark"></i>';
    button.title = "Remove from Watchlist";
    showWatchlistNotification(`"${item.title}" added to watchlist`, "success");
  }

  saveWatchlist(watchlist);

  // Update watchlist page if it exists
  if (typeof updateWatchlistDisplay === "function") {
    updateWatchlistDisplay();
  }
}

function showWatchlistNotification(message, type = "info") {
  // Remove existing notifications
  const existing = document.querySelector(".watchlist-notification");
  if (existing) {
    existing.remove();
  }

  const notification = document.createElement("div");
  notification.className = "watchlist-notification";
  notification.textContent = message;

  // Set background color based on type
  if (type === "error") {
    notification.style.background = "linear-gradient(135deg, #e74c3c, #c0392b)";
  } else if (type === "info") {
    notification.style.background = "linear-gradient(135deg, #3498db, #2980b9)";
  }

  document.body.appendChild(notification);

  // Auto remove after 3 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, 3000);
}
