// ===== script.js : makes the AmazeClone shopping site interactive =====

// 1. Take the elements we need from the HTML page
const cartCount   = document.getElementById("cart-count");
const searchForm  = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const noResult    = document.getElementById("no-result");
const heroTitle   = document.getElementById("hero-title");
const heroText    = document.getElementById("hero-text");
const products    = document.querySelectorAll(".product");
const addButtons  = document.querySelectorAll(".product button");

let count = 0;   // total items in the cart

// 2. ADD TO CART - runs when an "Add to Cart" button is clicked
addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    count = count + 1;               // increase the number by 1
    cartCount.textContent = count;   // show it on the cart icon
    button.textContent = "Added!";   // change the button text

    setTimeout(function () {         // after 1 second
      button.textContent = "Add to Cart";   // bring the old text back
    }, 1000);
  });
});

// 3. SEARCH - shows only those products which match the typed word
function searchProducts() {
  const word = searchInput.value.toLowerCase().trim();
  let found = 0;

  products.forEach(function (product) {
    const title = product.querySelector(".title").textContent.toLowerCase();

    if (title.includes(word)) {
      product.classList.remove("hidden");   // show product
      found = found + 1;
    } else {
      product.classList.add("hidden");      // hide product
    }
  });

  if (found === 0) {
    noResult.classList.remove("hidden");    // show "No product found"
  } else {
    noResult.classList.add("hidden");
  }
}

searchInput.addEventListener("input", searchProducts);   // runs on every typed letter
searchForm.addEventListener("submit", function (event) {
  event.preventDefault();    // stop the page from reloading
  searchProducts();
});

// 4. HERO BANNER - text changes automatically every 3 seconds
const slides = [
  { title: "Mega Festive Sale",  text: "Up to 70% off on top brands." },
  { title: "Mobiles & Electronics",  text: "Latest phones from Rs. 6,999." },
  { title: "Fashion Sale",           text: "Minimum 50% off on clothes and shoes." }
];
let slideNo = 0;

setInterval(function () {
  slideNo = slideNo + 1;
  if (slideNo === slides.length) {
    slideNo = 0;                 // go back to the first slide
  }
  heroTitle.textContent = slides[slideNo].title;
  heroText.textContent  = slides[slideNo].text;
}, 3000);

// 5. BACK TO TOP - scroll smoothly to the top of the page
document.querySelector(".back-top").addEventListener("click", function (event) {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
