// Бокове меню
const menuToggle = document.getElementById("menu-toggle");
const dropdownMenu = document.getElementById("dropdown-menu");
const closeMenuBtn = document.getElementById("close-menu");

function openMenu() {
  if (dropdownMenu) {
    dropdownMenu.classList.add("active");
  }
  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", "true");
  }
}

function closeMenu() {
  if (dropdownMenu) {
    dropdownMenu.classList.remove("active");
  }
  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", "false");
  }
}

if (menuToggle && dropdownMenu) {
  menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    if (dropdownMenu.classList.contains("active")) {
      closeMenu();
    } else {
      openMenu();
    }
  });
}

if (closeMenuBtn) {
  closeMenuBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    closeMenu();
  });
}

document.addEventListener("click", (event) => {
  if (
    dropdownMenu &&
    dropdownMenu.classList.contains("active") &&
    !dropdownMenu.contains(event.target) &&
    event.target !== menuToggle
  ) {
    closeMenu();
  }
});

// Переходи по категоріях, логотипу та боковому меню
const navigation = {
  "#hats": "../Шапки/index.html",
  "#coats": "../Куртки/index.html",
  "#hoodies": "../Худі/index.html",
  "#longsleevs": "../Лонгсліви/index.html",
  "#tshorts": "../Футболки/index.html",
  "#trousers": "../Штани/index.html",
  "#shorts": "../Шорти/index.html",
  "#boots": "../Взуття/index.html",
  "#accessories": "../Аксесуари/index.html",
  "#bags": "../Сумки/index.html",
  "#home": "../Головна/index.html",
  "#contacts": "../nav.Контакти/index.html",
  "#returns": "../nav.Повернення/index.html",
  "#payment": "../nav.Оплата/index.html",
  "#about": "../nav.Про нас/index.html"
};

document.querySelectorAll(".nav-bar a, .logo-container a, .side-menu-list a").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (navigation[href]) {
      event.preventDefault();
      closeMenu();
      window.location.href = navigation[href];
    }
  });
});

// Зміна акційних повідомлень у верхньому рядку
const promoMessages = [
  "при замовленні від 2000 грн безкоштовна доставка",
  "нові дропи щотижня — стрітвір, гранж та y2k",
  "обмін та повернення протягом 14 днів"
];

const promoTicker = document.getElementById("promo-ticker");

if (promoTicker) {
  let promoIndex = 0;

  setInterval(() => {
    promoTicker.classList.add("is-changing");

    setTimeout(() => {
      promoIndex = (promoIndex + 1) % promoMessages.length;
      promoTicker.textContent = promoMessages[promoIndex];
      promoTicker.classList.remove("is-changing");
    }, 350);
  }, 3800);
}

// Підбір розмірів залежно від категорії / назви товару
function getSizesForProduct(name = "", category = "") {
  const text = `${name} ${category}`.toLowerCase();

  if (text.includes("взуття") || text.includes("кросівки") || text.includes("ботинки")) {
    return ["37", "38", "39", "40", "41", "42"];
  }

  if (
    text.includes("аксесуар") ||
    text.includes("ремінь") ||
    text.includes("підвіска") ||
    text.includes("заколок") ||
    text.includes("окуляри") ||
    text.includes("dragon eye") ||
    text.includes("сумка") ||
    text.includes("шапка") ||
    text.includes("навушники")
  ) {
    return ["One Size"];
  }

  return ["S", "M", "L", "XL"];
}

// Кошик покупок
const CART_STORAGE_KEY = "akuma_cart_items_v1";
const FREE_SHIPPING_THRESHOLD = 2000;

