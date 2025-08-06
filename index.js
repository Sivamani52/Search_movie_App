const apiKey = "27be2765"; // Replace with your OMDb API key
const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");
const resultsDiv = document.getElementById("results");
const paginationDiv = document.getElementById("pagination");

let currentPage = 1;
let currentSearch = "";

searchBtn.addEventListener("click", () => {
  currentSearch = searchInput.value.trim();
  currentPage = 1;
  searchMovies(currentSearch, currentPage);
});

async function searchMovies(query, page) {
  if (!query) return;

  const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(query)}&page=${page}`;

  const res = await fetch(url);
  const data = await res.json();

  if (data.Response === "True") {
    displayMovies(data.Search);
    setupPagination(data.totalResults);
  } else {
    resultsDiv.innerHTML = `<p>${data.Error}</p>`;
    paginationDiv.innerHTML = "";
  }
}

function displayMovies(movies) {
  resultsDiv.innerHTML = "";

  movies.forEach(movie => {
    const movieDiv = document.createElement("div");
    movieDiv.classList.add("movie");

    movieDiv.innerHTML = `
      <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300"}" alt="${movie.Title}">
      <h3>${movie.Title}</h3>
      <p>Year: ${movie.Year}</p>
    `;

    resultsDiv.appendChild(movieDiv);
  });
}

function setupPagination(totalResults) {
  const totalPages = Math.ceil(totalResults / 10);
  paginationDiv.innerHTML = "";

  for (let i = 1; i <= totalPages && i <= 5; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;
    btn.addEventListener("click", () => {
      currentPage = i;
      searchMovies(currentSearch, currentPage);
    });
    if (i === currentPage) {
      btn.style.backgroundColor = "#007bff";
      btn.style.color = "white";
    }
    paginationDiv.appendChild(btn);
  }
}
