// Seleções de elementos
const multiplicationForm = document.querySelector("#multiplication-form");
const numberInput = document.querySelector("#number");
const multiplicationInput = document.querySelector("#multiplicador");
const multiplicationTable = document.querySelector("#multiplication-operations");

// Funções
const createTable = (number, multiplicadorNumber) => {
  multiplicationTable.innerHTML = "";

  for (let i = 1; i <= multiplicadorNumber; i++) {
    const result = number * i;
    multiplicationTable.innerHTML += `<p>${number} x ${i} = ${result}</p>`;
  }
};

// Eventos
multiplicationForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const multiplicationNumber = Number(numberInput.value);
  const multiplicadorNumber = Number(multiplicationInput.value);

  if (!multiplicationNumber || !multiplicadorNumber) return;

  createTable(multiplicationNumber, multiplicadorNumber);
});