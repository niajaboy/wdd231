const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const resultList = document.querySelector("#form-results");
const params = new URLSearchParams(window.location.search);

const fields = [
  ["Full name", "name"],
  ["Email address", "email"],
  ["Phone number", "phone"],
  ["Interested in", "interest"],
  ["Message", "message"],
  ["Consent", "consent"]
];

fields.forEach(([label, key]) => {
  const row = document.createElement("div");
  const term = document.createElement("dt");
  const description = document.createElement("dd");
  term.textContent = label;
  description.textContent = params.get(key) || "Not provided";
  row.appendChild(term);
  row.appendChild(description);
  resultList.appendChild(row);
});
