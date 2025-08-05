const products = [
  {
    id: 1,
    title: "Tie-Dye Lounge Set",
    price: 150,
    image: "./Photos/photo-1432149877166-f75d49000351.jpg",
  },
  {
    id: 2,
    title: "Sunburst Tracksuit",
    price: 150,
    image: "./Photos/photo-1515886657613-9f3515b0c78f.jpg",
  },
  {
    id: 3,
    title: "Retro Red Streetwear",
    price: 150,
    image: "./Photos/photo-1529139574466-a303027c1d8b.jpg",
  },
  {
    id: 4,
    title: "Urban Sportswear Combo",
    price: 150,
    image: "./Photos/photo-1588117260148-b47818741c74.jpg",
  },
  {
    id: 5,
    title: "Oversized Knit & Coat",
    price: 150,
    image: "./Photos/photo-1608748010899-18f300247112.jpg",
  },
  {
    id: 6,
    title: "Chic Monochrome Blazer",
    price: 150,
    image: "./Photos/photo-1632149877166-f75d49000351.jpg",
  },
];


let selectedItems = [];
const DISCOUNT_PERCENTAGE = 30;


const productsGrid = document.getElementById("productsGrid");
const selectedItemsList = document.getElementById("selectedItemsList");
const progressFill = document.getElementById("progressFill");
const discountRow = document.getElementById("discountRow");
const discountAmount = document.getElementById("discountAmount");
const subtotalAmount = document.getElementById("subtotalAmount");
const addToCartBtn = document.getElementById("addToCartBtn");


function init() {
  renderProducts();
  updateUI();
}


function renderProducts() {
  productsGrid.innerHTML = products
    .map((product) => {
      const isAdded = selectedItems.some((item) => item.id === product.id);
      return `
            <div class="product-card" data-id="${product.id}">
                <img src="${product.image}" alt="${
        product.title
      }" class="product-image">
                <div class="product-info">
                    <h4 class="product-title">${product.title}</h4>
                    <div class="product-price">$${product.price.toFixed(
                      2
                    )}</div>
                    <button class="product-btn ${
                      isAdded ? "added" : ""
                    }" onclick="toggleProduct(${product.id})">
    <span class="btn-text">
        ${isAdded ? "Added to Bundle" : "Add to Bundle"}
    </span>
    <span class="btn-icon">
        ${
          isAdded
            ? `
            <svg class="check-icon" viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `
            : `
            <svg class="plus-icon" viewBox="0 0 24 24" fill="none">
                <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `
        }
    </span>
</button>

                </div>
            </div>
        `;
    })
    .join("");
}


function toggleProduct(productId) {
  const product = products.find((p) => p.id === productId);
  const existingIndex = selectedItems.findIndex(
    (item) => item.id === productId
  );

  if (existingIndex > -1) {
    selectedItems.splice(existingIndex, 1);
  } else {
    selectedItems.push({ ...product, quantity: 1 });
  }

  renderProducts();
  updateUI();
}


function updateQuantity(productId, change) {
  const item = selectedItems.find((item) => item.id === productId);
  if (item) {
    item.quantity = Math.max(1, item.quantity + change);
    updateUI();
  }
}


function removeItem(productId) {
  selectedItems = selectedItems.filter((item) => item.id !== productId);
  renderProducts();
  updateUI();
}


function updateUI() {
  updateSelectedItemsList();
  updateProgress();
  updatePricing();
  updateCTAButton();
}


function updateSelectedItemsList() {
  if (selectedItems.length === 0) {
    selectedItemsList.innerHTML = `
            <div style="text-align: center; color: #999; padding: 40px 0; font-size: 14px;">
                No items selected
            </div>
        `;
    return;
  }

  selectedItemsList.innerHTML = selectedItems
    .map(
      (item) => `
    <div class="selected-item" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 15px;">
        <img src="${item.image}" alt="${
        item.title
      }" class="selected-item-image" style="width: 80px; height: 100px; object-fit: cover; ">

        <div class="selected-item-info" style="flex: 1; padding-left: 15px;">
            <div class="selected-item-title" style="font-weight: 500; font-size: 16px;">${
              item.title
            }</div>
            <div class="selected-item-price" style="color: #777; margin-top: 4px;">$${item.price.toFixed(
              2
            )}</div>

            <div class="selected-item-controls" style="margin-top: 10px; display: flex; align-items: center; background: #f7f7f7; padding: 6px 10px; border-radius: 6px; width: fit-content;">
                <button class="quantity-btn" onclick="updateQuantity(${
                  item.id
                }, -1)" style="border: none; background: none; font-size: 16px; padding: 4px 10px;">−</button>
                <span class="quantity-display" style="margin: 0 10px;">${
                  item.quantity
                }</span>
                <button class="quantity-btn" onclick="updateQuantity(${
                  item.id
                }, 1)" style="border: none; background: none; font-size: 16px; padding: 4px 10px;">+</button>
            </div>
        </div>

        <button class="remove-btn" onclick="removeItem(${
          item.id
        })" title="Remove item" style="background: none; border: none; margin-left: 10px;">
         <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 6h18M8 6V4h8v2m1 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14zM10 11v6M14 11v6"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
        </button>
    </div>
`
    )
    .join("");
}


function updateProgress() {
  const totalItems = selectedItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const progressPercentage = Math.min((totalItems / 3) * 100, 100); // Keep visual progress
  progressFill.style.width = `${progressPercentage}%`;
}

function updatePricing() {
  const totalItems = selectedItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const subtotal = selectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const hasDiscount = totalItems > 0;
  const discount = hasDiscount ? (subtotal * DISCOUNT_PERCENTAGE) / 100 : 0;
  const finalTotal = subtotal - discount;

  discountRow.style.display = "flex";
  discountAmount.textContent = hasDiscount
    ? `- $${discount.toFixed(2)} (${DISCOUNT_PERCENTAGE}%)`
    : `- $0.00`;

  subtotalAmount.textContent = `$${finalTotal.toFixed(2)}`;
}


function updateCTAButton() {
  const totalItems = selectedItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  if (totalItems > 0) {
    addToCartBtn.disabled = false;
    addToCartBtn.innerHTML = `
            <span>Add ${totalItems} Item${
      totalItems === 1 ? "" : "s"
    } to Cart</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;
  } else {
    addToCartBtn.disabled = true;
    addToCartBtn.innerHTML = `
            <span>Select Items to Add</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;
  }
}


addToCartBtn.addEventListener("click", function () {
  const totalItems = selectedItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  if (totalItems > 0) {
    alert(
      `Bundle added to cart! ${totalItems} item${
        totalItems === 1 ? "" : "s"
      } with 30% discount applied.`
    );
    console.log("Bundle items:", selectedItems);
  }
});

init();
