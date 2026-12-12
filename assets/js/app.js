/**
 * Ayadi Shop — Shared Storefront & Admin Application Logic
 * Handles cart state, product catalog, COD checkout orders, filters, search, modals, and drawers.
 */
(function () {
  'use strict';

  const STORAGE_KEYS = {
    PRODUCTS: 'ayadi_products_v4',
    CART: 'ayadi_cart_v4',
    ORDERS: 'ayadi_orders_v4',
    SETTINGS: 'ayadi_settings_v1',
  };

  function getRoot() {
    const r = document.body ? document.body.getAttribute('data-root') : '.';
    return r || '.';
  }

  function url(path) {
    return `${getRoot()}/${path}`;
  }

  function resolveImg(src) {
    if (!src) return '';
    if (/^(https?:|data:|\.\.?\/)/.test(src)) return src;
    return `${getRoot()}/${src}`;
  }

  const IMAGES = {
    strideRunner: 'assets/images/prod-stride-runner.jpg',
    pacePro: 'assets/images/prod-pace-pro.jpg',
    windbreaker: 'assets/images/prod-aero-windbreaker.jpg',
    hoodie: 'assets/images/prod-core-hoodie.jpg',
    shorts: 'assets/images/prod-tempo-shorts.jpg',
    duffel: 'assets/images/prod-utility-duffel.jpg',
    juniorSprint: 'assets/images/prod-junior-sprint.jpg',
    classicBlazer: 'assets/images/prod-classic-blazer.jpg',
    classicPolo: 'assets/images/prod-classic-polo.jpg',
    classicTrench: 'assets/images/prod-classic-trench.jpg',
  };

  const DEFAULT_PRODUCTS = [
    {
      id: 'ayadi-tailored-blazer',
      name: 'Ayadi Tailored Wool Blazer',
      subtitle: "Men's Classic Tailoring",
      category: 'Men',
      price: 19500,
      salePrice: null,
      status: 'In Stock',
      sizes: ['48', '50', '52', '54'],
      outOfStockSizes: [],
      colors: ['Charcoal Navy', 'Emerald Collar Trim'],
      colorImages: [IMAGES.classicBlazer, IMAGES.classicPolo],
      image: IMAGES.classicBlazer,
      description: 'Structured two-button wool-blend tailored blazer with clean notched lapels and subtle emerald inner collar trim for effortless day-to-evening elegance.',
      soldCount: 31,
      createdAt: 10,
    },
    {
      id: 'ayadi-classic-trench',
      name: 'Ayadi Classic Belted Trench',
      subtitle: "Women's Classic Outerwear",
      category: 'Women',
      price: 18900,
      salePrice: 16500,
      status: 'In Stock',
      sizes: ['S', 'M', 'L', 'XL'],
      outOfStockSizes: [],
      colors: ['Sand Beige'],
      colorImages: [IMAGES.classicTrench],
      image: IMAGES.classicTrench,
      description: 'Double-breasted tailored gabardine trench coat featuring horn buttons, storm flap, and structured waist belt.',
      soldCount: 22,
      createdAt: 9,
    },
    {
      id: 'ayadi-heritage-polo',
      name: 'Ayadi Heritage Knit Polo',
      subtitle: "Men's Smart Casual",
      category: 'Men',
      price: 6400,
      salePrice: null,
      status: 'In Stock',
      sizes: ['S', 'M', 'L', 'XL'],
      outOfStockSizes: [],
      colors: ['Ivory / Emerald Trim'],
      colorImages: [IMAGES.classicPolo, IMAGES.classicBlazer],
      image: IMAGES.classicPolo,
      description: 'Breathable combed-cotton fine knit polo finished with deep emerald collar tipping — pairs naturally under a blazer or with weekend joggers.',
      soldCount: 29,
      createdAt: 8,
    },
    {
      id: 'ayadi-stride-runner',
      name: 'Ayadi Stride Runner',
      subtitle: "Men's Running Shoes",
      category: 'Men',
      price: 14500,
      salePrice: null,
      status: 'In Stock',
      sizes: ['40', '41', '42', '43', '44', '45'],
      outOfStockSizes: ['45'],
      colors: ['Core Black / White', 'Slate Orange'],
      colorImages: [IMAGES.strideRunner, IMAGES.pacePro],
      image: IMAGES.strideRunner,
      description: 'Built for responsive road miles and everyday comfort. The Ayadi Stride Runner combines an engineered mesh upper with dual-density foam cushioning and a high-traction rubber outsole.',
      soldCount: 42,
      createdAt: 6,
    },
    {
      id: 'ayadi-pace-pro',
      name: 'Ayadi Pace Pro',
      subtitle: "Women's Road Running",
      category: 'Women',
      price: 15200,
      salePrice: 12900,
      status: 'In Stock',
      sizes: ['37', '38', '39', '40', '41'],
      outOfStockSizes: [],
      colors: ['Slate Orange', 'Pure White'],
      colorImages: [IMAGES.pacePro, IMAGES.strideRunner],
      image: IMAGES.pacePro,
      description: 'Lightweight road-running trainer tuned for tempo sessions and daily mileage across smooth pavement and track surfaces.',
      soldCount: 24,
      createdAt: 5,
    },
    {
      id: 'ayadi-aero-windbreaker',
      name: 'Ayadi Aero Windbreaker',
      subtitle: "Men's Outerwear",
      category: 'Men',
      price: 11900,
      salePrice: null,
      status: 'Low Stock',
      sizes: ['S', 'M', 'L', 'XL'],
      outOfStockSizes: [],
      colors: ['Forest Green', 'Charcoal'],
      colorImages: [IMAGES.windbreaker, IMAGES.hoodie],
      image: IMAGES.windbreaker,
      description: 'Water-repellent woven shell with breathable back venting and zip pockets for unpredictable coastal and mountain training days.',
      soldCount: 28,
      createdAt: 4,
    },
    {
      id: 'ayadi-core-fleece-hoodie',
      name: 'Ayadi Core Fleece Hoodie',
      subtitle: 'Unisex Training Fleece',
      category: 'Unisex',
      price: 7800,
      salePrice: null,
      status: 'In Stock',
      sizes: ['S', 'M', 'L', 'XL'],
      outOfStockSizes: [],
      colors: ['Heather Gray', 'Emerald Green'],
      colorImages: [IMAGES.hoodie, IMAGES.windbreaker],
      image: IMAGES.hoodie,
      description: 'Midweight brushed cotton-poly fleece built for warm-ups, cool-downs, and crisp everyday layering.',
      soldCount: 36,
      createdAt: 3,
    },
    {
      id: 'ayadi-tempo-shorts',
      name: 'Ayadi Tempo Training Shorts',
      subtitle: "Men's Dry-Fit Shorts",
      category: 'Men',
      price: 4200,
      salePrice: null,
      status: 'In Stock',
      sizes: ['S', 'M', 'L', 'XL'],
      outOfStockSizes: [],
      colors: ['Core Black'],
      colorImages: [IMAGES.shorts],
      image: IMAGES.shorts,
      description: 'Sweat-wicking 7-inch athletic shorts with laser-perforated side panels and secure zip side pocket.',
      soldCount: 19,
      createdAt: 2,
    },
    {
      id: 'ayadi-utility-duffel',
      name: 'Ayadi Utility Gym Duffel',
      subtitle: 'Training Bag (32L)',
      category: 'Accessories',
      price: 6500,
      salePrice: null,
      status: 'In Stock',
      sizes: ['One Size (32L)'],
      outOfStockSizes: [],
      colors: ['Core Black / Green'],
      colorImages: [IMAGES.duffel],
      image: IMAGES.duffel,
      description: 'Durable ripstop 32L gym duffel with ventilated shoe compartment and padded shoulder strap.',
      soldCount: 15,
      createdAt: 1,
    },
    {
      id: 'ayadi-junior-sprint',
      name: 'Ayadi Junior Sprint',
      subtitle: "Kids' Running Shoes",
      category: 'Kids',
      price: 8900,
      salePrice: null,
      status: 'In Stock',
      sizes: ['32', '33', '34', '35', '36'],
      outOfStockSizes: [],
      colors: ['White / Emerald / Crimson'],
      colorImages: [IMAGES.juniorSprint],
      image: IMAGES.juniorSprint,
      description: 'Flexible cushioning and reinforced toe cap designed for active school days and youth track sessions.',
      soldCount: 14,
      createdAt: 7,
    },
  ];

  const DEFAULT_CART = [
    {
      productId: 'ayadi-stride-runner',
      name: 'Ayadi Stride Runner',
      size: '42',
      color: 'Core Black',
      price: 14500,
      qty: 1,
      image: IMAGES.strideRunner,
    },
    {
      productId: 'ayadi-core-fleece-hoodie',
      name: 'Ayadi Core Fleece Hoodie',
      size: 'L',
      color: 'Heather Gray',
      price: 7800,
      qty: 1,
      image: IMAGES.hoodie,
    },
  ];

  const DEFAULT_ORDERS = [
    {
      id: 'AYD-1042',
      date: '09 Dec 2026',
      customer: 'Karim Mansouri',
      phone: '0550 12 34 56',
      wilaya: '16 — Alger',
      commune: 'Hydra',
      address: 'Rue Mohamed Belouizdad, Hydra, 16 — Alger',
      items: [
        {
          name: 'Ayadi Stride Runner',
          meta: 'Size 42 · Core Black · Qty 1',
          price: 14500,
          image: IMAGES.strideRunner,
        },
      ],
      subtotal: 14500,
      deliveryFee: 400,
      total: 14900,
      status: 'Pending',
    },
    {
      id: 'AYD-1041',
      date: '09 Dec 2026',
      customer: 'Meriem Khelifi',
      phone: '0661 48 92 10',
      wilaya: '31 — Oran',
      commune: 'Bir El Djir',
      address: 'Cité USTO, Bir El Djir, 31 — Oran',
      items: [
        {
          name: 'Ayadi Pace Pro',
          meta: 'Size 38 · Slate Orange · Qty 1',
          price: 12900,
          image: IMAGES.pacePro,
        },
      ],
      subtotal: 12900,
      deliveryFee: 600,
      total: 13500,
      status: 'Confirmed',
    },
    {
      id: 'AYD-1040',
      date: '08 Dec 2026',
      customer: 'Sofiane Boudiaf',
      phone: '0770 83 19 44',
      wilaya: '25 — Constantine',
      commune: 'Ali Mendjeli',
      address: 'UV 07, Ali Mendjeli, 25 — Constantine',
      items: [
        {
          name: 'Ayadi Stride Runner',
          meta: 'Size 43 · Core Black · Qty 1',
          price: 14500,
          image: IMAGES.strideRunner,
        },
        {
          name: 'Ayadi Core Fleece Hoodie',
          meta: 'Size L · Heather Gray · Qty 1',
          price: 7800,
          image: IMAGES.hoodie,
        },
      ],
      subtotal: 22300,
      deliveryFee: 600,
      total: 22900,
      status: 'Delivered',
    },
    {
      id: 'AYD-1039',
      date: '07 Dec 2026',
      customer: 'Nabil Ziani',
      phone: '0554 91 20 33',
      wilaya: '09 — Blida',
      commune: 'Boufarik',
      address: 'Avenue de la République, Boufarik, 09 — Blida',
      items: [
        {
          name: 'Ayadi Core Fleece Hoodie',
          meta: 'Size M · Heather Gray · Qty 1',
          price: 7800,
          image: IMAGES.hoodie,
        },
      ],
      subtotal: 7800,
      deliveryFee: 600,
      total: 8400,
      status: 'Cancelled',
    },
  ];

  const DEFAULT_SETTINGS = {
    storeName: 'Ayadi Shop',
    phone: '+213 550 12 34 56',
    algerBlidaFee: 400,
    otherWilayaFee: 600,
    freeThreshold: 12000,
  };

  const memoryFallback = {};

  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) return JSON.parse(raw);
    } catch (_) {
      if (memoryFallback[key] !== undefined) return JSON.parse(JSON.stringify(memoryFallback[key]));
    }
    const copy = JSON.parse(JSON.stringify(fallback));
    writeStorage(key, copy);
    return copy;
  }

  function writeStorage(key, value) {
    memoryFallback[key] = JSON.parse(JSON.stringify(value));
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota or file:// restrictions
    }
  }

  function formatDA(amount) {
    const num = Number(amount) || 0;
    return num.toLocaleString('en-US') + ' DA';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getProducts() {
    return readStorage(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
  }

  function saveProducts(list) {
    writeStorage(STORAGE_KEYS.PRODUCTS, list);
  }

  function getProductById(id) {
    const products = getProducts();
    return products.find((p) => p.id === id) || products[0];
  }

  function getCart() {
    return readStorage(STORAGE_KEYS.CART, DEFAULT_CART);
  }

  function saveCart(cart) {
    writeStorage(STORAGE_KEYS.CART, cart);
    updateCartBadges();
  }

  function addToCart(product, options = {}) {
    const cart = getCart();
    const size = options.size || (product.sizes && product.sizes[0]) || 'M';
    const color = options.color || (product.colors && product.colors[0]) || 'Standard';
    const qty = Math.max(1, Number(options.qty) || 1);
    const unitPrice = product.salePrice && product.salePrice > 0 ? product.salePrice : product.price;

    const existing = cart.find(
      (item) => item.productId === product.id && item.size === size && item.color === color
    );
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        productId: product.id,
        name: product.name,
        size,
        color,
        price: unitPrice,
        qty,
        image: product.image,
      });
    }
    saveCart(cart);
    renderCartDrawer();
  }

  function getOrders() {
    return readStorage(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
  }

  function saveOrders(orders) {
    writeStorage(STORAGE_KEYS.ORDERS, orders);
  }

  function getSettings() {
    return readStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
  }

  function saveSettings(settings) {
    writeStorage(STORAGE_KEYS.SETTINGS, settings);
  }

  // Toast Notification
  let toastTimeout = null;
  function showToast(message, tone = 'success') {
    let toast = document.getElementById('ayadi-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'ayadi-toast';
      toast.setAttribute('role', 'status');
      toast.className = 'fixed bottom-5 right-5 z-[100] max-w-sm px-4 py-3 rounded-md border shadow-sm font-label text-label-md flex items-center gap-2.5 transition-all duration-150 opacity-0 translate-y-2 pointer-events-none';
      document.body.appendChild(toast);
    }

    const toneClasses = {
      success: 'bg-light-primary-container text-light-on-primary border-light-primary',
      error: 'bg-light-error-container text-light-on-error-container border-light-error',
      info: 'bg-light-surface text-light-on-surface border-light-outline-variant',
    };

    toast.className =
      'fixed bottom-5 right-5 z-[100] max-w-sm px-4 py-3 rounded-md border shadow-sm font-label text-label-md flex items-center gap-2.5 transition-all duration-150 ' +
      (toneClasses[tone] || toneClasses.success);

    const icon = tone === 'error' ? 'error' : tone === 'info' ? 'info' : 'check_circle';
    toast.innerHTML = `<span class="material-symbols-outlined text-[18px]">${icon}</span><span>${escapeHtml(message)}</span>`;

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none');
    }, 3000);
  }

  function updateCartBadges() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('[data-cart-badge]').forEach((el) => {
      el.textContent = totalCount;
      el.classList.toggle('hidden', totalCount === 0);
    });
    const bagBtns = document.querySelectorAll('[data-cart-trigger]');
    bagBtns.forEach((btn) => {
      btn.setAttribute('aria-label', `Shopping bag, ${totalCount} items`);
    });
  }

  // Cart Drawer (shared across all storefront pages)
  function ensureCartDrawer() {
    if (document.getElementById('cart-drawer')) return;
    const drawer = document.createElement('div');
    drawer.id = 'cart-drawer';
    drawer.className = 'hidden fixed inset-0 z-50 flex justify-end bg-black/40';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Shopping Bag');
    drawer.innerHTML = `
      <div class="w-full max-w-md bg-light-surface h-full flex flex-col border-l border-light-outline-variant" data-drawer-panel>
        <div class="px-gutter-lg py-4 border-b border-light-outline-variant flex items-center justify-between">
          <h2 id="cart-drawer-title" class="font-title text-title-lg text-light-on-surface">Your Bag (0)</h2>
          <button type="button" data-cart-close aria-label="Close bag" class="w-9 h-9 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container">
            <span class="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <div id="cart-drawer-items" class="flex-1 overflow-y-auto p-gutter-lg divide-y divide-light-outline-variant"></div>
        <div class="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low space-y-3">
          <div class="flex items-center justify-between">
            <span class="font-body text-body-md text-light-secondary">Subtotal</span>
            <span id="cart-drawer-subtotal" class="font-title text-title-lg text-light-on-surface tabular-nums">0 DA</span>
          </div>
          <p class="font-body text-body-sm text-light-secondary">Delivery fee calculated by Wilaya at checkout (Cash on Delivery).</p>
          <div class="flex flex-col gap-2 pt-1">
            <a id="cart-checkout-link" href="${url('storefront/checkout-cod.html')}" class="w-full text-center rounded-full bg-light-primary text-light-on-primary py-3 font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change">
              Proceed to Checkout
            </a>
            <button type="button" data-cart-close class="w-full text-center rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface py-2.5 font-label text-label-md hover:border-light-primary transition-colors duration-state-change">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(drawer);

    drawer.addEventListener('click', (e) => {
      if (e.target === drawer || e.target.closest('[data-cart-close]')) {
        closeCart();
      }
    });
  }

  function renderCartDrawer() {
    ensureCartDrawer();
    const cart = getCart();
    const titleEl = document.getElementById('cart-drawer-title');
    const itemsEl = document.getElementById('cart-drawer-items');
    const subtotalEl = document.getElementById('cart-drawer-subtotal');
    const checkoutLink = document.getElementById('cart-checkout-link');

    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (titleEl) titleEl.textContent = `Your Bag (${totalCount})`;
    if (subtotalEl) subtotalEl.textContent = formatDA(subtotal);
    if (checkoutLink) {
      if (cart.length === 0) {
        checkoutLink.classList.add('opacity-50', 'pointer-events-none');
      } else {
        checkoutLink.classList.remove('opacity-50', 'pointer-events-none');
      }
    }

    if (!itemsEl) return;
    if (cart.length === 0) {
      itemsEl.innerHTML = `
        <div class="py-16 text-center space-y-3">
          <span class="material-symbols-outlined text-[40px] text-light-secondary">shopping_bag</span>
          <p class="font-title text-title-md text-light-on-surface">Your bag is empty</p>
          <p class="font-body text-body-sm text-light-secondary">Explore our sportswear and footwear to add items.</p>
          <a href="${url('storefront/shop.html')}" class="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-label text-label-md hover:bg-light-primary-container">Browse Shop</a>
        </div>
      `;
      return;
    }

    itemsEl.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="py-4 flex gap-gutter-md">
          <img src="${escapeHtml(resolveImg(item.image))}" alt="${escapeHtml(item.name)}" class="w-20 h-20 object-cover bg-light-surface-container-low shrink-0">
          <div class="flex-1 flex flex-col justify-between min-w-0">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <a href="${url(`storefront/product-details.html?id=${encodeURIComponent(item.productId)}`)}" class="font-title text-title-md text-light-on-surface hover:text-light-primary block truncate">${escapeHtml(item.name)}</a>
                <p class="font-body text-body-sm text-light-secondary">Size ${escapeHtml(item.size)} · ${escapeHtml(item.color)}</p>
              </div>
              <p class="font-label text-label-md text-light-on-surface tabular-nums shrink-0">${formatDA(item.price * item.qty)}</p>
            </div>
            <div class="flex items-center justify-between pt-2">
              <div class="inline-flex items-center border border-light-outline-variant rounded">
                <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity" class="px-2.5 py-1 font-label text-label-md hover:bg-light-surface-container">−</button>
                <span class="px-2.5 py-1 font-label text-label-sm tabular-nums">${item.qty}</span>
                <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity" class="px-2.5 py-1 font-label text-label-md hover:bg-light-surface-container">+</button>
              </div>
              <button type="button" data-cart-remove="${idx}" class="font-body text-body-sm text-light-secondary hover:text-light-error underline">Remove</button>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    itemsEl.querySelectorAll('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-cart-dec'));
        const list = getCart();
        if (list[i]) {
          if (list[i].qty > 1) list[i].qty -= 1;
          else list.splice(i, 1);
          saveCart(list);
          renderCartDrawer();
        }
      });
    });

    itemsEl.querySelectorAll('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-cart-inc'));
        const list = getCart();
        if (list[i]) {
          list[i].qty += 1;
          saveCart(list);
          renderCartDrawer();
        }
      });
    });

    itemsEl.querySelectorAll('[data-cart-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-cart-remove'));
        const list = getCart();
        const removed = list.splice(i, 1);
        saveCart(list);
        renderCartDrawer();
        if (removed[0]) showToast(`Removed ${removed[0].name} from bag`, 'info');
      });
    });
  }

  function openCart() {
    renderCartDrawer();
    const drawer = document.getElementById('cart-drawer');
    if (drawer) drawer.classList.remove('hidden');
  }

  function closeCart() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) drawer.classList.add('hidden');
  }

  // Search Modal (Storefront)
  function ensureSearchModal() {
    if (document.getElementById('ayadi-search-modal')) return;
    const modal = document.createElement('div');
    modal.id = 'ayadi-search-modal';
    modal.className = 'hidden fixed inset-0 z-50 bg-black/40 flex items-start justify-center pt-16 px-gutter-md';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Search products');
    modal.innerHTML = `
      <div class="w-full max-w-2xl bg-light-surface border border-light-outline-variant rounded-md overflow-hidden">
        <div class="p-gutter-md border-b border-light-outline-variant flex items-center gap-3">
          <span class="material-symbols-outlined text-[22px] text-light-secondary">search</span>
          <input id="ayadi-search-input" type="search" placeholder="Search shoes, hoodies, windbreakers..." class="flex-1 border-0 bg-transparent p-0 font-body text-body-lg text-light-on-surface focus:ring-0">
          <button type="button" data-search-close aria-label="Close search" class="w-9 h-9 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container">
            <span class="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <div id="ayadi-search-results" class="max-h-96 overflow-y-auto divide-y divide-light-outline-variant"></div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-search-close]')) {
        closeSearch();
      }
    });

    const input = document.getElementById('ayadi-search-input');
    input.addEventListener('input', () => renderSearchResults(input.value));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        window.location.href = url(`storefront/shop.html?q=${encodeURIComponent(input.value.trim())}`);
      }
    });
  }

  function renderSearchResults(query) {
    const resultsEl = document.getElementById('ayadi-search-results');
    if (!resultsEl) return;
    const q = (query || '').trim().toLowerCase();
    const products = getProducts();
    const filtered = q
      ? products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            (p.subtitle && p.subtitle.toLowerCase().includes(q))
        )
      : products.slice(0, 5);

    if (filtered.length === 0) {
      resultsEl.innerHTML = `<div class="p-gutter-lg text-center font-body text-body-md text-light-secondary">No products match "${escapeHtml(query)}".</div>`;
      return;
    }

    resultsEl.innerHTML = filtered
      .map((p) => {
        const displayPrice = p.salePrice || p.price;
        return `
          <a href="${url(`storefront/product-details.html?id=${encodeURIComponent(p.id)}`)}" class="flex items-center gap-gutter-md p-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <img src="${escapeHtml(resolveImg(p.image))}" alt="${escapeHtml(p.name)}" class="w-14 h-14 object-cover bg-light-surface-container-low shrink-0">
            <div class="flex-1 min-w-0">
              <p class="font-title text-title-md text-light-on-surface truncate">${escapeHtml(p.name)}</p>
              <p class="font-body text-body-sm text-light-secondary">${escapeHtml(p.subtitle || p.category)}</p>
            </div>
            <span class="font-label text-label-md text-light-on-surface tabular-nums shrink-0">${formatDA(displayPrice)}</span>
          </a>
        `;
      })
      .join('');
  }

  function openSearch() {
    ensureSearchModal();
    const modal = document.getElementById('ayadi-search-modal');
    const input = document.getElementById('ayadi-search-input');
    modal.classList.remove('hidden');
    renderSearchResults(input.value);
    setTimeout(() => input.focus(), 50);
  }

  function closeSearch() {
    const modal = document.getElementById('ayadi-search-modal');
    if (modal) modal.classList.add('hidden');
  }

  // Mobile Storefront Navigation Drawer
  function ensureMobileMenu() {
    if (document.getElementById('ayadi-mobile-menu')) return;
    const menu = document.createElement('div');
    menu.id = 'ayadi-mobile-menu';
    menu.className = 'hidden fixed inset-0 z-50 bg-black/40 flex justify-start';
    menu.setAttribute('role', 'dialog');
    menu.setAttribute('aria-modal', 'true');
    menu.setAttribute('aria-label', 'Mobile navigation');
    menu.innerHTML = `
      <div class="w-72 bg-light-surface h-full flex flex-col border-r border-light-outline-variant">
        <div class="h-16 px-gutter-lg border-b border-light-outline-variant flex items-center justify-between">
          <span class="font-headline text-headline-md text-light-primary uppercase">AYADI SHOP</span>
          <button type="button" data-menu-close aria-label="Close menu" class="w-9 h-9 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container">
            <span class="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <nav class="flex-1 p-gutter-md space-y-1">
          <a href="${url('index.html')}" class="block px-3 py-2.5 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">Home</a>
          <a href="${url('storefront/shop.html')}" class="block px-3 py-2.5 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">Shop All</a>
          <a href="${url('storefront/shop.html?cat=men')}" class="block px-3 py-2.5 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">Men</a>
          <a href="${url('storefront/shop.html?cat=women')}" class="block px-3 py-2.5 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">Women</a>
          <a href="${url('storefront/shop.html?cat=kids')}" class="block px-3 py-2.5 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">Kids</a>
          <a href="${url('storefront/checkout-cod.html')}" class="block px-3 py-2.5 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">Checkout (COD)</a>
          <div class="pt-3 mt-3 border-t border-light-outline-variant">
            <a href="${url('admin/dashboard.html')}" class="flex items-center gap-2 px-3 py-2.5 rounded font-label text-label-md text-light-primary hover:bg-light-surface-container-low">
              <span class="material-symbols-outlined text-[18px]">admin_panel_settings</span>
              <span>Admin Dashboard</span>
            </a>
          </div>
        </nav>
      </div>
    `;
    document.body.appendChild(menu);
    menu.addEventListener('click', (e) => {
      if (e.target === menu || e.target.closest('[data-menu-close]')) {
        menu.classList.add('hidden');
      }
    });
  }

  function openMobileMenu() {
    ensureMobileMenu();
    document.getElementById('ayadi-mobile-menu').classList.remove('hidden');
  }

  // Bind global storefront controls
  function initStorefrontShell() {
    updateCartBadges();

    document.querySelectorAll('[data-cart-trigger]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openCart();
      });
    });

    document.querySelectorAll('[data-search-trigger]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openSearch();
      });
    });

    document.querySelectorAll('[data-mobile-menu-trigger]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openMobileMenu();
      });
    });

    // Social links in footer
    document.querySelectorAll('a[href="#instagram"], a[href="#facebook"], a[href="#tiktok"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(`Ayadi Shop: ${link.textContent.trim()}`, 'info');
      });
    });
  }

  // Page: Storefront Homepage & Mobile Homepage
  function initHomePage() {
    document.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const productId = btn.getAttribute('data-quick-add');
        const product = getProductById(productId);
        addToCart(product);
        showToast(`Added ${product.name} to bag`);
        openCart();
      });
    });
  }

  // Page: Storefront Shop
  function initShopPage() {
    const grid = document.getElementById('shop-product-grid');
    const countEl = document.getElementById('shop-product-count');
    const titleEl = document.getElementById('shop-page-title');
    const sortSelect = document.getElementById('shop-sort-select');
    const catCheckboxes = Array.from(document.querySelectorAll('input[name="cat-filter"]'));
    const priceRadios = Array.from(document.querySelectorAll('input[name="price-filter"]'));
    const searchClearWrap = document.getElementById('shop-active-query');

    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    let urlQuery = (params.get('q') || '').trim();
    const urlCat = (params.get('cat') || '').trim().toLowerCase();

    if (urlCat) {
      catCheckboxes.forEach((cb) => {
        cb.checked = cb.value.toLowerCase() === urlCat;
      });
    }

    function updateSearchBanner() {
      if (!searchClearWrap) return;
      if (urlQuery) {
        searchClearWrap.classList.remove('hidden');
        searchClearWrap.innerHTML = `
          <span class="font-body text-body-sm text-light-secondary">Search: <strong class="text-light-on-surface">"${escapeHtml(urlQuery)}"</strong></span>
          <button type="button" id="clear-search-btn" class="font-label text-label-sm text-light-primary hover:underline ml-2">Clear</button>
        `;
        document.getElementById('clear-search-btn').addEventListener('click', () => {
          urlQuery = '';
          window.history.replaceState({}, '', url('storefront/shop.html'));
          renderShop();
        });
      } else {
        searchClearWrap.classList.add('hidden');
      }
    }

    function renderShop() {
      updateSearchBanner();
      const allProducts = getProducts();
      const checkedCats = catCheckboxes.filter((c) => c.checked).map((c) => c.value.toLowerCase());
      const useAllCats = checkedCats.includes('all') || checkedCats.length === 0;
      const selectedPrice = (priceRadios.find((r) => r.checked) || { value: 'all' }).value;
      const sortMode = sortSelect ? sortSelect.value : 'newest';

      let filtered = allProducts.filter((p) => {
        const pCat = p.category.toLowerCase();
        if (!useAllCats) {
          const matchesCat =
            checkedCats.includes(pCat) ||
            (pCat === 'unisex' && (checkedCats.includes('men') || checkedCats.includes('women')));
          if (!matchesCat) return false;
        }

        const effectivePrice = p.salePrice || p.price;
        if (selectedPrice === 'under-6000' && effectivePrice >= 6000) return false;
        if (selectedPrice === '6000-12000' && (effectivePrice < 6000 || effectivePrice > 12000)) return false;
        if (selectedPrice === 'over-12000' && effectivePrice <= 12000) return false;

        if (urlQuery) {
          const q = urlQuery.toLowerCase();
          const match =
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            (p.subtitle && p.subtitle.toLowerCase().includes(q));
          if (!match) return false;
        }
        return true;
      });

      if (sortMode === 'price-asc') {
        filtered.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
      } else if (sortMode === 'price-desc') {
        filtered.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
      } else {
        filtered.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      }

      if (titleEl) {
        if (!useAllCats && checkedCats.length === 1) {
          titleEl.textContent = `${checkedCats[0].toUpperCase()} COLLECTION`;
        } else {
          titleEl.textContent = 'ALL SPORTSWEAR & FOOTWEAR';
        }
      }

      if (countEl) {
        countEl.textContent = `${filtered.length} Product${filtered.length === 1 ? '' : 's'}`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full py-16 text-center bg-light-surface-container-low rounded-md p-gutter-lg space-y-3">
            <p class="font-title text-title-md text-light-on-surface">No matching products found</p>
            <p class="font-body text-body-sm text-light-secondary">Try adjusting your category or price filters.</p>
            <button type="button" id="reset-shop-filters" class="rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-label text-label-md hover:bg-light-primary-container">Reset Filters</button>
          </div>
        `;
        document.getElementById('reset-shop-filters').addEventListener('click', () => {
          urlQuery = '';
          catCheckboxes.forEach((c) => (c.checked = c.value === 'all'));
          priceRadios.forEach((r) => (r.checked = r.value === 'all'));
          if (sortSelect) sortSelect.value = 'newest';
          renderShop();
        });
        return;
      }

      grid.innerHTML = filtered
        .map((p) => {
          const hasSale = p.salePrice && p.salePrice > 0 && p.salePrice < p.price;
          const discount = hasSale ? Math.round(((p.price - p.salePrice) / p.price) * 100) : 0;
          const colorsCount = (p.colors && p.colors.length) || 1;
          const priceHtml = hasSale
            ? `<div class="flex items-center gap-2 mt-2">
                 <p class="font-label text-label-lg text-accent-text tabular-nums">${formatDA(p.salePrice)}</p>
                 <span class="font-body text-body-sm text-light-outline line-through tabular-nums">${formatDA(p.price)}</span>
               </div>`
            : `<p class="font-label text-label-lg text-light-on-surface mt-2 tabular-nums">${formatDA(p.price)}</p>`;

          return `
            <a href="${url(`storefront/product-details.html?id=${encodeURIComponent(p.id)}`)}" class="group flex flex-col h-full bg-light-surface">
              <div class="bg-light-surface-container-low aspect-square w-full overflow-hidden mb-3 relative">
                <img src="${escapeHtml(resolveImg(p.image))}" alt="${escapeHtml(p.name)}" class="w-full h-full object-cover transition-transform duration-state-change group-hover:scale-105">
                ${hasSale ? `<span class="absolute top-3 left-3 px-2.5 py-0.5 rounded-sm bg-accent text-on-accent font-label text-label-sm uppercase">Sale -${discount}%</span>` : ''}
                ${p.status === 'Out of Stock' ? `<span class="absolute top-3 right-3 px-2.5 py-0.5 rounded-sm bg-light-surface text-light-error border border-light-outline-variant font-label text-label-sm uppercase">Sold Out</span>` : ''}
              </div>
              <h3 class="font-title text-title-md text-light-on-surface">${escapeHtml(p.name)}</h3>
              <p class="font-body text-body-sm text-light-secondary">${escapeHtml(p.subtitle || p.category)} · ${colorsCount} ${colorsCount === 1 ? 'Color' : 'Colors'}</p>
              ${priceHtml}
            </a>
          `;
        })
        .join('');
    }

    catCheckboxes.forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.value === 'all' && cb.checked) {
          catCheckboxes.forEach((other) => {
            if (other !== cb) other.checked = false;
          });
        } else if (cb.value !== 'all' && cb.checked) {
          const allCb = catCheckboxes.find((c) => c.value === 'all');
          if (allCb) allCb.checked = false;
        }
        if (!catCheckboxes.some((c) => c.checked)) {
          const allCb = catCheckboxes.find((c) => c.value === 'all');
          if (allCb) allCb.checked = true;
        }
        renderShop();
      });
    });

    priceRadios.forEach((r) => r.addEventListener('change', renderShop));
    if (sortSelect) sortSelect.addEventListener('change', renderShop);

    renderShop();
  }

  // Page: Storefront Product Details
  function initProductPage() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id') || 'ayadi-stride-runner';
    const product = getProductById(productId);

    document.title = `${product.name} — Ayadi Shop`;

    const mainImg = document.getElementById('pdp-main-image');
    const thumbsWrap = document.getElementById('pdp-thumbnails');
    const categoryEl = document.getElementById('pdp-category');
    const titleEl = document.getElementById('pdp-title');
    const priceWrap = document.getElementById('pdp-price-wrap');
    const colorLabel = document.getElementById('pdp-color-label');
    const colorsWrap = document.getElementById('pdp-colors');
    const sizesWrap = document.getElementById('pdp-sizes');
    const descEl = document.getElementById('pdp-description');
    const qtyValue = document.getElementById('pdp-qty-value');
    const qtyDec = document.getElementById('pdp-qty-dec');
    const qtyInc = document.getElementById('pdp-qty-inc');
    const addBtn = document.getElementById('pdp-add-to-cart');

    let selectedColor = (product.colors && product.colors[0]) || 'Core Black';
    const availableSizes = (product.sizes || ['M']).filter(
      (s) => !(product.outOfStockSizes || []).includes(s)
    );
    let selectedSize = availableSizes.includes('42') ? '42' : availableSizes[0] || product.sizes[0];
    let quantity = 1;

    const gallery = product.colorImages && product.colorImages.length ? product.colorImages : [product.image];

    if (categoryEl) categoryEl.textContent = product.subtitle || `${product.category} Sportswear`;
    if (titleEl) titleEl.textContent = product.name;
    if (descEl) descEl.textContent = product.description || '';
    if (mainImg) {
      mainImg.src = resolveImg(gallery[0]);
      mainImg.alt = product.name;
    }

    if (priceWrap) {
      if (product.salePrice && product.salePrice < product.price) {
        priceWrap.innerHTML = `
          <div class="flex items-center gap-3 mt-3">
            <p class="font-title text-headline-md text-accent-text tabular-nums">${formatDA(product.salePrice)}</p>
            <span class="font-body text-body-lg text-light-outline line-through tabular-nums">${formatDA(product.price)}</span>
          </div>
        `;
      } else {
        priceWrap.innerHTML = `<p class="font-title text-headline-md text-light-on-surface mt-3 tabular-nums">${formatDA(product.price)}</p>`;
      }
    }

    function renderThumbs(activeIndex) {
      if (!thumbsWrap) return;
      thumbsWrap.innerHTML = gallery
        .map(
          (src, idx) => `
          <button type="button" data-thumb-idx="${idx}" class="aspect-square bg-light-surface-container-low ${idx === activeIndex ? 'border-2 border-light-primary' : 'border border-light-outline-variant'} overflow-hidden">
            <img src="${escapeHtml(resolveImg(src))}" alt="${escapeHtml(product.name)} view ${idx + 1}" class="w-full h-full object-cover">
          </button>
        `
        )
        .join('');
      thumbsWrap.querySelectorAll('[data-thumb-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.getAttribute('data-thumb-idx'));
          if (mainImg) mainImg.src = resolveImg(gallery[i]);
          renderThumbs(i);
        });
      });
    }

    function renderColors() {
      if (!colorsWrap) return;
      if (colorLabel) colorLabel.textContent = selectedColor;
      const colors = product.colors && product.colors.length ? product.colors : ['Standard'];
      colorsWrap.innerHTML = colors
        .map((c, idx) => {
          const img = gallery[idx] || gallery[0];
          const active = c === selectedColor;
          return `
            <button type="button" data-color-name="${escapeHtml(c)}" data-color-idx="${idx}" aria-label="${escapeHtml(c)}" class="w-12 h-12 bg-light-surface-container-low ${active ? 'border-2 border-light-primary' : 'border border-light-outline-variant'} overflow-hidden">
              <img src="${escapeHtml(resolveImg(img))}" alt="${escapeHtml(c)}" class="w-full h-full object-cover">
            </button>
          `;
        })
        .join('');
      colorsWrap.querySelectorAll('[data-color-name]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedColor = btn.getAttribute('data-color-name');
          const idx = Number(btn.getAttribute('data-color-idx')) % gallery.length;
          if (mainImg) mainImg.src = resolveImg(gallery[idx]);
          renderThumbs(idx);
          renderColors();
        });
      });
    }

    function renderSizes() {
      if (!sizesWrap) return;
      const sizes = product.sizes && product.sizes.length ? product.sizes : ['One Size'];
      const oos = product.outOfStockSizes || [];
      sizesWrap.innerHTML = sizes
        .map((s) => {
          const disabled = oos.includes(s);
          const active = s === selectedSize && !disabled;
          if (disabled) {
            return `<button type="button" disabled class="py-2.5 rounded border border-light-outline-variant bg-light-surface-container text-light-secondary line-through cursor-not-allowed font-label text-label-md tabular-nums">${escapeHtml(s)}</button>`;
          }
          return `<button type="button" data-size-val="${escapeHtml(s)}" class="py-2.5 rounded ${active ? 'border-2 border-light-primary bg-light-surface-container-low' : 'border border-light-outline-variant hover:border-light-primary'} font-label text-label-md tabular-nums">${escapeHtml(s)}</button>`;
        })
        .join('');
      sizesWrap.querySelectorAll('[data-size-val]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedSize = btn.getAttribute('data-size-val');
          renderSizes();
        });
      });
    }

    if (qtyDec) {
      qtyDec.addEventListener('click', () => {
        if (quantity > 1) {
          quantity -= 1;
          if (qtyValue) qtyValue.textContent = quantity;
        }
      });
    }
    if (qtyInc) {
      qtyInc.addEventListener('click', () => {
        if (quantity < 10) {
          quantity += 1;
          if (qtyValue) qtyValue.textContent = quantity;
        }
      });
    }

    if (addBtn) {
      if (product.status === 'Out of Stock') {
        addBtn.disabled = true;
        addBtn.classList.add('opacity-50', 'cursor-not-allowed');
        addBtn.querySelector('span').textContent = 'Out of Stock';
      } else {
        addBtn.addEventListener('click', () => {
          addToCart(product, { size: selectedSize, color: selectedColor, qty: quantity });
          showToast(`Added ${quantity} × ${product.name} (${selectedSize}) to bag`);
          openCart();
        });
      }
    }

    renderThumbs(0);
    renderColors();
    renderSizes();
  }

  // Page: Storefront Checkout COD
  function initCheckoutPage() {
    const itemsEl = document.getElementById('checkout-items');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const feeLabelEl = document.getElementById('checkout-fee-label');
    const feeValEl = document.getElementById('checkout-fee-val');
    const totalEl = document.getElementById('checkout-total');
    const submitBtn = document.getElementById('checkout-submit-btn');
    const submitBtnText = document.getElementById('checkout-submit-text');
    const wilayaSelect = document.getElementById('checkout-wilaya');
    const form = document.getElementById('checkout-form');
    const mainWrap = document.getElementById('checkout-main-grid');
    const successPanel = document.getElementById('checkout-success');

    if (!form) return;

    function getFeeForWilaya(code) {
      const settings = getSettings();
      return code === '16' || code === '09' ? settings.algerBlidaFee : settings.otherWilayaFee;
    }

    function renderCheckoutSummary() {
      const cart = getCart();
      const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      const wilayaOption = wilayaSelect.options[wilayaSelect.selectedIndex];
      const wilayaCode = wilayaSelect.value;
      const wilayaName = wilayaOption ? wilayaOption.text.split('(')[0].trim() : '16 — Alger';
      const fee = cart.length > 0 ? getFeeForWilaya(wilayaCode) : 0;
      const total = subtotal + fee;

      if (itemsEl) {
        if (cart.length === 0) {
          itemsEl.innerHTML = `<p class="py-4 font-body text-body-md text-light-secondary">Your bag is empty. <a href="${url('storefront/shop.html')}" class="text-light-primary underline">Return to shop</a>.</p>`;
        } else {
          itemsEl.innerHTML = cart
            .map(
              (item) => `
              <div class="py-3 flex items-center gap-3">
                <img src="${escapeHtml(resolveImg(item.image))}" alt="${escapeHtml(item.name)}" class="w-16 h-16 object-cover bg-light-surface shrink-0">
                <div class="flex-1 min-w-0">
                  <p class="font-title text-label-lg text-light-on-surface truncate">${escapeHtml(item.name)}</p>
                  <p class="font-body text-body-sm text-light-secondary">Size ${escapeHtml(item.size)} · Qty ${item.qty}</p>
                </div>
                <span class="font-label text-label-md text-light-on-surface tabular-nums shrink-0">${formatDA(item.price * item.qty)}</span>
              </div>
            `
            )
            .join('');
        }
      }

      if (subtotalEl) subtotalEl.textContent = formatDA(subtotal);
      if (feeLabelEl) feeLabelEl.textContent = `Delivery Fee (${wilayaName})`;
      if (feeValEl) feeValEl.textContent = formatDA(fee);
      if (totalEl) totalEl.textContent = formatDA(total);
      if (submitBtnText) submitBtnText.textContent = `Confirm Order — ${formatDA(total)}`;
      if (submitBtn) submitBtn.disabled = cart.length === 0;
    }

    if (wilayaSelect) {
      wilayaSelect.addEventListener('change', renderCheckoutSummary);
    }

    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        const nameInput = document.getElementById('checkout-name');
        const phoneInput = document.getElementById('checkout-phone');
        const communeInput = document.getElementById('checkout-commune');
        const addressInput = document.getElementById('checkout-address');

        const fields = [
          { el: nameInput, label: 'Full name' },
          { el: phoneInput, label: 'Phone number' },
          { el: communeInput, label: 'Commune / District' },
          { el: addressInput, label: 'Street Address' },
        ];

        for (const f of fields) {
          if (!f.el || !f.el.value.trim()) {
            showToast(`Please enter your ${f.label}`, 'error');
            if (f.el) f.el.focus();
            return;
          }
        }

        const cart = getCart();
        if (cart.length === 0) {
          showToast('Your bag is empty', 'error');
          return;
        }

        const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        const wilayaCode = wilayaSelect.value;
        const wilayaLabel = wilayaSelect.options[wilayaSelect.selectedIndex].text.split('(')[0].trim();
        const fee = getFeeForWilaya(wilayaCode);
        const total = subtotal + fee;

        const orders = getOrders();
        const nextNum = 1043 + Math.max(0, orders.length - 4);
        const newOrder = {
          id: `AYD-${nextNum}`,
          date: '10 Dec 2026',
          customer: nameInput.value.trim(),
          phone: phoneInput.value.trim(),
          wilaya: wilayaLabel,
          commune: communeInput.value.trim(),
          address: `${addressInput.value.trim()}, ${communeInput.value.trim()}, ${wilayaLabel}`,
          items: cart.map((c) => ({
            name: c.name,
            meta: `Size ${c.size} · ${c.color} · Qty ${c.qty}`,
            price: c.price * c.qty,
            image: c.image,
          })),
          subtotal,
          deliveryFee: fee,
          total,
          status: 'Pending',
        };

        orders.unshift(newOrder);
        saveOrders(orders);
        saveCart([]);

        if (mainWrap && successPanel) {
          mainWrap.classList.add('hidden');
          successPanel.classList.remove('hidden');
          document.getElementById('success-order-id').textContent = `#${newOrder.id}`;
          document.getElementById('success-order-total').textContent = formatDA(newOrder.total);
          document.getElementById('success-order-dest').textContent = newOrder.address;
        }
        showToast(`Order #${newOrder.id} confirmed!`);
      });
    }

    renderCheckoutSummary();
  }

  // Admin Shared Shell (Mobile Drawer, Notifications, Categories, Customers, Settings, Logout)
  function initAdminShell() {
    const mobileToggle = document.getElementById('admin-mobile-menu-btn');
    const sidebar = document.getElementById('admin-sidebar');
    if (mobileToggle && sidebar) {
      mobileToggle.addEventListener('click', () => {
        sidebar.classList.toggle('hidden');
        sidebar.classList.toggle('fixed');
        sidebar.classList.toggle('inset-y-0');
        sidebar.classList.toggle('left-0');
        sidebar.classList.toggle('z-50');
      });
    }

    // Notifications popover
    const notifBtn = document.getElementById('admin-notif-btn');
    if (notifBtn) {
      const popover = document.createElement('div');
      popover.id = 'admin-notif-popover';
      popover.className = 'hidden absolute right-0 top-12 w-80 bg-light-surface border border-light-outline-variant rounded-md shadow-sm z-40 overflow-hidden';
      notifBtn.parentElement.classList.add('relative');
      notifBtn.parentElement.appendChild(popover);

      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const orders = getOrders().filter((o) => o.status === 'Pending');
        const lowStock = getProducts().filter((p) => p.status !== 'In Stock');
        popover.innerHTML = `
          <div class="px-4 py-3 border-b border-light-outline-variant flex items-center justify-between">
            <span class="font-title text-label-lg text-light-on-surface">Notifications</span>
            <span class="font-label text-label-sm text-accent-text">${orders.length + lowStock.length} active</span>
          </div>
          <div class="divide-y divide-light-outline-variant max-h-72 overflow-y-auto">
            ${orders
              .map(
                (o) => `
                <a href="${url('admin/orders.html')}" class="block px-4 py-3 hover:bg-light-surface-container-low">
                  <p class="font-label text-label-md text-light-on-surface">Pending COD: #${escapeHtml(o.id)}</p>
                  <p class="font-body text-body-sm text-light-secondary">${escapeHtml(o.customer)} · ${formatDA(o.total)}</p>
                </a>
              `
              )
              .join('')}
            ${lowStock
              .map(
                (p) => `
                <a href="${url('admin/products.html')}" class="block px-4 py-3 hover:bg-light-surface-container-low">
                  <p class="font-label text-label-md text-warning">${escapeHtml(p.status)}: ${escapeHtml(p.name)}</p>
                  <p class="font-body text-body-sm text-light-secondary">Category: ${escapeHtml(p.category)}</p>
                </a>
              `
              )
              .join('')}
            ${orders.length === 0 && lowStock.length === 0 ? '<p class="p-4 font-body text-body-sm text-light-secondary">All caught up.</p>' : ''}
          </div>
        `;
        popover.classList.toggle('hidden');
      });

      document.addEventListener('click', (e) => {
        if (!popover.contains(e.target) && !notifBtn.contains(e.target)) {
          popover.classList.add('hidden');
        }
      });
    }

    // Shared Admin Info Modal for Categories / Customers / Settings / Logout
    function openAdminUtilityModal(title, bodyHtml) {
      let modal = document.getElementById('admin-utility-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'admin-utility-modal';
        modal.className = 'hidden fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-gutter-md';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.innerHTML = `
          <div class="bg-light-surface border border-light-outline-variant rounded-md w-full max-w-xl max-h-[85vh] overflow-y-auto p-gutter-lg space-y-gutter-md">
            <div class="flex items-center justify-between pb-3 border-b border-light-outline-variant">
              <h2 id="admin-utility-title" class="font-title text-title-lg text-light-on-surface"></h2>
              <button type="button" data-utility-close aria-label="Close modal" class="w-8 h-8 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container">
                <span class="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div id="admin-utility-body"></div>
          </div>
        `;
        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
          if (e.target === modal || e.target.closest('[data-utility-close]')) {
            modal.classList.add('hidden');
          }
        });
      }
      document.getElementById('admin-utility-title').textContent = title;
      document.getElementById('admin-utility-body').innerHTML = bodyHtml;
      modal.classList.remove('hidden');
    }

    document.querySelectorAll('a[href="#categories"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const products = getProducts();
        const counts = products.reduce((acc, p) => {
          acc[p.category] = (acc[p.category] || 0) + 1;
          return acc;
        }, {});
        const rows = Object.entries(counts)
          .map(
            ([cat, count]) => `
            <div class="flex items-center justify-between py-2.5">
              <span class="font-label text-label-md text-light-on-surface">${escapeHtml(cat)}</span>
              <div class="flex items-center gap-3">
                <span class="font-body text-body-sm text-light-secondary tabular-nums">${count} products</span>
                <a href="${url(`storefront/shop.html?cat=${encodeURIComponent(cat.toLowerCase())}`)}" class="font-label text-label-sm text-light-primary hover:underline">View</a>
              </div>
            </div>
          `
          )
          .join('');
        openAdminUtilityModal(
          'Product Categories',
          `<div class="divide-y divide-light-outline-variant">${rows}</div>
           <div class="pt-3 flex justify-end"><a href="${url('admin/products.html')}" class="rounded bg-light-primary text-light-on-primary px-4 py-2 font-label text-label-md">Manage Products</a></div>`
        );
      });
    });

    document.querySelectorAll('a[href="#customers"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const orders = getOrders();
        const rows = orders
          .map(
            (o) => `
            <div class="flex items-center justify-between py-2.5 gap-3">
              <div>
                <p class="font-label text-label-md text-light-on-surface">${escapeHtml(o.customer)}</p>
                <p class="font-body text-body-sm text-light-secondary tabular-nums">${escapeHtml(o.phone)} · ${escapeHtml(o.wilaya)}</p>
              </div>
              <span class="font-label text-label-md text-light-on-surface tabular-nums">${formatDA(o.total)}</span>
            </div>
          `
          )
          .join('');
        openAdminUtilityModal('COD Customers Directory', `<div class="divide-y divide-light-outline-variant">${rows}</div>`);
      });
    });

    document.querySelectorAll('a[href="#settings"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const s = getSettings();
        openAdminUtilityModal(
          'COD & Store Settings',
          `
          <form id="admin-settings-form" class="space-y-gutter-md">
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-md text-light-on-surface">Store Name</span>
              <input id="set-store-name" type="text" value="${escapeHtml(s.storeName)}" class="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md">
            </label>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label class="flex flex-col gap-1.5">
                <span class="font-label text-label-md text-light-on-surface">Alger & Blida Fee (DA)</span>
                <input id="set-alger-fee" type="number" value="${s.algerBlidaFee}" class="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md tabular-nums">
              </label>
              <label class="flex flex-col gap-1.5">
                <span class="font-label text-label-md text-light-on-surface">Other Wilayas Fee (DA)</span>
                <input id="set-other-fee" type="number" value="${s.otherWilayaFee}" class="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md tabular-nums">
              </label>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" data-utility-close class="px-4 py-2 rounded border border-light-outline-variant font-label text-label-md">Cancel</button>
              <button type="submit" class="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md">Save Settings</button>
            </div>
          </form>
          `
        );
        document.getElementById('admin-settings-form').addEventListener('submit', (ev) => {
          ev.preventDefault();
          saveSettings({
            ...s,
            storeName: document.getElementById('set-store-name').value.trim() || 'Ayadi Shop',
            algerBlidaFee: Number(document.getElementById('set-alger-fee').value) || 400,
            otherWilayaFee: Number(document.getElementById('set-other-fee').value) || 600,
          });
          document.getElementById('admin-utility-modal').classList.add('hidden');
          showToast('Store settings saved');
        });
      });
    });

    document.querySelectorAll('a[href="#logout"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openAdminUtilityModal(
          'Logout Admin Session',
          `<p class="font-body text-body-md text-light-secondary">Return to the Ayadi Shop customer storefront?</p>
           <div class="flex justify-end gap-2 pt-4">
             <button type="button" data-utility-close class="px-4 py-2 rounded border border-light-outline-variant font-label text-label-md">Stay Here</button>
             <a href="${url('index.html')}" class="px-4 py-2 rounded bg-light-error text-light-on-error font-label text-label-md">Exit to Storefront</a>
           </div>`
        );
      });
    });
  }

  function statusBadgeClasses(status) {
    switch (status) {
      case 'Pending':
        return 'bg-warning-container text-on-warning-container';
      case 'Confirmed':
      case 'Processing':
      case 'Shipped':
        return 'bg-light-secondary-container text-light-on-secondary-container';
      case 'Delivered':
        return 'bg-success-container text-on-success-container';
      case 'Cancelled':
        return 'bg-light-error-container text-light-on-error-container';
      default:
        return 'bg-light-surface-container text-light-on-surface';
    }
  }

  // Page: Admin Dashboard Overview
  function initAdminDashboard() {
    const orders = getOrders();
    const products = getProducts();

    const totalOrdersEl = document.getElementById('dash-total-orders');
    const pendingOrdersEl = document.getElementById('dash-pending-orders');
    const totalProductsEl = document.getElementById('dash-total-products');
    const totalRevenueEl = document.getElementById('dash-total-revenue');
    const recentBody = document.getElementById('dash-recent-orders');

    const pendingCount = orders.filter((o) => o.status === 'Pending').length;
    const revenueSum = orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + (o.total || 0), 0);

    // Combine baseline historical volume + live session orders cleanly
    const extraOrders = Math.max(0, orders.length - 4);
    if (totalOrdersEl) totalOrdersEl.textContent = String(148 + extraOrders);
    if (pendingOrdersEl) pendingOrdersEl.textContent = String(18 + pendingCount);
    if (totalProductsEl) totalProductsEl.textContent = String(products.length);
    if (totalRevenueEl) totalRevenueEl.textContent = formatDA(1429800 + revenueSum);

    if (recentBody) {
      recentBody.innerHTML = orders
        .slice(0, 5)
        .map(
          (o) => `
          <tr class="hover:bg-light-surface-container-low cursor-pointer" onclick="window.location.href='${url(`admin/orders.html?order=${encodeURIComponent(o.id)}`)}'">
            <td class="py-3.5 px-4 font-mono text-mono-md text-light-on-surface tabular-nums">#${escapeHtml(o.id)}</td>
            <td class="py-3.5 px-4 font-body text-body-md text-light-on-surface">${escapeHtml(o.customer)}</td>
            <td class="py-3.5 px-4 font-body text-body-md text-light-secondary">${escapeHtml(o.wilaya)}</td>
            <td class="py-3.5 px-4 font-label text-label-md text-light-on-surface tabular-nums">${formatDA(o.total)}</td>
            <td class="py-3.5 px-4"><span class="inline-flex px-2.5 py-0.5 rounded-full ${statusBadgeClasses(o.status)} font-label text-label-sm">${escapeHtml(o.status)}</span></td>
          </tr>
        `
        )
        .join('');
    }
  }

  // Page: Admin Orders Management
  function initAdminOrders() {
    const filterTabs = document.getElementById('orders-filter-tabs');
    const tableBody = document.getElementById('orders-table-body');
    const detailPanel = document.getElementById('order-detail-panel');

    if (!tableBody || !detailPanel) return;

    const params = new URLSearchParams(window.location.search);
    let activeFilter = 'All';
    let selectedOrderId = params.get('order') || getOrders()[0]?.id || 'AYD-1042';

    const statuses = ['All', 'Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

    function renderFilterTabs() {
      if (!filterTabs) return;
      const orders = getOrders();
      filterTabs.innerHTML = statuses
        .map((st) => {
          const count = st === 'All' ? orders.length : orders.filter((o) => o.status === st).length;
          const active = activeFilter === st;
          return `<button type="button" data-order-filter="${st}" class="px-3 py-1.5 rounded ${
            active
              ? 'bg-light-primary text-light-on-primary'
              : 'bg-light-surface border border-light-outline-variant text-light-secondary hover:border-light-primary'
          } font-label text-label-md transition-colors duration-state-change">${st} (${count})</button>`;
        })
        .join('');

      filterTabs.querySelectorAll('[data-order-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeFilter = btn.getAttribute('data-order-filter');
          renderOrders();
        });
      });
    }

    function renderOrderDetail(order) {
      if (!order) {
        detailPanel.innerHTML = `<p class="font-body text-body-md text-light-secondary">Select an order to inspect details.</p>`;
        return;
      }

      const statusOptions = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
      detailPanel.innerHTML = `
        <div class="flex items-center justify-between pb-3 border-b border-light-outline-variant">
          <div>
            <h2 class="font-title text-title-md text-light-on-surface font-mono tabular-nums">#${escapeHtml(order.id)}</h2>
            <p class="font-body text-body-sm text-light-secondary">${escapeHtml(order.date)} · Cash on Delivery</p>
          </div>
          <span class="inline-flex px-2.5 py-0.5 rounded-full ${statusBadgeClasses(order.status)} font-label text-label-sm">${escapeHtml(order.status)}</span>
        </div>

        <div class="space-y-1">
          <h3 class="font-label text-label-md text-light-secondary uppercase">Customer &amp; Delivery</h3>
          <p class="font-label text-label-lg text-light-on-surface">${escapeHtml(order.customer)}</p>
          <p class="font-body text-body-sm text-light-on-surface tabular-nums">${escapeHtml(order.phone)}</p>
          <p class="font-body text-body-sm text-light-secondary">${escapeHtml(order.address)}</p>
        </div>

        <div class="pt-3 border-t border-light-outline-variant space-y-3">
          <h3 class="font-label text-label-md text-light-secondary uppercase">Ordered Items</h3>
          ${order.items
            .map(
              (item) => `
              <div class="flex items-center gap-3">
                <img src="${escapeHtml(resolveImg(item.image))}" alt="${escapeHtml(item.name)}" class="w-12 h-12 object-cover bg-light-surface-container-low rounded-sm">
                <div class="flex-1 min-w-0">
                  <p class="font-label text-label-md text-light-on-surface truncate">${escapeHtml(item.name)}</p>
                  <p class="font-body text-body-sm text-light-secondary">${escapeHtml(item.meta)}</p>
                </div>
                <span class="font-label text-label-md text-light-on-surface tabular-nums shrink-0">${formatDA(item.price)}</span>
              </div>
            `
            )
            .join('')}
        </div>

        <div class="pt-3 border-t border-light-outline-variant space-y-1.5 font-body text-body-sm">
          <div class="flex justify-between text-light-secondary">
            <span>Subtotal</span>
            <span class="tabular-nums">${formatDA(order.subtotal)}</span>
          </div>
          <div class="flex justify-between text-light-secondary">
            <span>Delivery Fee (${escapeHtml(order.wilaya)})</span>
            <span class="tabular-nums">${formatDA(order.deliveryFee)}</span>
          </div>
          <div class="flex justify-between pt-2 border-t border-light-outline-variant font-title text-title-md text-light-on-surface">
            <span>Total (COD)</span>
            <span class="tabular-nums">${formatDA(order.total)}</span>
          </div>
        </div>

        <div class="pt-3 border-t border-light-outline-variant space-y-2">
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-md text-light-on-surface">Update Order Status</span>
            <select id="detail-status-select" class="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md">
              ${statusOptions
                .map((s) => `<option value="${s}" ${s === order.status ? 'selected' : ''}>${s}</option>`)
                .join('')}
            </select>
          </label>
          <button type="button" id="detail-save-status-btn" class="w-full rounded bg-light-primary text-light-on-primary py-2.5 font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change">
            Save Status
          </button>
        </div>
      `;

      document.getElementById('detail-save-status-btn').addEventListener('click', () => {
        const newStatus = document.getElementById('detail-status-select').value;
        const orders = getOrders();
        const target = orders.find((o) => o.id === order.id);
        if (target) {
          target.status = newStatus;
          saveOrders(orders);
          showToast(`Order #${order.id} updated to ${newStatus}`);
          renderOrders();
        }
      });
    }

    function renderOrders() {
      renderFilterTabs();
      const orders = getOrders();
      const filtered = activeFilter === 'All' ? orders : orders.filter((o) => o.status === activeFilter);

      if (!filtered.some((o) => o.id === selectedOrderId) && filtered.length > 0) {
        selectedOrderId = filtered[0].id;
      }

      if (filtered.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" class="py-10 text-center font-body text-body-md text-light-secondary">No orders in "${escapeHtml(activeFilter)}" status.</td></tr>`;
        renderOrderDetail(null);
        return;
      }

      tableBody.innerHTML = filtered
        .map((o) => {
          const isSelected = o.id === selectedOrderId;
          return `
            <tr class="${isSelected ? 'bg-light-surface-container-low' : 'hover:bg-light-surface-container-low'}">
              <td class="py-3.5 px-4 font-mono text-mono-md text-light-on-surface tabular-nums">#${escapeHtml(o.id)}</td>
              <td class="py-3.5 px-4 font-body text-body-md text-light-on-surface">${escapeHtml(o.customer)}</td>
              <td class="py-3.5 px-4 font-body text-body-sm text-light-secondary tabular-nums">${escapeHtml(o.phone)}</td>
              <td class="py-3.5 px-4 font-label text-label-md text-light-on-surface tabular-nums">${formatDA(o.total)}</td>
              <td class="py-3.5 px-4"><span class="inline-flex px-2.5 py-0.5 rounded-full ${statusBadgeClasses(o.status)} font-label text-label-sm">${escapeHtml(o.status)}</span></td>
              <td class="py-3.5 px-4 text-right">
                <button type="button" data-view-order="${escapeHtml(o.id)}" class="font-label text-label-md ${
                  isSelected ? 'text-light-primary underline' : 'text-light-secondary hover:text-light-primary'
                }">${isSelected ? 'Viewing' : 'View'}</button>
              </td>
            </tr>
          `;
        })
        .join('');

      tableBody.querySelectorAll('[data-view-order]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedOrderId = btn.getAttribute('data-view-order');
          renderOrders();
        });
      });

      const selectedOrder = filtered.find((o) => o.id === selectedOrderId) || filtered[0];
      renderOrderDetail(selectedOrder);
    }

    renderOrders();
  }

  // Page: Admin Products Management
  function initAdminProducts() {
    const searchInput = document.getElementById('admin-prod-search');
    const catSelect = document.getElementById('admin-prod-cat');
    const addBtn = document.getElementById('admin-add-product-btn');
    const tableBody = document.getElementById('admin-products-tbody');
    const modal = document.getElementById('product-modal');
    const modalTitle = document.getElementById('product-modal-title');
    const form = document.getElementById('product-modal-form');

    if (!tableBody || !modal || !form) return;

    let editingProductId = null;

    function productStatusBadge(status) {
      if (status === 'In Stock') return 'bg-success-container text-on-success-container';
      if (status === 'Low Stock') return 'bg-warning-container text-on-warning-container';
      return 'bg-light-error-container text-light-on-error-container';
    }

    function openProductModal(product) {
      if (product) {
        editingProductId = product.id;
        modalTitle.textContent = `Edit Product — ${product.name}`;
        document.getElementById('pm-name').value = product.name;
        document.getElementById('pm-category').value = product.category;
        document.getElementById('pm-description').value = product.description || '';
        document.getElementById('pm-price').value = product.price;
        document.getElementById('pm-sale-price').value = product.salePrice || '';
        document.getElementById('pm-status').value = product.status;
        document.getElementById('pm-sizes').value = (product.sizes || []).join(', ');
        document.getElementById('pm-colors').value = (product.colors || []).join(', ');
      } else {
        editingProductId = null;
        modalTitle.textContent = 'Add New Product';
        form.reset();
        document.getElementById('pm-sizes').value = 'S, M, L, XL';
        document.getElementById('pm-colors').value = 'Core Black, Emerald Green';
      }
      modal.classList.remove('hidden');
    }

    function closeProductModal() {
      modal.classList.add('hidden');
    }

    function renderProductsTable() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const cat = catSelect ? catSelect.value : 'All Categories';
      const products = getProducts();

      const filtered = products.filter((p) => {
        if (cat !== 'All Categories' && p.category !== cat) return false;
        if (q && !p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) return false;
        return true;
      });

      if (filtered.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" class="py-10 text-center font-body text-body-md text-light-secondary">No products match your filter.</td></tr>`;
        return;
      }

      tableBody.innerHTML = filtered
        .map((p) => {
          const displayPrice = p.salePrice || p.price;
          const isSale = p.salePrice && p.salePrice < p.price;
          return `
            <tr class="hover:bg-light-surface-container-low">
              <td class="py-3.5 px-4">
                <div class="flex items-center gap-3">
                  <img src="${escapeHtml(resolveImg(p.image))}" alt="${escapeHtml(p.name)}" class="w-11 h-11 object-cover bg-light-surface-container-low rounded-sm">
                  <span class="font-label text-label-md text-light-on-surface">${escapeHtml(p.name)}</span>
                </div>
              </td>
              <td class="py-3.5 px-4 font-body text-body-md text-light-secondary">${escapeHtml(p.category)}</td>
              <td class="py-3.5 px-4 font-label text-label-md ${isSale ? 'text-accent-text' : 'text-light-on-surface'} tabular-nums">${formatDA(displayPrice)}</td>
              <td class="py-3.5 px-4"><span class="inline-flex px-2.5 py-0.5 rounded-full ${productStatusBadge(p.status)} font-label text-label-sm">${escapeHtml(p.status)}</span></td>
              <td class="py-3.5 px-4 text-right space-x-2">
                <button type="button" data-edit-prod="${escapeHtml(p.id)}" class="font-label text-label-md text-light-on-surface hover:underline">Edit</button>
                <button type="button" data-del-prod="${escapeHtml(p.id)}" class="font-label text-label-md text-light-error hover:underline">Delete</button>
              </td>
            </tr>
          `;
        })
        .join('');

      tableBody.querySelectorAll('[data-edit-prod]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-edit-prod');
          const p = getProducts().find((item) => item.id === id);
          if (p) openProductModal(p);
        });
      });

      tableBody.querySelectorAll('[data-del-prod]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-del-prod');
          const list = getProducts();
          const target = list.find((item) => item.id === id);
          if (!target) return;
          const next = list.filter((item) => item.id !== id);
          saveProducts(next);
          renderProductsTable();
          showToast(`Deleted "${target.name}"`, 'info');
        });
      });
    }

    if (addBtn) addBtn.addEventListener('click', () => openProductModal(null));
    if (searchInput) searchInput.addEventListener('input', renderProductsTable);
    if (catSelect) catSelect.addEventListener('change', renderProductsTable);

    modal.querySelectorAll('[data-pm-close]').forEach((btn) => {
      btn.addEventListener('click', closeProductModal);
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProductModal();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('pm-name').value.trim();
      const category = document.getElementById('pm-category').value;
      const description = document.getElementById('pm-description').value.trim();
      const price = Number(document.getElementById('pm-price').value);
      const saleRaw = document.getElementById('pm-sale-price').value.trim();
      const salePrice = saleRaw ? Number(saleRaw) : null;
      const status = document.getElementById('pm-status').value;
      const sizes = document
        .getElementById('pm-sizes')
        .value.split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const colors = document
        .getElementById('pm-colors')
        .value.split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      if (!name || !price || price <= 0) {
        showToast('Please enter a valid product name and price', 'error');
        return;
      }

      const products = getProducts();
      if (editingProductId) {
        const idx = products.findIndex((p) => p.id === editingProductId);
        if (idx !== -1) {
          products[idx] = {
            ...products[idx],
            name,
            category,
            description,
            price,
            salePrice,
            status,
            sizes: sizes.length ? sizes : ['One Size'],
            colors: colors.length ? colors : ['Standard'],
          };
          saveProducts(products);
          showToast(`Updated "${name}"`);
        }
      } else {
        const slug =
          name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') +
          '-' +
          Date.now().toString().slice(-4);
        products.unshift({
          id: slug,
          name,
          subtitle: `${category} Sportswear`,
          category,
          price,
          salePrice,
          status,
          sizes: sizes.length ? sizes : ['One Size'],
          outOfStockSizes: [],
          colors: colors.length ? colors : ['Standard'],
          colorImages: [IMAGES.strideRunner],
          image: IMAGES.strideRunner,
          description: description || 'Quality Ayadi Shop athletic gear.',
          soldCount: 0,
          createdAt: Date.now(),
        });
        saveProducts(products);
        showToast(`Added "${name}" to catalog`);
      }

      closeProductModal();
      renderProductsTable();
    });

    renderProductsTable();
  }

  // Global Escape key closes any open overlay
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeSearch();
      const menu = document.getElementById('ayadi-mobile-menu');
      if (menu) menu.classList.add('hidden');
      const pm = document.getElementById('product-modal');
      if (pm) pm.classList.add('hidden');
      const um = document.getElementById('admin-utility-modal');
      if (um) um.classList.add('hidden');
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-page');
    if (['home', 'mobile-home', 'shop', 'product'].includes(page)) {
      initStorefrontShell();
    }
    if (page === 'home' || page === 'mobile-home') initHomePage();
    if (page === 'shop') initShopPage();
    if (page === 'product') initProductPage();
    if (page === 'checkout') initCheckoutPage();
    if (['admin-dashboard', 'admin-orders', 'admin-products'].includes(page)) {
      initAdminShell();
    }
    if (page === 'admin-dashboard') initAdminDashboard();
    if (page === 'admin-orders') initAdminOrders();
    if (page === 'admin-products') initAdminProducts();
  });
})();
