const products = [
  {title: "Shoes", owner: "Ali", price: 30, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"},
  {title: "Watch", owner: "Sara", price: 80, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"},
  {title: "Bag", owner: "Ahmed", price: 45, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"},
  {title: "Phone", owner: "Zara", price: 200, img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"}
];

let index = 0;
let filtered = [...products];

const titleEl = document.getElementById("title");
const ownerEl = document.getElementById("owner");
const priceEl = document.getElementById("price");
const imageEl = document.getElementById("image");
const buttons = document.querySelectorAll("button");

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function toggleButtons() {
  const disabled = filtered.length === 0;
  buttons.forEach(btn => btn.disabled = disabled);
}

function showProduct() {
  const card = document.getElementById("productCard");

  if (filtered.length === 0) {
    titleEl.innerText = "No Products Found 😢";
    ownerEl.innerText = "";
    priceEl.innerText = "";
    imageEl.src = "https://via.placeholder.com/300x200?text=No+Product";
    toggleButtons();
    return;
  }

  const p = filtered[index];

  titleEl.innerText = `${p.title}`;
  ownerEl.innerText = `Owner: ${p.owner}`;
  priceEl.innerText = currency.format(p.price);
  imageEl.src = p.img;

  card.classList.remove("fade");
  void card.offsetWidth;
  card.classList.add("fade");

  toggleButtons();
}

function nextProduct() {
  index = (index + 1) % filtered.length;
  showProduct();
}

function prevProduct() {
  index = (index - 1 + filtered.length) % filtered.length;
  showProduct();
}

function filterProducts(type) {
  if (type === "cheap") filtered = products.filter(p => p.price < 50);
  else if (type === "expensive") filtered = products.filter(p => p.price >= 50);
  else filtered = [...products];

  index = 0;

  setTimeout(showProduct, 50);
}

showProduct();