const algorithmSelect = document.querySelector("[name='sortingAlgorithms']");
const articles = document.querySelectorAll("article");
const sliders = document.querySelectorAll(".splide");

let currentArticle = document.getElementById("mergeSort");
let currentslider = document.querySelector("[data-slider='mergeSort']");

const updateArticles = (currentArticle, currentslider) => {
  articles.forEach((article) => {
    article.style.display = "none";
  });
  sliders.forEach((slider) => {
    slider.style.display = "none";
  });

  currentArticle.style.display = "block";
  currentslider.style.display = "block";
};

algorithmSelect.addEventListener("change", (event) => {
  currentArticle = document.getElementById(event.target.value);
  currentslider = document.querySelector(`[data-slider='${event.target.value}']`)
  updateArticles(currentArticle, currentslider);
});

updateArticles(currentArticle, currentslider);

sliders.forEach((slider) => {
  const splideSlider = new Splide(slider).mount();
});
