const movies = [
  {
    id: 1,
    title: "Titanic",
    year: 1997,
    genres: ["Romance", "Drama"],
    poster: "images/titanic.jpg",
    description: "A love story on the ill-fated Titanic ship.",
    director: "James Cameron",
    actors: "Leonardo DiCaprio, Kate Winslet"
  },
  {
    id: 2,
    title: "The Avengers",
    year: 2012,
    genres: ["Action", "Sci-Fi"],
    poster: "images/avengers.jpg",
    description: "Earth's mightiest heroes must come together.",
    director: "Joss Whedon",
    actors: "Robert Downey Jr., Chris Evans"
  }
];
const movieList = document.getElementById("movieList");
const genreList = document.getElementById("genreList");
const searchInput = document.getElementById("searchInput");

const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");
function renderMovies(list) {
  movieList.innerHTML = "";

  list.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title}">
      <h4>${movie.title}</h4>
      <p>${movie.year}</p>
    `;

    card.onclick = () => openModal(movie);
    movieList.appendChild(card);
  });
}
const genres = [...new Set(movies.flatMap(m => m.genres))];

function renderGenres() {
  genres.forEach(genre => {
    const label = document.createElement("label");
    label.innerHTML = `
      <input type="checkbox" value="${genre}"> ${genre}
    `;
    genreList.appendChild(label);
  });
}
function filterMovies() {
  const keyword = searchInput.value.toLowerCase();
  const checkedGenres = [...genreList.querySelectorAll("input:checked")]
    .map(cb => cb.value);

  let result = movies.filter(movie => {
    const matchTitle = movie.title.toLowerCase().includes(keyword);
    const matchGenre =
      checkedGenres.length === 0 ||
      checkedGenres.some(g => movie.genres.includes(g));

    return matchTitle && matchGenre;
  });

  renderMovies(result);
}
let debounceTimer;

searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(filterMovies, 400);
});

genreList.addEventListener("change", filterMovies);
function openModal(movie) {
  modalBody.innerHTML = `
    <img src="${movie.poster}" style="width:200px">
    <h2>${movie.title}</h2>
    <p><b>Năm:</b> ${movie.year}</p>
    <p><b>Thể loại:</b> ${movie.genres.join(", ")}</p>
    <p><b>Đạo diễn:</b> ${movie.director}</p>
    <p><b>Diễn viên:</b> ${movie.actors}</p>
    <p>${movie.description}</p>
  `;
  modal.classList.remove("hidden");
}

closeModal.onclick = () => modal.classList.add("hidden");
renderGenres();
renderMovies(movies);

const themeToggle = document.getElementById("themeToggle");

// Load trạng thái đã lưu
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "🌙";
  }
});