const openCartBtn = document.getElementById("open-cart-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartItemsContainer = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalPriceEl = document.getElementById("cart-total-price");
const cartShippingInfoEl = document.getElementById("cart-shipping-info");
const checkoutBtn = document.getElementById("checkout-btn");
const checkoutForm = document.getElementById("checkout-form");
const cancelCheckoutBtn = document.getElementById("cancel-checkout-btn");
const orderNameInput = document.getElementById("order-name");
const orderPhoneInput = document.getElementById("order-phone");
const orderPostSelect = document.getElementById("order-post");
const orderDeliveryInput = document.getElementById("order-delivery");
const orderPaymentSelect = document.getElementById("order-payment");
const orderNoteInput = document.getElementById("order-note");
const clearCartBtn = document.getElementById("clear-cart-btn");
const cartStatusEl = document.getElementById("cart-status");
const cartToastEl = document.getElementById("cart-toast");

let cart = loadCartFromStorage();
let toastTimeoutId = null;

function parsePrice(priceText) {
  if (!priceText) return 0;
  const normalized = priceText.replace(/\s+/g, "").replace(",", ".");
  const match = normalized.match(/(\d+(?:\.\d+)?)/);
  return match ? parseFloat(match[1]) : 0;
}

function formatPrice(amount) {
  return `${amount.toFixed(2).replace(".", ",")} UAH`;
}

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (err) {
    // Ігноруємо помилку сховища, якщо воно недоступне
  }
}

function showToast(message) {
  if (!cartToastEl) return;
  cartToastEl.textContent = message;
  cartToastEl.classList.add("show");

  if (toastTimeoutId) {
    clearTimeout(toastTimeoutId);
  }
  toastTimeoutId = setTimeout(() => {
    cartToastEl.classList.remove("show");
  }, 2200);
}

function hideCheckoutForm() {
  if (checkoutForm) {
    checkoutForm.hidden = true;
    checkoutForm.reset();
  }
  if (checkoutBtn) {
    checkoutBtn.hidden = false;
  }
}

function openCart() {
  if (typeof closeFavDrawer === "function") {
    closeFavDrawer();
  }
  if (cartDrawer) cartDrawer.classList.add("active");
  if (cartBackdrop) cartBackdrop.classList.add("active");
  if (cartStatusEl) cartStatusEl.textContent = "";
}

function closeCart() {
  if (cartDrawer) cartDrawer.classList.remove("active");
  if (cartBackdrop) cartBackdrop.classList.remove("active");
  hideCheckoutForm();
}

function addToCart(product) {
  const size = product.size;
  if (!size) return;

  const existing = cart.find((item) => item.name === product.name && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      name: product.name,
      price: Number(product.price) || 0,
      image: product.image || "",
      size,
      qty: 1
    });
  }
  saveCartToStorage();
  renderCart();
  showToast(`Додано (${size}): ${product.name}`);
}

function changeItemQty(index, delta) {
  const item = cart[index];
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart.splice(index, 1);
  }
  saveCartToStorage();
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCartToStorage();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCartToStorage();
  hideCheckoutForm();
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalSum = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cartCountEl) {
    cartCountEl.textContent = String(totalQty);
  }

  if (cartTotalPriceEl) {
    cartTotalPriceEl.textContent = formatPrice(totalSum);
  }

  if (cartShippingInfoEl) {
    if (totalSum >= FREE_SHIPPING_THRESHOLD) {
      cartShippingInfoEl.textContent = "Ура! Безкоштовна доставка по Україні доступна";
    } else {
      const left = Math.ceil(FREE_SHIPPING_THRESHOLD - totalSum);
      cartShippingInfoEl.textContent = `До безкоштовної доставки від 2000 грн залишилось ${left} грн`;
    }
  }

  if (cart.length === 0) {
    hideCheckoutForm();
  }

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<div class="cart-empty">Кошик поки порожній.<br>Обери розмір на сторінці товару, щоб додати річ.</div>`;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item, index) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div style="font-size:12px;color:#d4ccff;">Розмір: ${item.size}</div>
          <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
          <div class="cart-qty-controls">
            <button type="button" class="cart-qty-btn" data-action="dec" data-index="${index}" aria-label="Зменшити кількість">−</button>
            <span class="cart-qty-value">${item.qty}</span>
            <button type="button" class="cart-qty-btn" data-action="inc" data-index="${index}" aria-label="Збільшити кількість">+</button>
          </div>
        </div>
        <button type="button" class="cart-remove-btn" data-action="remove" data-index="${index}" title="Видалити" aria-label="Видалити товар">✕</button>
      </div>
    `
    )
    .join("");
}

