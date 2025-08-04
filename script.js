 fetch("products.csv")
  .then(response => response.text())
  .then(data => {
    const rows = data.trim().split("\n").slice(1); // Remove header
    const tbody = document.querySelector("#productTable tbody");

    rows.forEach(row => {
      const cols = row.split(",");
      const tr = document.createElement("tr");
      cols.forEach(col => {
        const td = document.createElement("td");
        td.textContent = col;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  });