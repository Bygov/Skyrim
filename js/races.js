document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("races-container");

  fetch("../data/races.json")
    .then((response) => response.json())
    .then((data) => {
      data.forEach((group) => {
        const section = document.createElement("div");
        section.classList.add("races-section");

        const cardsHTML = group.items
          .map(
            (race) => `
                    <div class="race-card">
                        <div class="race-card__img-wrapper">
                            <img src="${race.img}" alt="${race.name}" class="race-card__img">
                        </div>
                        <div class="race-card__title"><span>${race.name}</span></div>
                    </div>
                `,
          )
          .join("");

        section.innerHTML = `
                    <div class="container">
                        <div class="races-section__inner">
                            <div class="section-divider">
                                <h2>${group.category}</h2>
                            </div>
                            <div class="races-grid">
                                ${cardsHTML}
                            </div>
                        </div>
                    </div>
                `;

        container.appendChild(section);
      });
    })
    .catch((error) => console.error("Ошибка загрузки JSON:", error));
});
