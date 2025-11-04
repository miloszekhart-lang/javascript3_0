const token = "fwaBCZMUUDYvuifOmzqdUNVDEfddOiNl";
const baseUrl = "https://www.ncdc.noaa.gov/cdo-web/api/v2/locations";
const proxy = "https://corsproxy.io/?";
const limit = 100;

let offset = 0;
let currentPage = 1;
let totalCount = 0;

const tableBody = document.querySelector("#locationsTable tbody");
const pageInfo = document.getElementById("pageInfo");
const nextBtn = document.getElementById("nextPage");
const prevBtn = document.getElementById("prevPage");

async function loadLocationsPage() {
  const url = `${baseUrl}?limit=${limit}&offset=${offset}`;
  console.log("Pobieram:", url);

  try {
    const response = await fetch(proxy + encodeURIComponent(url), {
      headers: { token },
    });

    if (!response.ok) throw new Error("Błąd HTTP: " + response.status);

    const text = await response.text();
    const data = JSON.parse(text);

    if (!data.results) {
      tableBody.innerHTML = "<tr><td colspan='6'>Brak danych</td></tr>";
      return;
    }

    totalCount = data.metadata.resultset.count;

    tableBody.innerHTML = "";
    data.results.forEach((location) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${location.id || ""}</td>
        <td>${location.name || ""}</td>
        <td>${location.mindate || ""}</td>
        <td>${location.maxdate || ""}</td>
        <td>${location.datacoverage || ""}</td>
      `;
      tableBody.appendChild(row);
    });

    pageInfo.textContent = `Strona ${currentPage} z ${Math.ceil(totalCount / limit)}`;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = offset + limit >= totalCount;
  } catch (err) {
    console.error("Błąd:", err);
    tableBody.innerHTML =
      "<tr><td colspan='6'>Błąd pobierania danych</td></tr>";
  }
}

// przyciski
nextBtn.addEventListener("click", () => {
  offset += limit;
  currentPage++;
  loadLocationsPage();
});

prevBtn.addEventListener("click", () => {
  offset -= limit;
  currentPage--;
  loadLocationsPage();
});

document.addEventListener("DOMContentLoaded", loadLocationsPage);
