const menuToggle = document.getElementById("menu-toggle");
const dropdownMenu = document.getElementById("dropdown-menu");
const closeMenuBtn = document.getElementById("close-menu");

function setMenu(open) {
  dropdownMenu?.classList.toggle("active", open);
  menuToggle?.setAttribute("aria-expanded", String(open));
}

menuToggle?.addEventListener("click", (e) => {
  e.stopPropagation();
  setMenu(!dropdownMenu?.classList.contains("active"));
});
closeMenuBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  setMenu(false);
});
document.addEventListener("click", (e) => {
  if (dropdownMenu?.classList.contains("active") && !dropdownMenu.contains(e.target) && e.target !== menuToggle) {
    setMenu(false);
  }
});

const routes = {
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

document.querySelectorAll(".nav-bar a, .logo-container a, .side-menu-list a").forEach((a) => {
  a.addEventListener("click", (e) => {
    const dest = routes[a.getAttribute("href")];
    if (dest) {
      e.preventDefault();
      setMenu(false);
      window.location.href = dest;
    }
  });
});

const promos = [
  "при замовленні від 2000 грн безкоштовна доставка",
  "нові дропи щотижня — стрітвір, гранж та y2k",
  "обмін та повернення протягом 14 днів"
];
const promoEl = document.getElementById("promo-ticker");
if (promoEl) {
  let idx = 0;
  setInterval(() => {
    promoEl.classList.add("is-changing");
    setTimeout(() => {
      idx = (idx + 1) % promos.length;
      promoEl.textContent = promos[idx];
      promoEl.classList.remove("is-changing");
    }, 350);
  }, 3800);
}

const CATALOG = [
  ["Ремінь Fluffy Leo", 280, "Аксесуари", "https://i.pinimg.com/1200x/fb/d4/f9/fbd4f9827c35adef0a476dd9685a0315.jpg"],
  ["Підвіска Angel", 140, "Аксесуари", "https://i.pinimg.com/736x/f6/83/d6/f683d68b113ea67638c5c452fc407f77.jpg"],
  ["Набір заколок Gyaru", 120, "Аксесуари", "https://i.pinimg.com/1200x/25/62/53/256253b841222153ad43a2b0c72fc3ba.jpg"],
  ["Окуляри Dior", 420, "Аксесуари", "https://i.pinimg.com/736x/09/b9/d8/09b9d8fedb4b260dee5a60b95ef47dbd.jpg"],
  ["Dragon Eye", 320, "Аксесуари", "https://i.pinimg.com/736x/b1/d4/14/b1d4140295672cc940e352a314d70847.jpg"],
  ["Підвіска STAR", 180, "Аксесуари", "https://i.pinimg.com/736x/48/be/9e/48be9efbd15cf928eb5dd75d7f239a25.jpg"],
  ["Кросівки Vans", 1300, "Взуття", "https://i.pinimg.com/1200x/2b/58/bf/2b58bf95c25ae9ae3e388553e8225aeb.jpg"],
  ["Кросівки Campus", 1450, "Взуття", "https://i.pinimg.com/736x/a5/e9/0e/a5e90e3b2d5829889a6da9c354b05e52.jpg"],
  ["Кросівки Angel", 1650, "Взуття", "https://i.pinimg.com/736x/ac/70/57/ac7057c9dc37ec16dac4ff56c226f210.jpg"],
  ["Ботинки Moto Buckles", 1750, "Взуття", "https://i.pinimg.com/736x/f0/b2/c4/f0b2c45ff2e70c8a32aaacb9ea9b737f.jpg"],
  ["Куртка Leo", 1950, "Куртки", "https://i.pinimg.com/736x/a5/1d/14/a51d14faca4b9cf6ff927c7d596d2e01.jpg"],
  ["Олімпійка Adidas", 950, "Куртки", "https://i.pinimg.com/736x/5b/ae/7c/5bae7c8e6fb140c633b0af7f9bed9c5c.jpg"],
  ["Куртка Ferrari", 1550, "Куртки", "https://i.pinimg.com/736x/2b/8f/fd/2b8ffdd23f6a4e6f93d4ed78d6d2050c.jpg"],
  ["Шубка Frost Fur", 1800, "Куртки", "https://i.pinimg.com/736x/89/1e/cb/891ecb21aaacb49387ad0c4829598205.jpg"],
  ["Лонгслів Broken Flag", 850, "Лонгсліви", "https://i.pinimg.com/736x/2c/4f/dc/2c4fdc94346aaa38cd982a31cd948c6e.jpg"],
  ["Лонгслів Rei Ayanami", 700, "Лонгсліви", "https://i.pinimg.com/736x/96/aa/79/96aa798847d6841261928af894d2811f.jpg"],
  ["Лонгслів LMC Overdyed", 750, "Лонгсліви", "https://i.pinimg.com/1200x/97/3e/3b/973e3b1099b7d1b9bf8e60da117bd5b1.jpg"],
  ["Лонгслів Stockholm", 650, "Лонгсліви", "https://i.pinimg.com/736x/44/21/2f/44212f8f6c1dcdc30745a8e8ecc979f9.jpg"],
  ["Сумка Y2K Cross", 800, "Сумки", "https://i.pinimg.com/736x/45/be/ed/45beed63abaa29984d5f205b8bb5ced1.jpg"],
  ["Сумка Leopard Studs", 750, "Сумки", "https://i.pinimg.com/1200x/51/bb/bc/51bbbc230fdb630e662f65f5696ec93c.jpg"],
  ["Сумка Cargo Olive", 700, "Сумки", "https://i.pinimg.com/1200x/e1/33/11/e13311b4f2f92f0a059c4ee6f2efd4cd.jpg"],
  ["Сумка Adidas", 550, "Сумки", "https://i.pinimg.com/736x/43/f2/fc/43f2fc4588fcd8a3bdb8e4dc278485a5.jpg"],
  ["Футболка Lil Peep", 600, "Футболки", "https://i.pinimg.com/736x/50/05/f7/5005f7db8c82880e26f1c46b56963cee.jpg"],
  ["Футболка Hello Kitty", 600, "Футболки", "https://i.pinimg.com/1200x/fb/ce/4e/fbce4e763ed40b858380fcc7108d49f8.jpg"],
  ["Футболка NEWST4R", 550, "Футболки", "https://i.pinimg.com/736x/39/aa/79/39aa792270582b1287d71f95bf65eb9b.jpg"],
  ["Футболка HotWheels", 500, "Футболки", "https://i.pinimg.com/736x/ca/92/b0/ca92b0aa36cd8b15c9c0e5c8bd99015b.jpg"],
  ["Худі NYC", 750, "Худі", "https://i.pinimg.com/736x/db/05/ff/db05ff98809c1d6c1ab5ebe07ac4848f.jpg"],
  ["Худі Adidas", 850, "Худі", "https://i.pinimg.com/736x/19/8e/cf/198ecf458867dda2da3ebda12f2b5c34.jpg"],
  ["Худі Saint World", 800, "Худі", "https://i.pinimg.com/736x/70/83/8c/70838cefb9080ac8a81b9b48482610ad.jpg"],
  ["Худі Cyber Straps", 1200, "Худі", "https://i.pinimg.com/736x/14/1b/3a/141b3abfef1a4dd160dd06163243eff7.jpg"],
  ["Шапка UK Flag", 150, "Шапки", "https://i.pinimg.com/736x/ba/44/79/ba44799af887d042a7d13629fb20035a.jpg"],
  ["Шапка Gengar", 200, "Шапки", "https://i.pinimg.com/1200x/ed/ce/36/edce36ba33df34ce9ada9ef5136dd5e2.jpg"],
  ["М'які навушники Softy", 190, "Шапки", "https://i.pinimg.com/736x/34/13/01/341301ea5cddafbef60d384679be3c5c.jpg"],
  ["Шапка Domo", 300, "Шапки", "https://i.pinimg.com/736x/01/71/b5/0171b53c0ce71c11f3cda2c0b9390a6d.jpg"],
  ["Шорти Stars", 550, "Шорти", "https://i.pinimg.com/736x/25/cf/ad/25cfadcadd486349b5adca820ddfddb7.jpg"],
  ["Шорти Adidas", 450, "Шорти", "https://i.pinimg.com/736x/b1/a9/05/b1a905e525ebc1b58e707aba975d38c4.jpg"],
  ["Шорти Baggy", 600, "Шорти", "https://i.pinimg.com/736x/03/8c/26/038c260bd144de76d008bf1db41d2722.jpg"],
  ["Шорти Kargo", 500, "Шорти", "https://i.pinimg.com/736x/30/dd/f5/30ddf592c3d7a7c586077b592e6b5643.jpg"],
  ["Штани Adidas", 900, "Штани", "https://i.pinimg.com/736x/ac/a4/56/aca456216b794967eef0a91806d600fc.jpg"],
  ["Джинси USA Flag", 950, "Штани", "https://i.pinimg.com/736x/91/b6/9a/91b69a95ed33ed2b2729e5cec0ccd9f0.jpg"],
  ["Джинси Angel Wings", 1200, "Штани", "https://i.pinimg.com/1200x/a1/4f/6b/a14f6b6732358a1d56591a51c0460b78.jpg"],
  ["Джинси Blade", 1050, "Штани", "https://i.pinimg.com/736x/0e/24/50/0e24506ce5417a348cdb5917706d35c4.jpg"]
].map(([name, price, category, image], id) => ({ id: id + 1, name, price, category, image }));

const SIZE_MAP = {
  "Взуття": { sizes: ["37", "38", "39", "40", "41", "42"] },
  "Аксесуари": { sizes: ["One Size"] },
  "Сумки": { sizes: ["One Size"] },
  "Шапки": { sizes: ["One Size"] }
};
const DEFAULT_SIZE_INFO = {
  sizes: ["S", "M", "L", "XL"]
};

function getSizesForCatalogItem(item) {
  const found = CATALOG.find((p) => p.name.toLowerCase() === (item.name || "").trim().toLowerCase());
  const cat = found?.category || item.category || "";
  if (cat && SIZE_MAP[cat]) {
    return SIZE_MAP[cat].sizes;
  }

  const text = `${item.name || ""} ${cat}`.toLowerCase();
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
  return DEFAULT_SIZE_INFO.sizes;
}

function buildDetailedDescription(item) {
  const cat = (item.category || "").toLowerCase();

  if (cat.includes("взуття")) {
    return `
      <p><strong>${item.name}</strong> — пара для щоденних образів AKUMA у стилі стрітвір, гранж та Y2K, яка задає настрій усьому аутфіту.</p>
      <p><strong>Посадка та комфорт:</strong> зручна анатомічна форма підходить для тривалих прогулянок і міського ритму. Якщо носиш щільні шкарпетки або хочеш трохи вільніший запас — обирай розмір із невеликим запасом.</p>
      <p><strong>Поєднання та догляд:</strong> чудово виглядає з широкими джинсами, карго, шортами та оверсайз-худі. Чистити м'якою щіткою або вологою серветкою подалі від прямих джерел тепла.</p>
    `;
  }

  if (cat.includes("аксесуар")) {
    return `
      <p><strong>${item.name}</strong> — виразна деталь з колекції AKUMA, створена для того, щоб розставити акценти в образах Y2K, гранжу чи вуличного стилю.</p>
      <p><strong>Особливості:</strong> легко комбінується з базовими речами та додає образу завершеності без зайвих деталей.</p>
      <p><strong>Догляд:</strong> зберігай у сухому місці подалі від вологи та тертя об жорсткі поверхні, щоб виріб довше залишався акуратним.</p>
    `;
  }

  if (cat.includes("сумк")) {
    return `
      <p><strong>${item.name}</strong> — практична й акцентна сумка AKUMA для щоденних справ, навчання, прогулянок або вечірніх виходів.</p>
      <p><strong>Практичність:</strong> зручно носити на плечі чи кросбоді, легко вміщує найнеобхідніше та доповнює як спортивні, так і гранжеві чи Y2K-образи.</p>
      <p><strong>Догляд:</strong> очищуй делікатно відповідно до матеріалу, не перевантажуй гострими предметами та уникай тривалого контакту з вологою.</p>
    `;
  }

  if (cat.includes("шапк")) {
    return `
      <p><strong>${item.name}</strong> — головний убір у стилі AKUMA, який поєднує комфорт, тепло та характер вуличного стилю.</p>
      <p><strong>Посадка:</strong> комфортно сідає на голову та добре тримає форму у прохолодну погоду.</p>
      <p><strong>Догляд:</strong> рекомендоване делікатне ручне або машинне прання на низькій температурі та сушіння на горизонтальній поверхні.</p>
    `;
  }

  return `
    <p><strong>${item.name}</strong> — модель у стилі стрітвір, гранж та Y2K з каталогу AKUMA з виразним характером і сучасною посадкою.</p>
    <p><strong>Крій та посадка:</strong> продуманий вільний силует дозволяє легко створювати багатошарові луки — носити самостійно або поверх базових речей.</p>
    <p><strong>Догляд:</strong> радимо прати навиворіт при температурі до 30°C у делікатному режимі, не використовувати агресивні відбілювачі та прасувати через тканину або з вивороту.</p>
  `;
}

function renderSizeGuideModalContent(category) {
  const titleEl = document.getElementById("size-guide-title");
  const bodyEl = document.getElementById("size-guide-body");
  if (!titleEl || !bodyEl) return;

  const cat = (category || "").toLowerCase();

  if (cat.includes("взуття")) {
    titleEl.textContent = "Розмірна сітка — Взуття";
    bodyEl.innerHTML = `
      <table class="size-guide-table">
        <thead>
          <tr><th>Розмір</th><th>37</th><th>38</th><th>39</th><th>40</th><th>41</th><th>42</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Устілка, см</strong></td><td>23.5</td><td>24.0</td><td>24.5</td><td>25.5</td><td>26.0</td><td>26.5</td></tr>
        </tbody>
      </table>
      <p class="size-guide-note">Радимо виміряти стопу ввечері та додати 0.5 см для комфортної посадки.</p>
    `;
    return;
  }

  if (cat.includes("аксесуар") || cat.includes("сумк") || cat.includes("шапк")) {
    titleEl.textContent = `Розмірна сітка — ${category}`;
    bodyEl.innerHTML = `
      <p class="size-guide-note" style="margin-top:0;font-size:13.5px;color:#111111;">
        Для цієї категорії передбачений універсальний розмір (<strong>One Size</strong>) або гнучка посадка під образ. Якщо потрібні точні заміри конкретної моделі — напиши нам на сторінці <a href="../nav.Контакти/index.html" class="pdp-page-link" style="margin-top:0;">Контакти</a>.
      </p>
    `;
    return;
  }

  titleEl.textContent = `Розмірна сітка — ${category}`;
  bodyEl.innerHTML = `
    <table class="size-guide-table">
      <thead>
        <tr><th>Розмір</th><th>Груди, см</th><th>Талія, см</th><th>Стегна, см</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>S</strong></td><td>82–88</td><td>64–70</td><td>90–96</td></tr>
        <tr><td><strong>M</strong></td><td>89–95</td><td>71–77</td><td>97–103</td></tr>
        <tr><td><strong>L</strong></td><td>96–103</td><td>78–85</td><td>104–110</td></tr>
        <tr><td><strong>XL</strong></td><td>104–112</td><td>86–94</td><td>111–118</td></tr>
      </tbody>
    </table>
    <p class="size-guide-note">Якщо вагаєшся між двома розмірами для вільнішого оверсайз-ефекту — обирай більший.</p>
  `;
}

const params = new URLSearchParams(window.location.search);
const qName = (params.get("name") || "").trim().toLowerCase();
const product = CATALOG.find((p) => qName && p.name.toLowerCase() === qName) || CATALOG[0];
const sizeInfo = SIZE_MAP[product.category] || DEFAULT_SIZE_INFO;

const CART_KEY = "akuma_cart_items_v1";
const FAV_KEY = "akuma_favorites_v1";
const fmt = (n) => `${Number(n || 0).toFixed(2).replace(".", ",")} UAH`;
const readArr = (k) => { try { return JSON.parse(localStorage.getItem(k) || "[]") || []; } catch { return []; } };
const saveArr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let cart = readArr(CART_KEY);
let favs = readArr(FAV_KEY);
let toastTimer = null;

function toast(msg) {
  const el = document.getElementById("cart-toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

// Модалка розмірної сітки
const sizeGuideBackdrop = document.getElementById("size-guide-backdrop");
const sizeGuideModal = document.getElementById("size-guide-modal");
const openSizeGuideBtn = document.getElementById("open-size-guide-btn");
const closeSizeGuideBtn = document.getElementById("close-size-guide-btn");

function openSizeGuide() {
  renderSizeGuideModalContent(product.category);
  if (sizeGuideBackdrop) sizeGuideBackdrop.hidden = false;
  if (sizeGuideModal) sizeGuideModal.hidden = false;
}

function closeSizeGuide() {
  if (sizeGuideBackdrop) sizeGuideBackdrop.hidden = true;
  if (sizeGuideModal) sizeGuideModal.hidden = true;
}

openSizeGuideBtn?.addEventListener("click", openSizeGuide);
closeSizeGuideBtn?.addEventListener("click", closeSizeGuide);
sizeGuideBackdrop?.addEventListener("click", closeSizeGuide);
sizeGuideModal?.addEventListener("click", (e) => {
  if (e.target === sizeGuideModal) closeSizeGuide();
});

// Кошик
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total-price");
const cartShipEl = document.getElementById("cart-shipping-info");
const checkoutBtn = document.getElementById("checkout-btn");
const checkoutForm = document.getElementById("checkout-form");
const cartStatusEl = document.getElementById("cart-status");

function resetCheckout() {
  if (checkoutForm) { checkoutForm.hidden = true; checkoutForm.reset(); }
  if (checkoutBtn) checkoutBtn.hidden = false;
}

function openCart(openForm = false) {
  closeFav();
  closeSizeGuide();
  setMenu(false);
  cartDrawer?.classList.add("active");
  cartBackdrop?.classList.add("active");
  if (cartStatusEl) cartStatusEl.textContent = "";
  if (openForm && cart.length && checkoutForm && checkoutBtn) {
    checkoutForm.hidden = false;
    checkoutBtn.hidden = true;
    document.getElementById("order-name")?.focus();
  }
}

function closeCart() {
  cartDrawer?.classList.remove("active");
  cartBackdrop?.classList.remove("active");
  resetCheckout();
}

function addItem(item) {
  if (!item.size) return;
  const sz = item.size;
  const found = cart.find((x) => x.name === item.name && x.size === sz);
  if (found) found.qty += item.qty || 1;
  else cart.push({ name: item.name, price: Number(item.price) || 0, image: item.image || "", size: sz, qty: item.qty || 1 });
  saveArr(CART_KEY, cart);
  renderCart();
  toast(`Додано (${sz}): ${item.name}`);
}

function renderCart() {
  const totalQty = cart.reduce((s, x) => s + x.qty, 0);
  const totalSum = cart.reduce((s, x) => s + x.price * x.qty, 0);
  if (cartCountEl) cartCountEl.textContent = String(totalQty);
  if (cartTotalEl) cartTotalEl.textContent = fmt(totalSum);
  if (cartShipEl) {
    cartShipEl.textContent = totalSum >= 2000
      ? "Ура! Безкоштовна доставка по Україні доступна"
      : `До безкоштовної доставки від 2000 грн залишилось ${Math.ceil(2000 - totalSum)} грн`;
  }
  if (!cart.length) resetCheckout();
  if (!cartItemsEl) return;
  if (!cart.length) {
    cartItemsEl.innerHTML = `<div class="cart-empty">Кошик поки порожній.<br>Обери розмір і натисни «Купити / В кошик».</div>`;
    return;
  }
  cartItemsEl.innerHTML = cart.map((x, i) => `
    <div class="cart-item">
      <img src="${x.image}" alt="${x.name}">
      <div>
        <div class="cart-item-name">${x.name}</div>
        <div class="cart-item-size">Розмір: ${x.size}</div>
        <div class="cart-item-price">${fmt(x.price * x.qty)}</div>
        <div class="cart-qty-controls">
          <button type="button" class="cart-qty-btn" data-act="dec" data-i="${i}">−</button>
          <span>${x.qty}</span>
          <button type="button" class="cart-qty-btn" data-act="inc" data-i="${i}">+</button>
        </div>
      </div>
      <button type="button" class="cart-remove-btn" data-act="del" data-i="${i}">✕</button>
    </div>
  `).join("");
}

cartItemsEl?.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;
  const i = Number(btn.dataset.i);
  const act = btn.dataset.act;
  if (!cart[i]) return;
  if (act === "inc") cart[i].qty += 1;
  if (act === "dec") { cart[i].qty -= 1; if (cart[i].qty <= 0) cart.splice(i, 1); }
  if (act === "del") cart.splice(i, 1);
  saveArr(CART_KEY, cart);
  renderCart();
});

document.getElementById("open-cart-btn")?.addEventListener("click", (e) => { e.stopPropagation(); openCart(false); });
document.getElementById("close-cart-btn")?.addEventListener("click", closeCart);
cartBackdrop?.addEventListener("click", closeCart);
document.getElementById("clear-cart-btn")?.addEventListener("click", () => {
  cart = []; saveArr(CART_KEY, cart); resetCheckout(); renderCart();
  if (cartStatusEl) cartStatusEl.textContent = "Кошик очищено.";
});
checkoutBtn?.addEventListener("click", () => {
  if (!cart.length) { if (cartStatusEl) cartStatusEl.textContent = "Спочатку додай товар у кошик."; return; }
  if (checkoutForm && checkoutBtn) { checkoutForm.hidden = false; checkoutBtn.hidden = true; document.getElementById("order-name")?.focus(); }
});
document.getElementById("cancel-checkout-btn")?.addEventListener("click", resetCheckout);

checkoutForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!cart.length) return;
  const name = document.getElementById("order-name")?.value.trim() || "";
  const phone = document.getElementById("order-phone")?.value.trim() || "";
  const post = document.getElementById("order-post")?.value || "Нова пошта";
  const delivery = document.getElementById("order-delivery")?.value.trim() || "";
  const payment = document.getElementById("order-payment")?.value || "";
  const note = document.getElementById("order-note")?.value.trim() || "";
  if (!name || !phone || !delivery) return;
  const sum = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const list = cart.map((x) => `${x.name} [${x.size}] ×${x.qty}`).join(", ");
  if (cartStatusEl) {
    cartStatusEl.textContent = `Дякуємо, ${name}! Замовлення (${list}) на ${fmt(sum)} оформлено. Доставка: ${post} (${delivery}), оплата: ${payment}, тел.: ${phone}${note ? ` | Примітка: ${note}` : ""}.`;
  }
  cart = []; saveArr(CART_KEY, cart); resetCheckout(); renderCart(); resetBuyBtn();
  toast("Замовлення успішно оформлено 💜");
});