// Модальне вікно вибору розміру при переносі з «Обраного» в кошик
function openFavSizeModal({ product, onConfirmSize, queueIndex = null, queueTotal = null }) {
  const existingModal = document.getElementById("fav-size-picker-modal");
  if (existingModal) existingModal.remove();

  const sizes = getSizesForProduct(product.name, product.category);
  let selectedSize = null;

  const modal = document.createElement("div");
  modal.id = "fav-size-picker-modal";
  modal.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(17, 17, 17, 0.62);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1600;
    padding: 16px;
  `;

  const stepText =
    queueIndex !== null && queueTotal !== null
      ? `<div style="font-size:12px;font-weight:700;color:#7b61cf;">Товар ${queueIndex + 1} з ${queueTotal}</div>`
      : "";

  const sizeButtons = sizes
    .map(
      (s) => `
      <button type="button" class="fav-pick-size-btn" data-size="${s}" style="
        padding: 8px 14px;
        border: 2px solid #111111;
        border-radius: 8px;
        background: #ffffff;
        color: #111111;
        font-weight: 700;
        font-size: 13px;
        cursor: pointer;
      ">${s}</button>
    `
    )
    .join("");

  modal.innerHTML = `
    <div style="
      background: #ffffff;
      color: #111111;
      border: 2.5px solid #111111;
      box-shadow: 6px 6px 0px #7b61cf;
      border-radius: 12px;
      padding: 22px 24px;
      max-width: 390px;
      width: 100%;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 14px;
    ">
      ${stepText}
      <div style="font-size: 18px; font-weight: 800; color: #111111;">
        Оберіть розмір товару
      </div>
      <div style="display:flex;align-items:center;gap:12px;text-align:left;background:#faf9ff;border:1.5px solid #111111;border-radius:10px;padding:10px;">
        ${product.image ? `<img src="${product.image}" alt="${product.name}" style="width:52px;height:52px;object-fit:cover;border-radius:8px;border:1.5px solid #111111;">` : ""}
        <div>
          <div style="font-size:14px;font-weight:800;">${product.name}</div>
          <div style="font-size:13px;color:#555555;">${formatPrice(product.price)}</div>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">
        ${sizeButtons}
      </div>
      <div id="fav-pick-size-error" style="min-height:18px;font-size:12.5px;font-weight:700;color:#c62828;"></div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
        <button type="button" id="fav-confirm-size-btn" style="
          background: #7b61cf;
          color: #ffffff;
          border: 2px solid #111111;
          font-weight: 700;
          font-size: 13px;
          padding: 10px 16px;
          border-radius: 8px;
          cursor: pointer;
          text-transform: uppercase;
        ">Додати в кошик</button>
        <button type="button" id="fav-cancel-size-btn" style="
          background: #f4f4f4;
          color: #111111;
          border: 1.5px solid #cccccc;
          font-weight: 700;
          font-size: 13px;
          padding: 10px 14px;
          border-radius: 8px;
          cursor: pointer;
        ">Скасувати</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const errorEl = modal.querySelector("#fav-pick-size-error");
  const sizeBtns = Array.from(modal.querySelectorAll(".fav-pick-size-btn"));

  sizeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedSize = btn.dataset.size;
      sizeBtns.forEach((b) => {
        const active = b === btn;
        b.style.background = active ? "#7b61cf" : "#ffffff";
        b.style.color = active ? "#ffffff" : "#111111";
      });
      if (errorEl) errorEl.textContent = "";
    });
  });

  modal.querySelector("#fav-confirm-size-btn")?.addEventListener("click", () => {
    if (!selectedSize) {
      if (errorEl) errorEl.textContent = "Спочатку оберіть розмір!";
      return;
    }
    modal.remove();
    if (typeof onConfirmSize === "function") {
      onConfirmSize(selectedSize);
    }
  });

  modal.querySelector("#fav-cancel-size-btn")?.addEventListener("click", () => {
    modal.remove();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.remove();
  });
}

