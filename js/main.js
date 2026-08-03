document.addEventListener("DOMContentLoaded", () => {
  let characters = [];
  let currentIndex = 0;
  let autoSlideInterval = null;

  const sliderBg = document.getElementById("sliderBg");
  const sliderImg = document.getElementById("sliderImg");
  const sliderTitle = document.getElementById("sliderTitle");
  const sliderText = document.getElementById("sliderText");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const characterCard = document.querySelector(".character__card");

  const renderCharacter = (index) => {
    const item = characters[index];
    if (!item) return;

    if (characterCard) characterCard.classList.add("fade");

    setTimeout(() => {
      if (sliderImg) {
        sliderImg.src = item.img;
        sliderImg.alt = item.title;
      }
      if (sliderTitle) sliderTitle.textContent = item.title;
      if (sliderText) sliderText.textContent = item.text;

      if (sliderBg) {
        sliderBg.style.backgroundImage = `url('${item.img}')`;
      }

      if (prevBtn) prevBtn.style.backgroundColor = item.btnColor;
      if (nextBtn) nextBtn.style.backgroundColor = item.btnColor;

      if (characterCard) characterCard.classList.remove("fade");
    }, 600);
  };

  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % characters.length;
    renderCharacter(currentIndex);
  };

  const prevSlide = () => {
    currentIndex = (currentIndex - 1 + characters.length) % characters.length;
    renderCharacter(currentIndex);
  };

  const startAutoSlide = () => {
    autoSlideInterval = setInterval(nextSlide, 15000);
  };

  const resetAutoSlide = () => {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  };


  const initSlider = () => {
    if (!characters || characters.length === 0) return;

    renderCharacter(currentIndex);
    startAutoSlide();

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        prevSlide();
        resetAutoSlide();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        nextSlide();
        resetAutoSlide();
      });
    }
  };

  fetch("./data/heroes.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Ошибка сети: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      characters = data;
      initSlider();
    })
    .catch((error) => console.error("Ошибка загрузки heroes.json:", error));
});