renderCart();

// Модальне вікно вибору розміру при переносі з «Обраного» в кошик
function openPdpFavSizeModal({ item, onConfirmSize, queueIndex = null, queueTotal = null }) {
  document.getElementById("pdp-fav-size-modal")?.remove();

  const sizes = getSizesForCatalogItem(item);
  let selectedSize = null;

  const modal = document.createElement("div");
  modal.id = "pdp-fav-size-modal";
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

  const stepHtml =
    queueIndex !== null && queueTotal !== null
      ? `<div style="font-size:12px;font-weight:700;color:#7b61cf;">Товар ${queueIndex + 1} з ${queueTotal}</div>`
      : "";

  const sizeButtons = sizes
    .map(
      (s) => `
      <button type="button" class="pdp-fav-pick-btn" data-size="${s}" style="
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
      ${stepHtml}
      <div style="font-size: 18px; font-weight: 800; color: #111111;">
        Оберіть розмір товару
      </div>
      <div style="display:flex;align-items:center;gap:12px;text-align:left;background:#faf9ff;border:1.5px solid #111111;border-radius:10px;padding:10px;">
        ${item.image ? `<img src="${item.image}" alt="${item.name}" style="width:52px;height:52px;object-fit:cover;border-radius:8px;border:1.5px solid #111111;">` : ""}
        <div>
          <div style="font-size:14px;font-weight:800;">${item.name}</div>
          <div style="font-size:13px;color:#555555;">${fmt(item.price)}</div>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">
        ${sizeButtons}
      </div>
      <div id="pdp-fav-size-err" style="min-height:18px;font-size:12.5px;font-weight:700;color:#c62828;"></div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
        <button type="button" id="pdp-fav-confirm-size" style="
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
        <button type="button" id="pdp-fav-cancel-size" style="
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

  const errEl = modal.querySelector("#pdp-fav-size-err");
  const sizeBtns = Array.from(modal.querySelectorAll(".pdp-fav-pick-btn"));

  sizeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedSize = btn.dataset.size;
      sizeBtns.forEach((b) => {
        const active = b === btn;
        b.style.background = active ? "#7b61cf" : "#ffffff";
        b.style.color = active ? "#ffffff" : "#111111";
      });
      if (errEl) errEl.textContent = "";
    });
  });

  modal.querySelector("#pdp-fav-confirm-size")?.addEventListener("click", () => {
    if (!selectedSize) {
      if (errEl) errEl.textContent = "Спочатку оберіть розмір!";
      return;
    }
    modal.remove();
    if (typeof onConfirmSize === "function") {
      onConfirmSize(selectedSize);
    }
  });

  modal.querySelector("#pdp-fav-cancel-size")?.addEventListener("click", () => {
    modal.remove();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.remove();
  });
}

function moveFavsQueueWithSize(items, index = 0) {
  if (index >= items.length) {
    toast("Вибрані товари з обраного додано в кошик 🛒");
    return;
  }

  const item = items[index];
  openPdpFavSizeModal({
    item,
    queueIndex: items.length > 1 ? index : null,
    queueTotal: items.length > 1 ? items.length : null,
    onConfirmSize: (size) => {
      addItem({ ...item, size, qty: 1 });
      moveFavsQueueWithSize(items, index + 1);
    }
  });
}

// Обране
const favDrawer = document.getElementById("fav-drawer");
const favBackdrop = document.getElementById("fav-backdrop");
const favItemsEl = document.getElementById("fav-items");
const favCountEl = document.getElementById("fav-count");
const pdpFavBtn = document.getElementById("pdp-fav");

function openFav() { closeCart(); closeSizeGuide(); setMenu(false); favDrawer?.classList.add("active"); favBackdrop?.classList.add("active"); }
function closeFav() { favDrawer?.classList.remove("active"); favBackdrop?.classList.remove("active"); }

function syncFav() {
  if (!pdpFavBtn) return;
  const liked = favs.some((x) => x.name === product.name);
  pdpFavBtn.textContent = liked ? "♥" : "♡";
  pdpFavBtn.classList.toggle("is-liked", liked);
}

function renderFavs() {
  if (favCountEl) favCountEl.textContent = String(favs.length);
  syncFav();
  if (!favItemsEl) return;
  if (!favs.length) {
    favItemsEl.innerHTML = `<div class="fav-empty">Список обраного порожній 🤍</div>`;
    return;
  }
  favItemsEl.innerHTML = favs.map((x, i) => `
    <div class="fav-item">
      <img src="${x.image}" alt="${x.name}">
      <div class="fav-item-info">
        <div class="fav-item-name">${x.name}</div>
        <div class="fav-item-price">${fmt(x.price)}</div>
      </div>
      <div class="fav-item-actions">
        <button type="button" class="fav-item-cart-btn" data-act="cart" data-i="${i}">🛒 В кошик</button>
        <button type="button" class="fav-item-remove-btn" data-act="del" data-i="${i}">✕</button>
      </div>
    </div>
  `).join("");
}

favItemsEl?.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;
  const i = Number(btn.dataset.i);
  const item = favs[i];
  if (!item) return;
  if (btn.dataset.act === "cart") {
    openPdpFavSizeModal({
      item,
      onConfirmSize: (size) => {
        addItem({ ...item, size, qty: 1 });
      }
    });
  }
  if (btn.dataset.act === "del") { favs.splice(i, 1); saveArr(FAV_KEY, favs); renderFavs(); }
});

pdpFavBtn?.addEventListener("click", () => {
  const i = favs.findIndex((x) => x.name === product.name);
  if (i !== -1) { favs.splice(i, 1); toast(`Видалено з обраного: ${product.name}`); }
  else { favs.push({ name: product.name, price: product.price, image: product.image, category: product.category }); toast(`Додано в обране: ${product.name} 💜`); }
  saveArr(FAV_KEY, favs);
  renderFavs();
});

document.getElementById("open-fav-btn")?.addEventListener("click", (e) => { e.stopPropagation(); openFav(); });
document.getElementById("close-fav-btn")?.addEventListener("click", closeFav);
favBackdrop?.addEventListener("click", closeFav);
document.getElementById("clear-fav-btn")?.addEventListener("click", () => { favs = []; saveArr(FAV_KEY, favs); renderFavs(); });
document.getElementById("fav-move-all-btn")?.addEventListener("click", () => {
  if (!favs.length) return;
  moveFavsQueueWithSize([...favs], 0);
});
renderFavs();

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.getElementById("pdp-fav-size-modal")?.remove();
    setMenu(false);
    closeCart();
    closeFav();
    closeSizeGuide();
  }
});

// Рендер сторінки конкретного товару
let chosenSize = null;
let qty = 1;
let readyOrder = false;

const buyBtn = document.getElementById("buy-btn");
const warnEl = document.getElementById("pdp-warn");
const sizeValEl = document.getElementById("pdp-size-val");
const qtyNumEl = document.getElementById("qty-num");

function resetBuyBtn() {
  readyOrder = false;
  if (buyBtn) {
    buyBtn.textContent = "Купити / В кошик";
    buyBtn.classList.remove("is-ready");
  }
}

document.title = `${product.name} — AKUMA`;
document.getElementById("pdp-cat").textContent = product.category;
document.getElementById("pdp-name").textContent = product.name;
document.getElementById("pdp-price").textContent = `${Number(product.price).toFixed(2).replace(".", ",")} ₴`;
document.getElementById("pdp-desc").innerHTML = buildDetailedDescription(product);
const mainImg = document.getElementById("pdp-img");
if (mainImg) { mainImg.src = product.image; mainImg.alt = product.name; }

const sizesWrap = document.getElementById("pdp-sizes");
if (sizesWrap) {
  sizesWrap.innerHTML = sizeInfo.sizes.map((s) => `<button type="button" class="pdp-size-btn" data-s="${s}">${s}</button>`).join("");
  sizesWrap.querySelectorAll(".pdp-size-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      chosenSize = btn.dataset.s;
      sizesWrap.querySelectorAll(".pdp-size-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (sizeValEl) sizeValEl.textContent = chosenSize;
      if (warnEl) warnEl.textContent = "";
      resetBuyBtn();
    });
  });
}

document.getElementById("qty-minus")?.addEventListener("click", () => {
  if (qty > 1) { qty -= 1; if (qtyNumEl) qtyNumEl.textContent = String(qty); resetBuyBtn(); }
});
document.getElementById("qty-plus")?.addEventListener("click", () => {
  qty += 1; if (qtyNumEl) qtyNumEl.textContent = String(qty); resetBuyBtn();
});

buyBtn?.addEventListener("click", () => {
  if (readyOrder) { openCart(true); return; }
  if (!chosenSize) {
    if (warnEl) warnEl.textContent = "Спочатку обери розмір!";
    toast("Обери розмір товару");
    return;
  }
  addItem({ name: product.name, price: product.price, image: product.image, size: chosenSize, qty });
  readyOrder = true;
  buyBtn.textContent = "Оформити замовлення";
  buyBtn.classList.add("is-ready");
});

// Схожі товари
const simGrid = document.getElementById("pdp-similar-grid");
if (simGrid) {
  const same = CATALOG.filter((x) => x.category === product.category && x.id !== product.id);
  const other = CATALOG.filter((x) => x.category !== product.category);
  const list = [...same, ...other].slice(0, 3);
  simGrid.innerHTML = list.map((x) => `
    <a href="?name=${encodeURIComponent(x.name)}" class="pdp-sim-card">
      <img src="${x.image}" alt="${x.name}">
      <div class="pdp-sim-name">${x.name}</div>
      <div class="pdp-sim-price">${Number(x.price).toFixed(2).replace(".", ",")} ₴</div>
    </a>
  `).join("");
}