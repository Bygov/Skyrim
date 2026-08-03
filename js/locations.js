document.addEventListener("DOMContentLoaded", async () => {
  const modal = document.getElementById("locationModal");
  const modalImg = document.getElementById("modalImg");
  const modalText = document.getElementById("modalText");
  const modalInfo = document.getElementById("modalInfo");
  const modalOverlay = document.getElementById("modalOverlay");
  const modalClose = document.getElementById("modalClose");
  const crestBtns = document.querySelectorAll(".crest-btn");

  let locationsData = {};

  try {
    const response = await fetch("../data/locations.json");
    locationsData = await response.json();
  } catch (error) {
    console.error("Ошибка загрузки JSON с локациями:", error);
  }

  crestBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const locationKey = btn.getAttribute("data-location");
      const data = locationsData[locationKey];

      if (data) {
        modalImg.src = data.img;
        modalText.textContent = data.text;
        modalInfo.style.backgroundColor = data.bgColor;
        modal.classList.add("active");
      }
    });
  });

  const closeModal = () => {
    modal.classList.remove("active");
  };

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalOverlay) modalOverlay.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
});
