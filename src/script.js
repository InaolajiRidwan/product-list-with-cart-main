import { desserts } from "./data/db.js";
let contEl = document.querySelector("#container");
let cart = [];

function getImage(item) {
  if (window.innerWidth >= 1024) {
    return item.image_desktop;
  } else if (window.innerWidth >= 768) {
    return item.image_tablet;
  } else {
    return item.image_mobile;
  }
}

function handleDesserts() {
  if (desserts.length === 0) {
    let pEl = document.createElement("p");
    pEl.textContent = "No desserts available";
    contEl.innerHTML = `
    <div class="flex items-center justify-center h-screen flex-col"> <p class="text-rose-900 text-4xl"> No desserts available</p></div>   
    `;
  }

  contEl.innerHTML = `
  <div class="mb-4">
    <h1 class="mb-4 text-4xl font-extrabold text-rose-950">Desserts</h1>

    <div class="grid grid-cols-1 md:grid-cols-[1fr_270px] gap-5">

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        ${desserts
          .map((item) => {
            return `
            <div>
              <div class="relative mb-8">
                <img
                data-image-id="${item.id}"
                  src="${getImage(item)}"
                  alt="${item.name}"
                  class="w-full rounded-lg"
                />

                <button data-id=${item.id}  class="add-to-cart absolute bg-white border border-rose-950 rounded-full top-full left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center gap-2 px-6 py-3 whitespace-nowrap cursor-pointer">
                  <img src="../assets/images/icon-add-to-cart.svg" alt="" />
                  <span class="text-rose-950 font-semibold text-sm">
                    Add to cart
                  </span>
                </button>
              </div>

              <p class="text-rose-950/50 text-sm" >${item.category}</p>
              <h3 class="font-semibold text-rose-950">${item.name}</h3>
              <p class="text-red-600 font-semibold">$${item.price.toFixed(2)}</p>
            </div>
          `;
          })
          .join("")}

      </div>

   <div class="bg-white rounded-lg p-4 h-fit sticky top-5 self-start">
 
<div>
  <h2 class="text-red-600 font-bold text-lg">
    Your Cart (<span id="cart-count">0</span>)
  </h2>

  <div id="cart-items">
    ${
      cart.length === 0
        ? `
          <div class="flex flex-col items-center justify-center py-6">
            <img src="../assets/images/illustration-empty-cart.svg" alt="Empty cart" />
            <p class="text-rose-950/60 text-sm mt-4">
              Your added items will appear here
            </p>
          </div>
        `
        : ""
    }
  </div>
</div>

    </div>
  </div>
`;
}

handleDesserts();

contEl.addEventListener("click", (e) => {
  const button = e.target.closest(".add-to-cart");

  if (button) {
    const productId = button.dataset.id;
    const product = desserts.find((item) => item.id == productId);

    const productImage = contEl.querySelector(`[data-image-id="${productId}"]`);

    productImage.classList.add("border-2", "border-rose-700");

    cart.push({ ...product, quantity: 1 });

    button.outerHTML = `
      <div data-id="${productId}" class="quantity-selector absolute bg-rose-700 rounded-full top-full left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-between gap-6 px-4 py-3 text-white">
       <button class="decrease-quantity cursor-pointer border border-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-white hover:text-rose-700 transition-colors">
  -
</button>
        <span class="quantity">1</span>
        <button class="increase-quantity cursor-pointer border border-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-white hover:text-rose-700 transition-colors">+</button>
      </div>
    `;

    renderCart();
    return;
  }

  const quantitySelector = e.target.closest(".quantity-selector");

  if (!quantitySelector) return;

  const productId = quantitySelector.dataset.id;

  const cartItem = cart.find((item) => item.id == productId);

  if (!cartItem) return;

  if (e.target.closest(".increase-quantity")) {
    cartItem.quantity++;
  }

  if (e.target.closest(".decrease-quantity")) {
    cartItem.quantity--;
  }

  if (cartItem.quantity === 0) {
    cart = cart.filter((item) => item.id != productId);
    const productImage = contEl.querySelector(`[data-image-id="${productId}"]`);

    productImage.classList.remove("border-2", "border-rose-700");

    quantitySelector.outerHTML = `
      <button
        data-id="${productId}"
        class="add-to-cart absolute bg-white border border-rose-950 rounded-full top-full left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center gap-2 px-6 py-3 whitespace-nowrap"
      >
        <img src="../assets/images/icon-add-to-cart.svg" alt="" />
        <span class="text-rose-950 font-semibold text-sm">
          Add to cart
        </span>
      </button>
    `;

    renderCart();
    return;
  }

  quantitySelector.querySelector(".quantity").textContent = cartItem.quantity;

  renderCart();
});

const cartEl = document.querySelector("#cart-items");