// Вікно-підказка "Спочатку оберіть розмір" при кліку на іконку кошика на картці
function showSelectSizeModal(productName) {
  const existingModal = document.getElementById("size-required-modal");
  if (existingModal) existingModal.remove();

  const modal = document.createElement("div");
  modal.id = "size-required-modal";
  modal.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(17, 17, 17, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1200;
    padding: 16px;
  `;

  const safeUrl = `../cat.Товари/index.html?name=${encodeURIComponent(productName)}`;

  modal.innerHTML = `
    <div style="
      background: #ffffff;
      color: #111111;
      border: 2.5px solid #111111;
      box-shadow: 6px 6px 0px #7b61cf;
      border-radius: 12px;
      padding: 22px 24px;
      max-width: 360px;
      width: 100%;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 14px;
    ">
      <div style="font-size: 18px; font-weight: 800; color: #111111;">
        Спочатку оберіть розмір
      </div>
      <div style="font-size: 13px; color: #444444; line-height: 1.45;">
        Щоб додати «<strong>${productName}</strong>» до кошика, перейдіть на сторінку товару та виберіть потрібний розмір.
      </div>
      <div style="display: flex; gap: 10px; justify-content: center; margin-top: 4px;">
        <a href="${safeUrl}" style="
          text-decoration: none;
          background: #7b61cf;
          color: #ffffff;
          font-weight: 700;
          font-size: 13px;
          padding: 10px 16px;
          border-radius: 8px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        ">Обрати розмір</a>
        <button type="button" id="close-size-modal-btn" style="
          background: #f4f4f4;
          color: #111111;
          border: 1.5px solid #cccccc;
          font-weight: 700;
          font-size: 13px;
          padding: 10px 14px;
          border-radius: 8px;
          cursor: pointer;
        ">Закрити</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  document.getElementById("close-size-modal-btn")?.addEventListener("click", () => {
    modal.remove();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.remove();
  });
}

document.querySelectorAll(".add-to-basket").forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    const card = btn.closest(".product-card");
    const name = card?.querySelector(".product-name")?.textContent.trim() || "Товар AKUMA";
    showSelectSizeModal(name);
  });
});

if (cartItemsContainer) {
  cartItemsContainer.addEventListener("click", (event) => {
    const target = event.target.closest("button[data-action]");
    if (!target) return;

    const action = target.getAttribute("data-action");
    const index = Number(target.getAttribute("data-index"));

    if (action === "inc") changeItemQty(index, 1);
    if (action === "dec") changeItemQty(index, -1);
    if (action === "remove") removeItem(index);
  });
}

if (openCartBtn) {
  openCartBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    openCart();
  });
}

if (closeCartBtn) {
  closeCartBtn.addEventListener("click", closeCart);
}

if (cartBackdrop) {
  cartBackdrop.addEventListener("click", closeCart);
}

if (clearCartBtn) {
  clearCartBtn.addEventListener("click", () => {
    clearCart();
    if (cartStatusEl) cartStatusEl.textContent = "Кошик очищено.";
  });
}

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      if (cartStatusEl) cartStatusEl.textContent = "Спочатку додай хоча б один товар у кошик.";
      return;
    }
    if (cartStatusEl) cartStatusEl.textContent = "";
    if (checkoutForm) checkoutForm.hidden = false;
    checkoutBtn.hidden = true;
    if (orderNameInput) orderNameInput.focus();
  });
}

if (cancelCheckoutBtn) {
  cancelCheckoutBtn.addEventListener("click", () => {
    hideCheckoutForm();
    if (cartStatusEl) cartStatusEl.textContent = "";
  });
}

