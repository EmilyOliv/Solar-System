const factsButton = document.getElementById("facts-button");
const factsSection = document.getElementById("mercury-facts");

factsButton.addEventListener("click", function () {
  factsSection.hidden = !factsSection.hidden;

  if (factsSection.hidden) {
    factsButton.textContent = "Show Fun Facts";
    factsButton.setAttribute("aria-expanded", "false");
  } else {
    factsButton.textContent = "Hide Fun Facts";
    factsButton.setAttribute("aria-expanded", "true");
  }
});