cartEl.addEventListener("click", (e) => {
  const button = e.target.closest(".remove-item");

  if (!button) return;

  const productId = button.dataset.id;

  cart = cart.filter((item) => item.id != productId);

  const quantitySelector = contEl.querySelector(
    `.quantity-selector[data-id="${productId}"]`,
  );

  const productImage = contEl.querySelector(`[data-image-id="${productId}"]`);

  productImage.classList.remove("border-2", "border-rose-700");

  quantitySelector.outerHTML = `
    <button
      data-id="${productId}"
      class="add-to-cart absolute bg-white border border-rose-950 rounded-full top-full left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center gap-2 px-6 py-3 whitespace-nowrap"
    >
      <img src="../assets/images/icon-add-to-cart.svg" alt="" />
      <span class="text-rose-950 font-semibold text-sm">
        Add to cart
      </span>
    </button>
  `;

  renderCart();
});

function renderCart() {
  const cartEl = document.querySelector("#cart-items");
  const cartCount = document.querySelector("#cart-count");
  cartCount.textContent = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  if (cart.length === 0) {
    cartEl.innerHTML = `
      <div class="flex flex-col items-center justify-center py-6">
        <img src="../assets/images/illustration-empty-cart.svg" alt="Empty cart" />
        <p class="text-rose-950/60 text-sm mt-4">
          Your added items will appear here
        </p>
      </div>
    `;
    return;
  }

  const orderTotal = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  cartEl.innerHTML = `
  <div>
 ${cart
   .map(
     (item) => `
     <div>
        <div class="border-b border-rose-100 py-3 flex justify-between items-center mb-2">
            <div>
                <h3 class="font-semibold text-rose-950">${item.name}</h3>
                <p class="text-sm text-rose-600">
                ${item.quantity}x
                <span class="text-Rose-900"> @ $${item.price.toFixed(2)}  = $${(item.price * item.quantity).toFixed(2)}</span>
                
               
                </p>
            </div>
            <button data-id="${item.id}" class="remove-item border border-rose-900 p-1 rounded-full cursor-pointer">
                <img src="../assets/images/icon-remove-item.svg" alt="remove item icon" />
             </button>
        </div>
        <div class="flex  mb-2 justify-between items-center">
            <p class="text-sm text-green-950">Order Total</p>
            <p class="font-bold text-rose-950">
             $${orderTotal.toFixed(2)}      
            </p>
        </div>

        <div class="bg-rose-100 rounded-lg flex justify-center items-center gap-2 p-4">
  <img src="../assets/images/icon-carbon-neutral.svg" alt="" />
  <span class="text-xs text-rose-950">
    This is a <strong>carbon-neutral</strong> delivery
  </span>
</div>
      
     
     </div> 
 
  `,
   )
   .join("")}
<button class="confirm-order  w-full bg-rose-700 hover:bg-rose-800 text-white font-semibold rounded-full py-3 transition-colors mt-4 cursor-pointer">
  Confirm Order
</button>
  </div>
 
  
  
  `;
}

renderCart();

cartEl.addEventListener("click", (e) => {
  const button = e.target.closest(".confirm-order");

  if (!button) return;

  const orderTotal = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const modal = document.querySelector("#order-modal");
  const modalItems = document.querySelector("#modal-items");
  const modalTotal = document.querySelector("#modal-total");

  modalItems.innerHTML = cart
    .map(
      (item) => `
        <div class="flex justify-between items-center border-b border-rose-100 py-4">
        <div class="flex gap-2">
          <img src=${getImage(item)} alt=${item.name} class="w-12 h-12 rounded-lg" />
           <div>
            <h3 class="font-semibold text-Rose-900">${item.name}</h3>
            <p class="text-sm text-Red">
              ${item.quantity}x <span class="text-Rose-900">@ $${item.price.toFixed(2)}</span>
            </p>
          </div>
        </div>
          <p class="font-semibold text-Rose-900">
            $${(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
      `,
    )
    .join("");

  modalTotal.textContent = `$${orderTotal.toFixed(2)}`;

  modal.classList.remove("hidden");
});

const modal = document.querySelector("#order-modal");

modal.addEventListener("click", (e) => {
  if (e.target.id === "close-modal") {
    cart = [];

    contEl.querySelectorAll(".quantity-selector").forEach((selector) => {
      const productId = selector.dataset.id;

      selector.outerHTML = `
        <button data-id="${productId}" class="add-to-cart absolute bg-white border border-rose-950 rounded-full top-full left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center gap-2 px-6 py-3 whitespace-nowrap">
          <img src="../assets/images/icon-add-to-cart.svg" alt="" />
          <span class="text-rose-950 font-semibold text-sm">
            Add to cart
          </span>
        </button>
      `;
    });

    contEl.querySelectorAll("[data-image-id]").forEach((image) => {
      image.classList.remove("border-2", "border-rose-700");
    });

    renderCart();

    modal.classList.add("hidden");
  }
});
