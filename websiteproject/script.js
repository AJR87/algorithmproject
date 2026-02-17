const algorithmSelect = document.querySelector("[name='sortingAlgorithms']");

if (algorithmSelect) {
  const articles = document.querySelectorAll("section article");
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
    currentslider = document.querySelector(
      `[data-slider='${event.target.value}']`,
    );
    updateArticles(currentArticle, currentslider);
  });

  updateArticles(currentArticle, currentslider);

  sliders.forEach((slider) => {
    const splideSlider = new Splide(slider).mount();
  });
}

const ctx = document.getElementById("myChart");
if (ctx) {
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: [
        "Shell Sort",
        "Counting Sort",
        "Heap Sort",
        "Merge Sort",
        "Quick Sort",
      ],
      datasets: [
        {
          label: "Data Size: 100",
          data: [8.192, 8.192, 8.192, 8.192, 8.192],
          borderWidth: 0,
          backgroundColor: "rgb(88, 88, 88)",
        },
        {
          label: "Data Size: 1000",
          data: [8.192, 8.192, 8.192, 13.653, 8.192],
          borderWidth: 0,
          backgroundColor: "rgb(0, 0, 0)",
        },
        {
          label: "Data Size: 10000",
          data: [8.192, 8.192, 13.653, 53.248, 8.192],
          borderWidth: 0,
          backgroundColor: "rgb(255, 255, 255)",
        },
      ],
    },
    options: {
      indexAxis: "y",
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  });
}
