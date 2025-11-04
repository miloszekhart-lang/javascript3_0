async function searchByCapital() {
  const capitalInput = document.getElementById("capitalInput");
  const capital = capitalInput.value.trim();

  const errorMessage = document.getElementById("errorMessage");
  const loadingMessage = document.getElementById("loadingMessage");
  const resultsSection = document.getElementById("resultsSection");
  const tableBody = document.getElementById("tableBody");

  errorMessage.style.display = "none";
  errorMessage.textContent = "";
  resultsSection.style.display = "none";
  tableBody.innerHTML = "";

  if (!capital) {
    errorMessage.textContent = "Please enter a capital city name.";
    errorMessage.style.display = "block";
    return;
  }

  loadingMessage.style.display = "block";

  try {
    const response = await fetch(
      `https://restcountries.com/v3.1/capital/${encodeURIComponent(capital)}`,
    );

    loadingMessage.style.display = "none";

    if (!response.ok) {
      if (response.status === 404) {
        errorMessage.textContent = `No country found with capital: ${capital}`;
      } else {
        errorMessage.textContent = `Error: ${response.status} - ${response.statusText}`;
      }
      errorMessage.style.display = "block";
      return;
    }

    const countries = await response.json();

    if (!countries || countries.length === 0) {
      errorMessage.textContent = `No country found with capital: ${capital}`;
      errorMessage.style.display = "block";
      return;
    }

    displayCountries(countries);
  } catch (error) {
    loadingMessage.style.display = "none";
    errorMessage.textContent = `Network error: ${error.message}`;
    errorMessage.style.display = "block";
  }
}

function displayCountries(countries) {
  const tableBody = document.getElementById("tableBody");
  const resultsSection = document.getElementById("resultsSection");

  tableBody.innerHTML = "";

  countries.forEach((country) => {
    const row = document.createElement("tr");

    const name = country.name?.common || "N/A";
    const capital = country.capital ? country.capital.join(", ") : "N/A";
    const population = country.population
      ? country.population.toLocaleString()
      : "N/A";
    const region = country.region || "N/A";
    const subregion = country.subregion || "N/A";

    row.innerHTML = `
      <td>${name}</td>
      <td>${capital}</td>
      <td>${population}</td>
      <td>${region}</td>
      <td>${subregion}</td>
    `;

    tableBody.appendChild(row);
  });

  resultsSection.style.display = "block";
}
async function getNOAA() {
  const token = "fwaBCZMUUDYvuifOmzqdUNVDEfddOiNl";
  const response = await fetch(
    "https://www.ncdc.noaa.gov/cdo-web/webservices/v2",
    {
      method: "GET",
      headers: {
        token: token,
      },
    },
  ).then r;
}