if (checkoutForm) {
  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (cart.length === 0) {
      if (cartStatusEl) cartStatusEl.textContent = "Спочатку додай хоча б один товар у кошик.";
      return;
    }

    const customerName = orderNameInput ? orderNameInput.value.trim() : "";
    const customerPhone = orderPhoneInput ? orderPhoneInput.value.trim() : "";
    const postService = orderPostSelect ? orderPostSelect.value : "Нова пошта";
    const customerDelivery = orderDeliveryInput ? orderDeliveryInput.value.trim() : "";
    const paymentMethod = orderPaymentSelect ? orderPaymentSelect.value : "При отриманні";
    const customerNote = orderNoteInput ? orderNoteInput.value.trim() : "";

    if (!customerName || !customerPhone || !customerDelivery) {
      if (cartStatusEl) {
        cartStatusEl.textContent = "Будь ласка, заповни ім’я, телефон і адресу доставки.";
      }
      return;
    }

    const totalSum = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const notePart = customerNote ? ` | Примітка: ${customerNote}` : "";

    if (cartStatusEl) {
      cartStatusEl.textContent = `Дякуємо, ${customerName}! Замовлення на суму ${formatPrice(totalSum)} оформлено. Доставка: ${postService} (${customerDelivery}), оплата: ${paymentMethod}, тел.: ${customerPhone}${notePart}.`;
    }

    clearCart();
    showToast("Замовлення успішно оформлено 💜");
  });
}

renderCart();

// Вподобайки (Обране)
const FAV_STORAGE_KEY = "akuma_favorites_v1";

function getFavDrawerEl() {
  return (
    document.getElementById("fav-drawer") ||
    document.getElementById("favorites-drawer") ||
    document.getElementById("fav-modal") ||
    document.getElementById("favorites-modal") ||
    document.querySelector(".fav-drawer, .favorites-drawer, [data-fav-drawer]")
  );
}

function getFavBackdropEl() {
  return (
    document.getElementById("fav-backdrop") ||
    document.getElementById("favorites-backdrop") ||
    document.querySelector(".fav-backdrop, .favorites-backdrop")
  );
}

function getFavOpenTriggers() {
  return Array.from(
    document.querySelectorAll(
      '#open-fav-btn, #open-favorites-btn, #fav-toggle, #favorites-toggle, [data-open-fav], [data-action="open-fav"], .open-fav-btn, .fav-open-btn'
    )
  );
}

function getFavCloseTriggers() {
  return Array.from(
    document.querySelectorAll(
      '#close-fav-btn, #close-favorites-btn, [data-close-fav], [data-action="close-fav"], .close-fav-btn, .fav-close-btn'
    )
  );
}

const favItemsContainer =
  document.getElementById("fav-items") ||
  document.getElementById("favorites-items") ||
  document.querySelector(".fav-items, .favorites-items");
const favCountBadge =
  document.getElementById("fav-count") ||
  document.getElementById("favorites-count") ||
  document.querySelector(".fav-count, .favorites-count");
const clearFavBtn =
  document.getElementById("clear-fav-btn") ||
  document.getElementById("clear-favorites-btn") ||
  document.querySelector(".clear-fav-btn, .fav-clear-btn");
const moveAllToCartBtn =
  document.getElementById("fav-move-all-btn") ||
  document.getElementById("favorites-move-all-btn") ||
  document.querySelector(".fav-move-all-btn, .move-all-fav-btn");

let favorites = loadFavoritesFromStorage();

