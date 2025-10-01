const form = document.getElementById("purchaseList");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const itemName = document.getElementById("name").value;
  const priceValue = parseFloat(document.getElementById("price").value);
  const price = priceValue.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  const category = document.getElementById("category").value;
  const origin = document.getElementById("origin").value;
  const batch = document.getElementById("batch").value;
  const expirationDate = document.getElementById("expirationDate").value;

  let products = JSON.parse(localStorage.getItem("products")) || [];

  products.push({ itemName, price, category, origin, batch, expirationDate });

  localStorage.setItem("products", JSON.stringify(products));
  alert("The item was add to the purchase list!");

  window.open("table.html", "_blank")

  form.reset();
});

carregartabela()