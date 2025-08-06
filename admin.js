// Admin Panel Management System
class AdminSystem {
  constructor() {
    this.mediaCategories = {
      movie: [
        "Indian",
        "Hollywood",
        "Korean",
        "Japanese",
        "Chinese",
        "Thai",
        "Other",
      ],
      drama: ["Korean", "Chinese", "Thai", "Japanese", "Indian", "Other"],
      anime: [
        "Action",
        "Romance",
        "Comedy",
        "Drama",
        "Thriller",
        "Adventure",
        "Family",
        "Other",
      ],
    };

    this.initializeAdmin();
  }

  initializeAdmin() {
    // Check if user is admin
    if (!authSystem.isAdmin()) {
      alert("Access denied. Admin privileges required.");
      window.location.href = "index.html";
      return;
    }

    this.loadDashboard();
    this.bindEvents();
    this.updateCategoryOptions();
  }

  bindEvents() {
    const addMediaForm = document.getElementById("addMediaForm");
    if (addMediaForm) {
      addMediaForm.addEventListener("submit", (e) => this.handleAddMedia(e));
    }
  }

  loadDashboard() {
    // Load statistics
    const stats = this.calculateStats();
    document.getElementById("totalMovies").textContent = stats.movies;
    document.getElementById("totalDramas").textContent = stats.dramas;
    document.getElementById("totalAnimes").textContent = stats.animes;
    document.getElementById("totalUsers").textContent = stats.users;
    document.getElementById("totalReviews").textContent = stats.reviews;
  }

  calculateStats() {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const reviews = JSON.parse(localStorage.getItem("reviews")) || {};
    const customMedia = JSON.parse(localStorage.getItem("customMedia")) || {
      movies: [],
      dramas: [],
      animes: [],
    };

    // Count default media + custom media
    const movieCount =
      (searchSystem.mediaData.movies?.length || 0) + customMedia.movies.length;
    const dramaCount =
      (searchSystem.mediaData.dramas?.length || 0) + customMedia.dramas.length;
    const animeCount =
      (searchSystem.mediaData.animes?.length || 0) + customMedia.animes.length;

    const totalReviews = Object.values(reviews).reduce(
      (total, mediaReviews) => total + mediaReviews.length,
      0
    );

    return {
      movies: movieCount,
      dramas: dramaCount,
      animes: animeCount,
      users: users.length,
      reviews: totalReviews,
    };
  }

