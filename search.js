// Search functionality
class SearchSystem {
  constructor() {
    this.mediaData = {
      movies: [
        {
          title: "Saripodhaa Sanivaaram",
          image: "movies/Saripodhaa_Sanivaaram.jpg",
          category: "Indian",
          type: "movie",
        },
        {
          title: "Double iSmart",
          image: "movies/Double_iSmart.jpg",
          category: "Indian",
          type: "movie",
        },
        {
          title: "Jailer",
          image: "movies/Jailer_2023_Tamil_film_poster.jpg",
          category: "Indian",
          type: "movie",
        },
        {
          title: "Premalu",
          image: "movies/Premalu_film_poster.jpg",
          category: "Indian",
          type: "movie",
        },
        {
          title: "Rocky Aur Rani Ki Prem Kahani",
          image: "movies/Rocky_Aur_Rani_Ki_Prem_Kahani.jpg",
          category: "Indian",
          type: "movie",
        },
        {
          title: "Manjummel Boys",
          image: "movies/Manjummel_Boys_poster.jpg",
          category: "Indian",
          type: "movie",
        },
        {
          title: "Hanu Man",
          image: "movies/Hanu_Man_film_Release_poster.jpeg",
          category: "Indian",
          type: "movie",
        },
        {
          title: "Leo",
          image: "movies/Leo_(2023_Indian_film).jpg",
          category: "Indian",
          type: "movie",
        },
        {
          title: "RRR",
          image: "movies/RRR_Poster.jpg",
          category: "Indian",
          type: "movie",
        },
        {
          title: "Dangal",
          image: "movies/Dangal_Poster.jpg",
          category: "Indian",
          type: "movie",
        },
        {
          title: "Srikanth",
          image: "movies/Srikanth_film_poster.jpg",
          category: "Indian",
          type: "movie",
        },
        {
          title: "Stree 2",
          image: "movies/Stree_2.jpg",
          category: "Indian",
          type: "movie",
        },
        {
          title: "The Avengers",
          image: "movies/The_Avengers_(2012_film)_poster.jpg",
          category: "Hollywood",
          type: "movie",
        },
        {
          title: "Kingdom of the Planet of the Apes",
          image: "movies/Kingdom_of_the_Planet_of_the_Apes_poster.jpg",
          category: "Hollywood",
          type: "movie",
        },
        {
          title: "Train to Busan",
          image: "movies/Train_to_Busan.jpg",
          category: "Korean",
          type: "movie",
        },
        {
          title: "Our Little Sister",
          image: "movies/Our_Little_Sister_poster.jpeg",
          category: "Japanese",
          type: "movie",
        },
        {
          title: "Purple Hearts",
          image: "movies/PurpleHeartsNetflix_cover.png",
          category: "Hollywood",
          type: "movie",
        },
        {
          title: "It Ends with Us",
          image: "movies/It_Ends_with_Us_2024_film_poster.jpg",
          category: "Hollywood",
          type: "movie",
        },
        {
          title: "The Fabulous Four",
          image: "movies/The_Fabulous_Four.jpg",
          category: "Hollywood",
          type: "movie",
        },
        {
          title: "Hi, Mom",
          image: "movies/Hi,_Mom_(film_poster).jpg",
          category: "Chinese",
          type: "movie",
        },
        {
          title: "Similar",
          image: "movies/Similar_(film).jpg",
          category: "Thai",
          type: "movie",
        },
        {
          title: "Chalard Games Goeng",
          image: "movies/Chalard_Games_Goeng_theatrical_poster.jpg",
          category: "Thai",
          type: "movie",
        },
        {
          title: "Sofia",
          image: "movies/Sofia_(2018_film).jpg",
          category: "Thai",
          type: "movie",
        },
        {
          title: "Phir Aayi Hasseen Dillruba",
          image: "movies/Phir_Aayi_Hasseen_Dillruba.jpg",
          category: "Indian",
          type: "movie",
        },
      ],
      dramas: [
        {
          title: "2gether The Series",
          image: "dramas/2gether_The_Series_2020_poster.jpg",
          category: "Thai",
          type: "drama",
        },
        {
          title: "Amidst a Snowstorm of Love",
          image: "dramas/Amidst_a_Snowstorm_of_Love_poster.jpg",
          category: "Chinese",
          type: "drama",
        },
        {
          title: "Enigma Series",
          image: "dramas/Enigma_Series_(2023)_Poster.jpg",
          category: "Thai",
          type: "drama",
        },
        {
          title: "F4 Thailand Boys Over Flowers",
          image: "dramas/F4_Thailand_Boys_Over_Flowers.Fair_Use.png",
          category: "Thai",
          type: "drama",
        },
        {
          title: "Faceless Love",
          image: "dramas/Faceless_Love_Official_Poster_1.webp",
          category: "Thai",
          type: "drama",
        },
        {
          title: "Falling into Your Smile",
          image: "dramas/Falling_into_Your_Smile_poster.jpg",
          category: "Chinese",
          type: "drama",
        },
        {
          title: "Hidden Love",
          image: "dramas/Hidden_Love_2023_TV_series.jpg",
          category: "Chinese",
          type: "drama",
        },
        {
          title: "Love is in the Air",
          image: "dramas/love is in the air.jpg",
          category: "Thai",
          type: "drama",
        },
        {
          title: "Love Next Door",
          image: "dramas/Love_Next_Door_poster.png",
          category: "Korean",
          type: "drama",
        },
        {
          title: "Love O2O",
          image: "dramas/Love_O2O_Poster.jpg",
          category: "Chinese",
          type: "drama",
        },
        {
          title: "Lovely Runner",
          image: "dramas/Lovely_Runner.png",
          category: "Korean",
          type: "drama",
        },
        {
          title: "My Demon",
          image: "dramas/My_Demon.jpg",
          category: "Korean",
          type: "drama",
        },
        {
          title: "Queen of Tears",
          image: "dramas/Queen_of_Tears_poster.png",
          category: "Korean",
          type: "drama",
        },
        {
          title: "The Glory",
          image: "dramas/The_Glory_TV_series.jpg",
          category: "Korean",
          type: "drama",
        },
        {
          title: "The Good Bad Mother",
          image: "dramas/The_Good_Bad_Mother.jpg",
          category: "Korean",
          type: "drama",
        },
        {
          title: "When I Fly Towards You",
          image: "dramas/When_I_Fly_Towards_You_2023_series.jpg",
          category: "Chinese",
          type: "drama",
        },
      ],
      animes: [
        {
          title: "Death Note",
          image: "anime/Death_Note_Vol_1.jpg",
          category: "Thriller",
          type: "anime",
        },
        {
          title: "Demon Slayer",
          image: "anime/Demon_Slayer_-_Kimetsu_no_Yaiba,_volume_1.jpg",
          category: "Action",
          type: "anime",
        },
        {
          title: "Garden of Words",
          image: "anime/Garden_of_Words_poster.png",
          category: "Romance",
          type: "anime",
        },
        {
          title: "Hunter x Hunter",
          image: "anime/Hunter_×_Hunter_vol._1.png",
          category: "Adventure",
          type: "anime",
        },
        {
          title: "I Want to Eat Your Pancreas",
          image: "anime/I_Want_to_Eat_Your_Pancreas_anime_film_poster.jpg",
          category: "Drama",
          type: "anime",
        },
        {
          title: "Mirai",
          image: "anime/MiraiPoster.jpeg",
          category: "Family",
          type: "anime",
        },
        {
          title: "Naruto",
          image: "anime/NarutoCoverTankobon1.jpg",
          category: "Action",
          type: "anime",
        },
        {
          title: "Spy x Family",
          image: "anime/Spy_Family_vol_1.jpg",
          category: "Comedy",
          type: "anime",
        },
        {
          title: "Suzume",
          image: "anime/Suzume_no_Tojimari_poster.jpg",
          category: "Adventure",
          type: "anime",
        },
        {
          title: "Weathering with You",
          image: "anime/Weathering_with_You_Poster.jpg",
          category: "Romance",
          type: "anime",
        },
        {
          title: "Your Name",
          image: "anime/Your_Name_poster.png",
          category: "Romance",
          type: "anime",
        },
      ],
    };

    this.reviews = JSON.parse(localStorage.getItem("reviews")) || {};
    this.initializeSearch();
  }

