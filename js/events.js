document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("timelineContainer");
  const svg = document.getElementById("timelineSvg");
  const nodesContainer = document.getElementById("timelineNodes");

  const xPattern = [
    50, 85, 68, 50, 20, 88, 70, 29, 50, 50, 90, 50, 23, 87, 50, 50, 70, 90, 50,
    50,
  ];

  try {
    const response = await fetch("../data/events.json");
    const events = await response.json();

    renderTimeline(events);
  } catch (error) {
    console.error("Ошибка при загрузке событий:", error);
  }

  function renderTimeline(events) {
    const containerWidth = container.clientWidth;
    const totalEvents = events.length;
    const verticalStep = 90;
    const totalHeight = totalEvents * verticalStep + 100;

    container.style.height = `${totalHeight}px`;

    let pathD = "";
    nodesContainer.innerHTML = "";

    events.forEach((event, index) => {
      const xPercent = xPattern[index % xPattern.length];
      const xPx = (containerWidth * xPercent) / 100;
      const yPx = 50 + index * verticalStep;

      if (index === 0) {
        pathD += `M ${xPx} ${yPx}`;
      } else {
        pathD += ` L ${xPx} ${yPx}`;
      }

      const sideClass =
        xPercent > 50 ? "timeline-popover--left" : "timeline-popover--right";

      const pointEl = document.createElement("div");
      pointEl.className = "timeline-point";
      pointEl.style.left = `${xPercent}%`;
      pointEl.style.top = `${yPx}px`;

      pointEl.innerHTML = `
                <div class="timeline-popover ${sideClass}">
                    <div class="timeline-popover__date">${event.date}</div>
                    <div class="timeline-popover__title">${event.title}</div>
                    <div class="timeline-popover__desc">${event.desc}</div>
                </div>
            `;

      nodesContainer.appendChild(pointEl);
    });

    svg.innerHTML = `<path class="timeline-line" d="${pathD}" />`;
  }

  window.addEventListener("resize", () => {
    fetch("../data/events.json")
      .then((res) => res.json())
      .then((events) => renderTimeline(events));
  });
});
