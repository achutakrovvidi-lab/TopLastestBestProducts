
function displayProducts(list) {
  document.getElementById("productGrid").innerHTML = list.map(p => `
    <div class='card'>
      <img src='${p.image}' />
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class='rating'>⭐ ${p.rating}</div>
      <div class='reviews'>${p.reviews} reviews</div>
      <div class='price'>${p.price}</div>
      <div class='logo'>
        <a href='${p.amazon}' target='_blank'><img src='amazon-logo.png'></a>
        <a href='${p.flipkart}' target='_blank'><img src='flipkart-logo.png'></a>
      </div>
    </div>`).join("");
}

function filterProducts() {
  const search = document.getElementById("search").value.toLowerCase();
  displayProducts(products.filter(p =>
    p.name.toLowerCase().includes(search) ||
    p.category.toLowerCase().includes(search)
  ));
}

function filterCategory(cat) {
  if (cat === "All") return displayProducts(products);
  displayProducts(products.filter(p => p.category === cat));
}

displayProducts(products);