  initializeSearch() {
    const searchInputs = document.querySelectorAll(
      ".search-bar, #globalSearch"
    );
    searchInputs.forEach((input) => {
      if (input) {
        input.addEventListener("input", (e) => this.handleSearch(e));
        input.addEventListener("keypress", (e) => {
          if (e.key === "Enter") {
            this.performSearch(e.target.value);
          }
        });
      }
    });

    // Create search results container if it doesn't exist
    this.createSearchResultsContainer();
  }

  createSearchResultsContainer() {
    if (!document.getElementById("searchResults")) {
      const searchResults = document.createElement("div");
      searchResults.id = "searchResults";
      searchResults.innerHTML = `
                <div class="search-results-container">
                    <div class="search-header">
                        <h2>Search Results</h2>
                        <button class="close-search" onclick="searchSystem.closeSearch()">&times;</button>
                    </div>
                    <div class="search-content"></div>
                </div>
            `;
      document.body.appendChild(searchResults);
    }
  }

  handleSearch(e) {
    const query = e.target.value.trim();
    if (query.length > 2) {
      this.showSearchSuggestions(query, e.target);
    } else {
      this.hideSearchSuggestions();
    }
  }

  showSearchSuggestions(query, input) {
    const results = this.searchMedia(query);
    let suggestionsContainer = document.getElementById("searchSuggestions");

    if (!suggestionsContainer) {
      suggestionsContainer = document.createElement("div");
      suggestionsContainer.id = "searchSuggestions";
      suggestionsContainer.className = "search-suggestions";
      input.parentNode.appendChild(suggestionsContainer);
    }

    if (results.length > 0) {
      const limitedResults = results.slice(0, 5); // Show only first 5 suggestions
      suggestionsContainer.innerHTML = limitedResults
        .map(
          (item) => `
                <div class="suggestion-item" onclick="searchSystem.selectSuggestion('${
                  item.title
                }', '${item.type}')">
                    <img src="${item.image}" alt="${
            item.title
          }" width="40" height="50">
                    <div class="suggestion-info">
                        <div class="suggestion-title">${item.title}</div>
                        <div class="suggestion-type">${
                          item.type.charAt(0).toUpperCase() + item.type.slice(1)
                        } - ${item.category}</div>
                    </div>
                </div>
            `
        )
        .join("");
      suggestionsContainer.style.display = "block";
    } else {
      suggestionsContainer.style.display = "none";
    }
  }