function loadFavoritesFromStorage() {
  try {
    const raw = localStorage.getItem(FAV_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function saveFavoritesToStorage() {
  try {
    localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favorites));
  } catch (err) {
    // Ігноруємо помилку сховища, якщо воно недоступне
  }
}

function openFavDrawer() {
  closeCart();
  closeMenu();

  const drawer = getFavDrawerEl();
  const backdrop = getFavBackdropEl();

  if (drawer) {
    drawer.hidden = false;
    drawer.removeAttribute("hidden");
    drawer.setAttribute("aria-hidden", "false");
    drawer.classList.add("active", "open", "is-open", "show");
    if (drawer.style.display === "none") {
      drawer.style.display = "";
    }
    if (getComputedStyle(drawer).display === "none") {
      drawer.style.display = "flex";
    }
    drawer.style.visibility = "visible";
    drawer.style.opacity = "1";
  }

  if (backdrop) {
    backdrop.hidden = false;
    backdrop.removeAttribute("hidden");
    backdrop.setAttribute("aria-hidden", "false");
    backdrop.classList.add("active", "open", "is-open", "show");
    if (backdrop.style.display === "none") {
      backdrop.style.display = "block";
    }
    backdrop.style.visibility = "visible";
    backdrop.style.opacity = "1";
  }

  renderFavorites();
}

function closeFavDrawer() {
  const drawer = getFavDrawerEl();
  const backdrop = getFavBackdropEl();

  if (drawer) {
    drawer.classList.remove("active", "open", "is-open", "show");
    drawer.setAttribute("aria-hidden", "true");
    drawer.style.visibility = "";
    drawer.style.opacity = "";
    if (drawer.style.display === "flex" || drawer.style.display === "block") {
      drawer.style.display = "";
    }
  }

  if (backdrop) {
    backdrop.classList.remove("active", "open", "is-open", "show");
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.style.visibility = "";
    backdrop.style.opacity = "";
    if (backdrop.style.display === "block") {
      backdrop.style.display = "";
    }
  }
}

function syncCardHearts() {
  document.querySelectorAll(".product-card").forEach((card) => {
    const nameEl = card.querySelector(".product-name");
    const favBtn = card.querySelector(".add-to-favorite");
    if (!nameEl || !favBtn) return;

    const name = nameEl.textContent.trim();
    const exists = favorites.some((item) => item.name === name);

    favBtn.textContent = exists ? "♥" : "♡";
    favBtn.classList.toggle("is-liked", exists);
  });
}

function moveFavoritesQueueWithSize(items, index = 0) {
  if (index >= items.length) {
    showToast("Вибрані товари з обраного додано в кошик 🛒");
    return;
  }

  const item = items[index];
  openFavSizeModal({
    product: item,
    queueIndex: items.length > 1 ? index : null,
    queueTotal: items.length > 1 ? items.length : null,
    onConfirmSize: (size) => {
      addToCart({ name: item.name, price: item.price, image: item.image, size });
      moveFavoritesQueueWithSize(items, index + 1);
    }
  });
}

function renderFavorites() {
  const container =
    document.getElementById("fav-items") ||
    document.getElementById("favorites-items") ||
    document.querySelector(".fav-items, .favorites-items") ||
    favItemsContainer;
  const badge =
    document.getElementById("fav-count") ||
    document.getElementById("favorites-count") ||
    document.querySelector(".fav-count, .favorites-count") ||
    favCountBadge;

  if (badge) {
    badge.textContent = String(favorites.length);
  }

  syncCardHearts();

  if (!container) return;

  if (favorites.length === 0) {
    container.innerHTML = `
      <div class="fav-empty">
        Список обраного порожній 🤍<br>
        Натискай на сердечко біля товарів, щоб зберегти їх тут.
      </div>
    `;
    return;
  }

  container.innerHTML = favorites
    .map(
      (item, index) => `
      <div class="fav-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="fav-item-info">
          <div class="fav-item-name">${item.name}</div>
          <div class="fav-item-price">${formatPrice(item.price)}</div>
        </div>
        <div class="fav-item-actions">
          <button type="button" class="fav-item-cart-btn" data-index="${index}" title="Обрати розмір і додати в кошик">🛒 В кошик</button>
          <button type="button" class="fav-item-remove-btn" data-index="${index}" title="Видалити">✕</button>
        </div>
      </div>
    `
    )
    .join("");

  container.querySelectorAll(".fav-item-remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      const removed = favorites[idx];
      favorites.splice(idx, 1);
      saveFavoritesToStorage();
      renderFavorites();
      if (removed) showToast(`Видалено з обраного: ${removed.name}`);
    });
  });

  container.querySelectorAll(".fav-item-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      const item = favorites[idx];
      if (!item) return;

      openFavSizeModal({
        product: item,
        onConfirmSize: (size) => {
          addToCart({ name: item.name, price: item.price, image: item.image, size });
        }
      });
    });
  });
}

document.querySelectorAll(".add-to-favorite").forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    const card = btn.closest(".product-card");
    if (!card) return;

    const name = card.querySelector(".product-name")?.textContent.trim() || "Товар AKUMA";
    const priceText = card.querySelector(".product-price")?.textContent.trim() || "0";
    const price = parsePrice(priceText);
    const image = card.querySelector(".product-image-box img")?.getAttribute("src") || "";

    const existingIndex = favorites.findIndex((item) => item.name === name);

    if (existingIndex !== -1) {
      favorites.splice(existingIndex, 1);
      showToast(`Видалено з обраного: ${name}`);
    } else {
      favorites.push({ name, price, image });
      showToast(`Додано в обране: ${name} 💜`);
    }

    saveFavoritesToStorage();
    renderFavorites();
  });
});

