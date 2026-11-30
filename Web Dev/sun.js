const sunFacts = [
"The Sun holds 99.86% of all the mass in the entire solar system",
"The Sun is not a solid rock, it is a giant ball of super-hot, electrically charged gas called plasma",
"Sunlight takes about 8 minutes and 20 seconds to reach Earth.",
"The Sun is about 4.5 billion years old.",
"The Sun is made mostly of hydrogen and helium.",
"The Sun's gravity keeps the planets in orbit around it."
];

let factIndex = 0;

const button = document.getElementById("fact-button");
const fact = document.getElementById("sun-fact");

button.addEventListener("click", function () {
  fact.textContent = sunFacts[factIndex];

  factIndex = factIndex + 1;

  if (factIndex === sunFacts.length) {
    factIndex = 0;
  }
});