  hideSearchSuggestions() {
    const suggestionsContainer = document.getElementById("searchSuggestions");
    if (suggestionsContainer) {
      suggestionsContainer.style.display = "none";
    }
  }

  selectSuggestion(title, type) {
    this.hideSearchSuggestions();
    this.showMediaDetails(title, type);
  }

  performSearch(query) {
    if (query.trim().length === 0) return;

    const results = this.searchMedia(query);
    this.displaySearchResults(results, query);
  }

  searchMedia(query) {
    const allMedia = [
      ...this.mediaData.movies,
      ...this.mediaData.dramas,
      ...this.mediaData.animes,
    ];
    const lowerQuery = query.toLowerCase();

    return allMedia.filter(
      (item) =>
        item.title.toLowerCase().includes(lowerQuery) ||
        item.category.toLowerCase().includes(lowerQuery) ||
        item.type.toLowerCase().includes(lowerQuery)
    );
  }

  displaySearchResults(results, query) {
    const searchResults = document.getElementById("searchResults");
    const searchContent = searchResults.querySelector(".search-content");

    if (results.length > 0) {
      searchContent.innerHTML = `
                <p class="search-info">Found ${
                  results.length
                } results for "${query}"</p>
                <div class="search-grid">
                    ${results
                      .map(
                        (item) => `
                        <div class="search-card" onclick="searchSystem.showMediaDetails('${
                          item.title
                        }', '${item.type}')">
                            <img src="${item.image}" alt="${item.title}">
                            <div class="search-card-info">
                                <h5>${item.title}</h5>
                                <p>${
                                  item.type.charAt(0).toUpperCase() +
                                  item.type.slice(1)
                                } - ${item.category}</p>
                                <div class="rating">
                                    ${this.getAverageRating(item.title)} ⭐
                                </div>
                            </div>
                        </div>
                    `
                      )
                      .join("")}
                </div>
            `;
    } else {
      searchContent.innerHTML = `
                <p class="no-results">No results found for "${query}"</p>
                <p>Try searching with different keywords or browse our categories.</p>
            `;
    }