getFavOpenTriggers().forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    openFavDrawer();
  });
});

getFavCloseTriggers().forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    closeFavDrawer();
  });
});

const initialFavBackdrop = getFavBackdropEl();
if (initialFavBackdrop) {
  initialFavBackdrop.addEventListener("click", closeFavDrawer);
}

document.addEventListener("click", (event) => {
  const drawer = getFavDrawerEl();
  if (!drawer) return;

  const isOpen =
    drawer.classList.contains("active") ||
    drawer.classList.contains("open") ||
    drawer.classList.contains("is-open") ||
    drawer.classList.contains("show");

  if (!isOpen) return;

  const clickedTrigger = event.target.closest(
    '#open-fav-btn, #open-favorites-btn, #fav-toggle, #favorites-toggle, [data-open-fav], [data-action="open-fav"], .open-fav-btn, .fav-open-btn, .add-to-favorite'
  );

  if (!drawer.contains(event.target) && !clickedTrigger) {
    closeFavDrawer();
  }
});

if (clearFavBtn) {
  clearFavBtn.addEventListener("click", () => {
    favorites = [];
    saveFavoritesToStorage();
    renderFavorites();
    showToast("Список обраного очищено");
  });
}

if (moveAllToCartBtn) {
  moveAllToCartBtn.addEventListener("click", () => {
    if (favorites.length === 0) return;
    moveFavoritesQueueWithSize([...favorites], 0);
  });
}

// Копіювання номера телефону при кліку на телефон або кнопку «Зателефонувати»
function copyPhoneToClipboard(phoneText) {
  const cleanPhone = (phoneText || "+380 98 123 45 67").trim();

  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    navigator.clipboard
      .writeText(cleanPhone)
      .then(() => {
        showToast(`Номер скопійовано: ${cleanPhone}`);
      })
      .catch(() => {
        fallbackCopyPhone(cleanPhone);
      });
  } else {
    fallbackCopyPhone(cleanPhone);
  }
}

function fallbackCopyPhone(text) {
  const tempInput = document.createElement("input");
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand("copy");
  } catch (err) {
    // Ігноруємо помилку копіювання
  }
  tempInput.remove();
  showToast(`Номер скопійовано: ${text}`);
}

document.querySelectorAll('a[href^="tel:"], .call-btn, [data-copy-phone], .footer-col, .contact-phone').forEach((el) => {
  const rawText = el.textContent || "";
  const isPhoneTarget =
    el.matches('a[href^="tel:"], .call-btn, [data-copy-phone], .contact-phone') ||
    rawText.includes("+380") ||
    rawText.toLowerCase().includes("зателефонувати");

  if (!isPhoneTarget) return;

  el.style.cursor = "pointer";
  el.addEventListener("click", (event) => {
    const match = rawText.match(/\+?380[\s\d()-]{7,}/);
    const hrefPhone = el.getAttribute("href")?.replace(/^tel:/, "");
    const phoneNumber = (hrefPhone || match?.[0] || "+380 98 123 45 67").trim();

    if (el.tagName === "A") {
      event.preventDefault();
    }
    event.stopPropagation();
    copyPhoneToClipboard(phoneNumber);
  });
});

// Перехід на сторінку покупки конкретного товару по кліку на картку
document.querySelectorAll(".product-card").forEach((card) => {
  card.style.cursor = "pointer";

  card.addEventListener("click", (event) => {
    if (event.target.closest(".add-to-favorite, .add-to-basket")) {
      return;
    }

    const name = card.querySelector(".product-name")?.textContent.trim();
    if (name) {
      window.location.href = `../cat.Товари/index.html?name=${encodeURIComponent(name)}`;
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.getElementById("fav-size-picker-modal")?.remove();
    document.getElementById("size-required-modal")?.remove();
    closeMenu();
    closeCart();
    closeFavDrawer();
  }
});

renderFavorites();