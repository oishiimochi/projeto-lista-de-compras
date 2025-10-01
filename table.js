let products = JSON.parse(localStorage.getItem("products")) || [];
const tbody = document.getElementById("itemsList");

// Pega cabeçalhos da tabela
const headers = Array.from(document.querySelectorAll("#itemsTable thead th"))
  .map(th => th.textContent.trim());

// Renderiza tabela
function renderTable() {
  tbody.innerHTML = "";

  products.forEach((item, index) => {
    const tr = document.createElement("tr");

    const rowData = [
      index + 1,
      item.itemName,
      item.price,
      item.category,
      item.origin,
      item.batch,
      item.expirationDate,
      `
      <button class="edit-btn" data-index="${index}">Edit</button>
      <button class="remove-btn" data-index="${index}">Remove</button>
      `
    ];

    rowData.forEach((value, colIndex) => {
      const td = document.createElement("td");
      td.setAttribute("data-label", headers[colIndex]);
      td.innerHTML = value;
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });
}

// Delegação de eventos
tbody.addEventListener("click", (e) => {
  const target = e.target;
  const index = target.getAttribute("data-index");

  if (target.classList.contains("remove-btn")) {
    if (confirm("Are you sure you want to remove this item?")) {
      products.splice(index, 1);
      localStorage.setItem("products", JSON.stringify(products));
      renderTable();
    }
  } else if (target.classList.contains("edit-btn")) {
    startEditing(index);
  } else if (target.classList.contains("save-btn")) {
    saveEdit(index);
  } else if (target.classList.contains("cancel-btn")) {
    renderTable();
  }
});

// Editar linha
function startEditing(index) {
  const item = products[index];
  const tr = tbody.children[index];

  const rowData = [
    index + 1,
    `<input type="text" class="edit-name" value="${item.itemName}">`,
    `<input type="text" class="edit-price" value="${item.price}">`,
    `<input type="text" class="edit-category" value="${item.category}">`,
    `<input type="text" class="edit-origin" value="${item.origin}">`,
    `<input type="text" class="edit-batch" value="${item.batch}">`,
    `<input type="date" class="edit-expirationDate" value="${item.expirationDate}">`,
    `
      <div class="editing-actions">
        <button class="save-btn" data-index="${index}">Save</button>
        <button class="cancel-btn">Cancel</button>
      </div>
    `
  ];

  tr.innerHTML = "";
  rowData.forEach((value, colIndex) => {
    const td = document.createElement("td");
    td.setAttribute("data-label", headers[colIndex]);
    td.innerHTML = value;
    tr.appendChild(td);
  });
}

// Salvar edição
function saveEdit(index) {
  const tr = tbody.children[index];

  const itemName = tr.querySelector(".edit-name").value.trim();
  let price = tr.querySelector(".edit-price").value.trim();
  const category = tr.querySelector(".edit-category").value.trim();
  const origin = tr.querySelector(".edit-origin").value.trim();
  const batch = tr.querySelector(".edit-batch").value.trim();
  const expirationDate = tr.querySelector(".edit-expirationDate").value;

  let priceNumber = parseFloat(price.replace(/[^\d,.-]/g, "").replace(",", "."));
  if (isNaN(priceNumber)) {
    alert("Please enter a valid price.");
    return;
  }

  price = priceNumber.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  products[index] = { itemName, price, category, origin, batch, expirationDate };
  localStorage.setItem("products", JSON.stringify(products));
  renderTable();
}

// Inicializa
renderTable();
