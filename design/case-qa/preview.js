const main = document.querySelector("main");
const controls = document.querySelector("nav");
const directions = [...controls.querySelectorAll("button")];
const language = document.querySelector("#language");
const originalCopy = new Map(
  [...document.querySelectorAll("[data-en]")].map((element) => [element, element.textContent]),
);
const evidence = document.querySelector(".evidence");
const result = document.querySelector(".result");

function selectDirection(direction) {
  main.dataset.direction = direction;
  // Keep keyboard and screen reader order aligned with each visual hierarchy.
  if (direction === "conditions") {
    main.append(result, evidence);
  } else if (direction === "evidence") {
    main.querySelector(".hero").after(evidence, result);
  } else {
    main.querySelector(".hero").after(result);
    main.append(evidence);
  }
  for (const button of directions) {
    button.setAttribute("aria-pressed", String(button.value === direction));
  }
}

function selectLanguage(english) {
  document.documentElement.lang = english ? "en" : "zh-CN";
  for (const [element, original] of originalCopy) {
    element.textContent = english ? element.dataset.en : original;
  }
  controls.setAttribute("aria-label", english ? controls.dataset.labelEn : "视觉方案");
  language.lang = english ? "zh-CN" : "en";
  language.textContent = english ? "中文" : "EN";
  language.setAttribute("aria-label", english ? "切换到中文" : "Switch to English");
}

for (const button of directions) {
  button.addEventListener("click", () => selectDirection(button.value));
}

language.addEventListener("click", () => selectLanguage(document.documentElement.lang !== "en"));

const params = new URLSearchParams(window.location.search);
const direction = params.get("direction");
if (directions.some((button) => button.value === direction)) {
  selectDirection(direction);
}
selectLanguage(params.get("lang") === "en");
