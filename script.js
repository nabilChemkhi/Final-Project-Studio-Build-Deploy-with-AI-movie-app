const API_KEY = "YOUR_API_KEY"; // Replace with your TMDB API key
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_BASE_URL = "https://image.tmdb.org/t/p/w500";

const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const grid = document.getElementById("movies-grid");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const query = input.value.trim();
  if (query) {
    fetchMovies(query);
  }
});

async function fetchMovies(query) {
  try {
    const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
    const data = await res.json();
    displayMovies(data.results);
  } catch (error) {
    console.error("Failed to fetch movies:", error);
  }
}

function displayMovies(movies) {
  grid.innerHTML = "";
  if (!movies.length) {
    grid.innerHTML = "<p>No results found.</p>";
    return;
  }

  movies.forEach((movie) => {
    const card = document.createElement("div");
    card.className = "movie-card";

    const poster = movie.poster_path
      ? `${IMG_BASE_URL}${movie.poster_path}`
      : "https://via.placeholder.com/500x750?text=No+Image";

    card.innerHTML = `
      <img src="${poster}" alt="${movie.title}" class="movie-poster" />
      <div class="movie-info">
        <div class="movie-title">${movie.title}</div>
        <div class="movie-rating">? ${movie.vote_average}</div>
      </div>
    `;
    grid.appendChild(card);
  });
}
