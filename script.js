const sections = {
  home: document.getElementById("home"),
  cities: document.getElementById("cities"),
  game: document.getElementById("game"),
  leaderboard: document.getElementById("leaderboard")
};

let currentCity = null;
let scores = JSON.parse(localStorage.getItem("cityScores")) || {};

function show(section) {
  Object.values(sections).forEach(s => s.classList.add("hidden"));
  sections[section].classList.remove("hidden");
}

function goToCities() {
  show("cities");
}

function selectCity(city) {
  currentCity = city;
  if (!scores[city]) scores[city] = 0;

  document.getElementById("cityName").textContent = `🔥 ${city}`;
  document.getElementById("score").textContent = scores[city];
  show("game");
}

document.getElementById("popBtn").addEventListener("click", () => {
  scores[currentCity]++;
  document.getElementById("score").textContent = scores[currentCity];
  localStorage.setItem("cityScores", JSON.stringify(scores));
});

function showLeaderboard() {
  const board = document.getElementById("board");
  board.innerHTML = "";

  const sorted = Object.entries(scores)
    .sort((a, b) => b[1] - a[1]);

  sorted.forEach(([city, score], index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${city} — ${score}`;
    board.appendChild(li);
  });

  show("leaderboard");
}

function backHome() {
  show("home");
}