    searchResults.style.display = "flex";
  }

  showMediaDetails(title, type) {
    const media = [
      ...this.mediaData.movies,
      ...this.mediaData.dramas,
      ...this.mediaData.animes,
    ].find((item) => item.title === title && item.type === type);

    if (!media) return;

    const mediaReviews = this.reviews[title] || [];
    const averageRating = this.getAverageRating(title);

    const modalHTML = `
            <div class="media-modal" id="mediaModal">
                <div class="modal-content">
                    <span class="close-modal" onclick="searchSystem.closeModal()">&times;</span>
                    <div class="media-details">
                        <img src="${media.image}" alt="${
      media.title
    }" class="media-poster">
                        <div class="media-info">
                            <h2>${media.title}</h2>
                            <p><strong>Type:</strong> ${
                              media.type.charAt(0).toUpperCase() +
                              media.type.slice(1)
                            }</p>
                            <p><strong>Category:</strong> ${media.category}</p>
                            <p><strong>Rating:</strong> ${averageRating} ⭐ (${
      mediaReviews.length
    } reviews)</p>
                            
                            ${
                              authSystem.isLoggedIn()
                                ? `
                                <div class="review-section">
                                    <h3>Add Your Review</h3>
                                    <div class="rating-input">
                                        <label>Rating:</label>
                                        <select id="userRating">
                                            <option value="5">5 ⭐</option>
                                            <option value="4">4 ⭐</option>
                                            <option value="3">3 ⭐</option>
                                            <option value="2">2 ⭐</option>
                                            <option value="1">1 ⭐</option>
                                        </select>
                                    </div>
                                    <textarea id="userReview" placeholder="Write your review..." rows="3"></textarea>
                                    <button onclick="searchSystem.addReview('${title}')" class="review-btn">Add Review</button>
                                </div>
                            `
                                : '<p>Please <a href="auth.html">sign in</a> to add reviews.</p>'
                            }
                            
                            <div class="reviews-list">
                                <h3>Reviews (${mediaReviews.length})</h3>
                                ${
                                  mediaReviews.length > 0
                                    ? mediaReviews
                                        .map(
                                          (review) => `
                                    <div class="review-item">
                                        <div class="review-header">
                                            <strong>${review.userName}</strong>
                                            <span class="review-rating">${
                                              review.rating
                                            } ⭐</span>
                                        </div>
                                        <p class="review-text">${
                                          review.comment
                                        }</p>
                                        <small class="review-date">${new Date(
                                          review.date
                                        ).toLocaleDateString()}</small>
                                    </div>
                                `
                                        )
                                        .join("")
                                    : "<p>No reviews yet. Be the first to review!</p>"
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

    // Remove existing modal if any
    const existingModal = document.getElementById("mediaModal");
    if (existingModal) existingModal.remove();

    document.body.insertAdjacentHTML("beforeend", modalHTML);
    document.getElementById("mediaModal").style.display = "flex";
  }

  addReview(title) {
    const rating = document.getElementById("userRating").value;
    const comment = document.getElementById("userReview").value.trim();

    if (!comment) {
      alert("Please write a review comment.");
      return;
    }

    const user = authSystem.getCurrentUser();
    if (!user) {
      alert("Please sign in to add a review.");
      return;
    }

    if (!this.reviews[title]) {
      this.reviews[title] = [];
    }

    const review = {
      userName: user.name,
      userId: user.id,
      rating: parseInt(rating),
      comment: comment,
      date: new Date().toISOString(),
    };

    this.reviews[title].push(review);
    localStorage.setItem("reviews", JSON.stringify(this.reviews));

    // Refresh the modal to show new review
    this.closeModal();
    setTimeout(() => {
      this.showMediaDetails(title, this.getMediaType(title));
    }, 100);
  }

  getMediaType(title) {
    for (const [type, items] of Object.entries(this.mediaData)) {
      if (items.find((item) => item.title === title)) {
        return type === "animes" ? "anime" : type.slice(0, -1); // Remove 's' from movies/dramas
      }
    }
    return "movie";
  }

  getAverageRating(title) {
    const mediaReviews = this.reviews[title] || [];
    if (mediaReviews.length === 0) return "No ratings";

    const sum = mediaReviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / mediaReviews.length).toFixed(1);
  }

  closeSearch() {
    document.getElementById("searchResults").style.display = "none";
  }

  closeModal() {
    const modal = document.getElementById("mediaModal");
    if (modal) modal.remove();
  }
}

// Initialize search system
const searchSystem = new SearchSystem();

// Hide suggestions when clicking outside
document.addEventListener("click", function (e) {
  if (
    !e.target.closest(".search-bar") &&
    !e.target.closest("#searchSuggestions")
  ) {
    searchSystem.hideSearchSuggestions();
  }
});