  updateCategoryOptions() {
    const mediaType = document.getElementById("mediaType")?.value;
    const categorySelect = document.getElementById("mediaCategory");

    if (!categorySelect) return;

    categorySelect.innerHTML = '<option value="">Select Category</option>';

    if (mediaType && this.mediaCategories[mediaType]) {
      this.mediaCategories[mediaType].forEach((category) => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categorySelect.appendChild(option);
      });
    }
  }

  previewImage() {
    const imageUrl = document.getElementById("mediaImage")?.value;
    const preview = document.getElementById("imagePreview");

    if (imageUrl && preview) {
      preview.src = imageUrl;
      preview.style.display = "block";
      preview.onerror = () => {
        preview.style.display = "none";
        alert("Invalid image URL. Please check the URL and try again.");
      };
    }
  }

  handleAddMedia(e) {
    e.preventDefault();

    const title = document.getElementById("mediaTitle").value.trim();
    const type = document.getElementById("mediaType").value;
    const category = document.getElementById("mediaCategory").value;
    const image = document.getElementById("mediaImage").value.trim();
    const description = document
      .getElementById("mediaDescription")
      .value.trim();
    const messageDiv = document.getElementById("addMediaMessage");

    // Validation
    if (!title || !type || !category || !image) {
      messageDiv.innerHTML =
        '<div class="message error">Please fill in all required fields.</div>';
      return;
    }

    // Check if media already exists
    if (this.mediaExists(title, type)) {
      messageDiv.innerHTML =
        '<div class="message error">Media with this title already exists in this category.</div>';
      return;
    }

    // Create new media object
    const newMedia = {
      id: "custom_" + Date.now(),
      title: title,
      image: image,
      category: category,
      type: type,
      description: description,
      addedBy: authSystem.getCurrentUser().id,
      addedAt: new Date().toISOString(),
    };

    // Save to custom media
    let customMedia = JSON.parse(localStorage.getItem("customMedia")) || {
      movies: [],
      dramas: [],
      animes: [],
    };
    const mediaType = type === "anime" ? "animes" : type + "s";
    customMedia[mediaType].push(newMedia);
    localStorage.setItem("customMedia", JSON.stringify(customMedia));

    // Add to search system data
    if (!searchSystem.mediaData[mediaType]) {
      searchSystem.mediaData[mediaType] = [];
    }
    searchSystem.mediaData[mediaType].push(newMedia);

    // Reset form and show success message
    document.getElementById("addMediaForm").reset();
    document.getElementById("imagePreview").style.display = "none";
    messageDiv.innerHTML =
      '<div class="message success">Media added successfully!</div>';

    // Update dashboard stats
    this.loadDashboard();

    // Trigger refresh of media display on all pages
    if (window.refreshMediaDisplay) {
      window.refreshMediaDisplay();
    }

    // Clear message after 3 seconds
    setTimeout(() => {
      messageDiv.innerHTML = "";
    }, 3000);
  }

  mediaExists(title, type) {
    const mediaType = type === "anime" ? "animes" : type + "s";
    const allMedia = searchSystem.mediaData[mediaType] || [];
    return allMedia.some(
      (media) => media.title.toLowerCase() === title.toLowerCase()
    );
  }

  loadUsersTable() {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const tbody = document.getElementById("usersTableBody");

    if (!tbody) return;

    tbody.innerHTML = users
      .map(
        (user) => `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td><span class="user-type ${user.type}">${
          user.type
        }</span></td>
                <td>${new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                    ${
                      user.type !== "admin"
                        ? `
                        <button class="delete-btn" onclick="adminSystem.deleteUser('${user.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    `
                        : '<span style="color: #666;">Protected</span>'
                    }
                </td>
            </tr>
        `
      )
      .join("");
  }

  deleteUser(userId) {
    if (
      confirm(
        "Are you sure you want to delete this user? This action cannot be undone."
      )
    ) {
      let users = JSON.parse(localStorage.getItem("users")) || [];
      users = users.filter((user) => user.id !== userId);
      localStorage.setItem("users", JSON.stringify(users));

      this.loadUsersTable();
      this.loadDashboard();
    }
  }

  loadMediaList() {
    const filterType = document.getElementById("filterType")?.value || "all";
    const mediaList = document.getElementById("mediaList");

    if (!mediaList) return;

    let allMedia = [];

    if (filterType === "all") {
      allMedia = [
        ...searchSystem.mediaData.movies.map((m) => ({ ...m, type: "movie" })),
        ...searchSystem.mediaData.dramas.map((d) => ({ ...d, type: "drama" })),
        ...searchSystem.mediaData.animes.map((a) => ({ ...a, type: "anime" })),
      ];
    } else {
      const mediaType = filterType === "anime" ? "animes" : filterType + "s";
      allMedia = (searchSystem.mediaData[mediaType] || []).map((m) => ({
        ...m,
        type: filterType,
      }));
    }

    mediaList.innerHTML = allMedia
      .map(
        (media) => `
            <div class="media-item">
                <img src="${media.image}" alt="${
          media.title
        }" onerror="this.src='placeholder.jpg'">
                <h4>${media.title}</h4>
                <p><strong>Type:</strong> ${
                  media.type.charAt(0).toUpperCase() + media.type.slice(1)
                }</p>
                <p><strong>Category:</strong> ${media.category}</p>
                <p><strong>Rating:</strong> ${searchSystem.getAverageRating(
                  media.title
                )} ⭐</p>
                ${
                  media.id && media.id.startsWith("custom_")
                    ? `
                    <button class="delete-btn" onclick="adminSystem.deleteMedia('${media.id}', '${media.type}')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                `
                    : '<span style="color: #666; font-size: 12px;">Default Content</span>'
                }
            </div>
        `
      )
      .join("");
  }

  deleteMedia(mediaId, mediaType) {
    if (
      confirm(
        "Are you sure you want to delete this media? This will also remove all related reviews."
      )
    ) {
      let customMedia = JSON.parse(localStorage.getItem("customMedia")) || {
        movies: [],
        dramas: [],
        animes: [],
      };
      const mediaKey = mediaType === "anime" ? "animes" : mediaType + "s";

      // Remove from custom media
      customMedia[mediaKey] = customMedia[mediaKey].filter(
        (media) => media.id !== mediaId
      );
      localStorage.setItem("customMedia", JSON.stringify(customMedia));

      // Remove from search system data
      const mediaIndex = searchSystem.mediaData[mediaKey].findIndex(
        (media) => media.id === mediaId
      );
      if (mediaIndex > -1) {
        const deletedMedia = searchSystem.mediaData[mediaKey][mediaIndex];
        searchSystem.mediaData[mediaKey].splice(mediaIndex, 1);

        // Remove related reviews
        let reviews = JSON.parse(localStorage.getItem("reviews")) || {};
        delete reviews[deletedMedia.title];
        localStorage.setItem("reviews", JSON.stringify(reviews));
      }

      this.loadMediaList();
      this.loadDashboard();
    }
  }

  loadReviewsList() {
    const reviews = JSON.parse(localStorage.getItem("reviews")) || {};
    const reviewsContainer = document.getElementById("reviewsList");

    if (!reviewsContainer) return;

    const reviewsHTML = Object.entries(reviews)
      .map(
        ([mediaTitle, mediaReviews]) => `
            <div class="review-group">
                <h3>${mediaTitle}</h3>
                <div class="reviews-container">
                    ${mediaReviews
                      .map(
                        (review, index) => `
                        <div class="review-item admin-review">
                            <div class="review-header">
                                <strong>${review.userName}</strong>
                                <span class="review-rating">${
                                  review.rating
                                } ⭐</span>
                                <button class="delete-btn" onclick="adminSystem.deleteReview('${mediaTitle}', ${index})">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                            <p class="review-text">${review.comment}</p>
                            <small class="review-date">${new Date(
                              review.date
                            ).toLocaleDateString()}</small>
                        </div>
                    `
                      )
                      .join("")}
                </div>
            </div>
        `
      )
      .join("");

    reviewsContainer.innerHTML = reviewsHTML || "<p>No reviews found.</p>";
  }

  deleteReview(mediaTitle, reviewIndex) {
    if (confirm("Are you sure you want to delete this review?")) {
      let reviews = JSON.parse(localStorage.getItem("reviews")) || {};

      if (reviews[mediaTitle] && reviews[mediaTitle][reviewIndex]) {
        reviews[mediaTitle].splice(reviewIndex, 1);

        // Remove media entry if no reviews left
        if (reviews[mediaTitle].length === 0) {
          delete reviews[mediaTitle];
        }

        localStorage.setItem("reviews", JSON.stringify(reviews));
        this.loadReviewsList();
        this.loadDashboard();
      }
    }
  }

  filterMedia() {
    this.loadMediaList();
  }
}

// Admin section switching function
function showAdminSection(sectionName) {
  // Hide all sections
  document.querySelectorAll(".admin-section").forEach((section) => {
    section.classList.remove("active");
  });

  // Remove active class from all tabs
  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.classList.remove("active");
  });

  // Show selected section
  document.getElementById(sectionName).classList.add("active");

  // Add active class to clicked tab
  event.target.classList.add("active");

  // Load content based on section
  switch (sectionName) {
    case "dashboard":
      adminSystem.loadDashboard();
      break;
    case "manageMedia":
      adminSystem.loadMediaList();
      break;
    case "users":
      adminSystem.loadUsersTable();
      break;
    case "reviews":
      adminSystem.loadReviewsList();
      break;
  }
}

// Global functions for HTML onclick events
function updateCategoryOptions() {
  adminSystem.updateCategoryOptions();
}

function previewImage() {
  adminSystem.previewImage();
}

function filterMedia() {
  adminSystem.filterMedia();
}

// Initialize admin system
const adminSystem = new AdminSystem();
