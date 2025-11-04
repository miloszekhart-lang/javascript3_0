const token = "fwaBCZMUUDYvuifOmzqdUNVDEfddOiNl";
const baseUrl = "https://www.ncdc.noaa.gov/cdo-web/api/v2/stations";
const proxy = "https://corsproxy.io/?";
const limit = 25;

let offset = 0;
let currentPage = 1;
let totalCount = 0;

const tableBody = document.querySelector("#stationsTable tbody");
const pageInfo = document.getElementById("pageInfo");
const nextBtn = document.getElementById("nextPage");
const prevBtn = document.getElementById("prevPage");

async function loadPage() {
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
      tableBody.innerHTML = "<tr><td colspan='5'>Brak danych</td></tr>";
      return;
    }

    totalCount = data.metadata.resultset.count;

    tableBody.innerHTML = "";
    data.results.forEach((station) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${station.id || ""}</td>
        <td>${station.name || ""}</td>
        <td>${station.state || ""}</td>
        <td>${station.latitude || ""}</td>
        <td>${station.longitude || ""}</td>
      `;
      tableBody.appendChild(row);
    });

    pageInfo.textContent = `Strona ${currentPage} z ${Math.ceil(totalCount / limit)}`;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = offset + limit >= totalCount;
  } catch (err) {
    console.error("Błąd:", err);
    tableBody.innerHTML =
      "<tr><td colspan='5'>Błąd pobierania danych</td></tr>";
  }
}

nextBtn.addEventListener("click", () => {
  offset += limit;
  currentPage++;
  loadPage();
});

prevBtn.addEventListener("click", () => {
  offset -= limit;
  currentPage--;
  loadPage();
});

document.addEventListener("DOMContentLoaded", loadPage);
