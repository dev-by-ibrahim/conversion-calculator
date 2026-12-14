const currencyRates = {
  USD: 1,
  EGP: 47.8,
  EUR: 0.92,
  GBP: 0.79,
  SAR: 3.75
};

const unitToKg = {
  kg: 1,
  lb: 0.45359237,
  g: 0.001,
  oz: 0.0283495231
};

const currencyAmount = document.getElementById("currencyAmount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertCurrencyBtn = document.getElementById("convertCurrency");
const swapCurrencyBtn = document.getElementById("swapCurrency");
const currencyResult = document.getElementById("currencyResult");

const unitAmount = document.getElementById("unitAmount");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertUnitBtn = document.getElementById("convertUnit");
const swapUnitBtn = document.getElementById("swapUnit");
const unitResult = document.getElementById("unitResult");

const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");

let history = [];

function addHistory(text) {
  history.unshift(text);
  if (history.length > 12) {
    history = history.slice(0, 12);
  }
  renderHistory();
}

function renderHistory() {
  if (history.length === 0) {
    historyList.innerHTML = "<li>No conversions yet.</li>";
    return;
  }
  historyList.innerHTML = history.map((item) => `<li>${item}</li>`).join("");
}

function convertCurrency() {
  const amount = Number(currencyAmount.value);
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (!Number.isFinite(amount) || amount < 0) {
    currencyResult.textContent = "Result: Enter a valid amount.";
    return;
  }

  const inUsd = amount / currencyRates[from];
  const converted = inUsd * currencyRates[to];
  const message = `${amount.toFixed(2)} ${from} = ${converted.toFixed(2)} ${to}`;
  currencyResult.textContent = `Result: ${message}`;
  addHistory(`Currency: ${message}`);
}

function convertUnit() {
  const amount = Number(unitAmount.value);
  const from = fromUnit.value;
  const to = toUnit.value;

  if (!Number.isFinite(amount) || amount < 0) {
    unitResult.textContent = "Result: Enter a valid value.";
    return;
  }

  const inKg = amount * unitToKg[from];
  const converted = inKg / unitToKg[to];
  const message = `${amount.toFixed(2)} ${from} = ${converted.toFixed(2)} ${to}`;
  unitResult.textContent = `Result: ${message}`;
  addHistory(`Unit: ${message}`);
}

function swapValues(firstSelect, secondSelect) {
  const temp = firstSelect.value;
  firstSelect.value = secondSelect.value;
  secondSelect.value = temp;
}

convertCurrencyBtn.addEventListener("click", convertCurrency);
convertUnitBtn.addEventListener("click", convertUnit);

swapCurrencyBtn.addEventListener("click", () => {
  swapValues(fromCurrency, toCurrency);
  convertCurrency();
});

swapUnitBtn.addEventListener("click", () => {
  swapValues(fromUnit, toUnit);
  convertUnit();
});

clearHistoryBtn.addEventListener("click", () => {
  history = [];
  renderHistory();
});

renderHistory();
