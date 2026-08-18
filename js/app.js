/* ==========================================================================
   INTI PARICHAYAM - Master Client Application Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // State
  let cart = JSON.parse(localStorage.getItem("inti_cart")) || [];
  let wishlist = JSON.parse(localStorage.getItem("inti_wishlist")) || [];
  let reviewsList = JSON.parse(localStorage.getItem("inti_reviews")) || INTI_DATA.reviews;
  let currentCategory = "all";
  let activeSlide = 0;
  let slideInterval;

  // DOM Elements
  const productsGrid = document.getElementById("productsGrid");
  const categoryCirclesGrid = document.getElementById("categoryCirclesGrid");
  const bannerSliderContainer = document.getElementById("bannerSliderContainer");
  const cartIconBtn = document.getElementById("cartIconBtn");
  const wishlistIconBtn = document.getElementById("wishlistIconBtn");
  const searchIconBtn = document.getElementById("searchIconBtn");
  const cartDrawerBackdrop = document.getElementById("cartDrawerBackdrop");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartCountBadges = document.querySelectorAll(".cart-count-badge");
  const wishlistCountBadge = document.getElementById("wishlistCountBadge");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const cartTotalEl = document.getElementById("cartTotal");
  const sendWhatsAppCartBtn = document.getElementById("sendWhatsAppCartBtn");
  const localitySelect = document.getElementById("localitySelect");
  const reviewsGrid = document.getElementById("reviewsGrid");
  const writeReviewBtn = document.getElementById("writeReviewBtn");
  const reviewModalBackdrop = document.getElementById("reviewModalBackdrop");
  const closeReviewModalBtn = document.getElementById("closeReviewModalBtn");
  const reviewForm = document.getElementById("reviewForm");
  const faqAccordionList = document.getElementById("faqAccordionList");
  const searchModalBackdrop = document.getElementById("searchModalBackdrop");
  const closeSearchModalBtn = document.getElementById("closeSearchModalBtn");
  const searchInput = document.getElementById("searchInput");
  const searchResultsGrid = document.getElementById("searchResultsGrid");
  const toastContainer = document.getElementById("toastContainer");

  // Initial Initialization
  initBannerSlider();
  renderCategories();
  renderProducts();
  renderReviews();
  renderFAQs();
  populateLocalities();
  updateCartUI();
  updateWishlistUI();

  // 1. Banner Carousel Slider
  function initBannerSlider() {
    if (!bannerSliderContainer) return;
    renderSlides();

    const prevBtn = document.getElementById("sliderPrevBtn");
    const nextBtn = document.getElementById("sliderNextBtn");

    if (prevBtn) prevBtn.addEventListener("click", () => changeSlide(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => changeSlide(1));

    startAutoSlide();
  }

  function renderSlides() {
    bannerSliderContainer.innerHTML = INTI_DATA.banners
      .map(
        (b, i) => `
        <div class="banner-slide ${i === activeSlide ? "active" : ""}">
          <img src="${b.image}" alt="${b.title}" class="banner-slide-img" />
          <div class="banner-overlay"></div>
          <div class="banner-content-box">
            <h1 class="banner-title">${b.title}</h1>
            <p class="banner-subtitle">${b.subtitle}</p>
            <a href="#bestsellers" class="btn-banner-cta">${b.linkText}</a>
          </div>
        </div>
      `
      )
      .join("");
  }

  function changeSlide(direction) {
    const total = INTI_DATA.banners.length;
    activeSlide = (activeSlide + direction + total) % total;
    renderSlides();
    resetAutoSlide();
  }

  function startAutoSlide() {
    slideInterval = setInterval(() => {
      changeSlide(1);
    }, 5000);
  }

  function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
  }

  // 2. Render Category Circles
  function renderCategories() {
    if (!categoryCirclesGrid) return;
    categoryCirclesGrid.innerHTML = INTI_DATA.categories
      .filter((c) => c.id !== "all")
      .map(
        (c) => `
        <a href="#bestsellers" class="cat-circle-card" data-category="${c.id}">
          <div class="cat-circle-img-box">
            <img src="${c.image}" alt="${c.name}" loading="lazy" />
          </div>
          <span class="cat-circle-name">${c.icon} ${c.name}</span>
        </a>
      `
      )
      .join("");

    categoryCirclesGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".cat-circle-card");
      if (!card) return;
      currentCategory = card.dataset.category;
      renderProducts();
    });
  }

  // 3. Render Product Cards Grid
  function renderProducts() {
    if (!productsGrid) return;
    const filtered =
      currentCategory === "all"
        ? INTI_DATA.products
        : INTI_DATA.products.filter((p) => p.categoryId === currentCategory);

    productsGrid.innerHTML = filtered
      .map((p) => {
        const isLiked = wishlist.includes(p.id);
        return `
        <div class="product-card-crusant" data-id="${p.id}">
          <div class="pr-image-ctn">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            <button class="pr-wishlist-btn ${isLiked ? "active" : ""}" data-id="${p.id}" aria-label="Add to Wishlist">
              ${isLiked ? "❤️" : "🤍"}
            </button>
          </div>
          <div class="pr-card-content">
            <h3 class="pr-title">${p.name}</h3>
            <span class="pr-weight-text">${p.weight}</span>
            
            <div class="pr-price-row">
              <span class="pr-sale-price">₹${p.salePrice}</span>
              <s class="pr-mrp-price">₹${p.mrp}</s>
            </div>

            <div class="pr-actions">
              <button class="btn-add-cart-crusant" data-id="${p.id}">
                🛒 Add to Box
              </button>
              <button class="btn-buy-wa-crusant" data-id="${p.id}">
                💬 WhatsApp
              </button>
            </div>
          </div>
        </div>
      `;
      })
      .join("");
  }

  // Event Delegation for Products Grid
  if (productsGrid) {
    productsGrid.addEventListener("click", (e) => {
      const addCartBtn = e.target.closest(".btn-add-cart-crusant");
      const buyWaBtn = e.target.closest(".btn-buy-wa-crusant");
      const wishlistBtn = e.target.closest(".pr-wishlist-btn");

      if (addCartBtn) {
        addToCart(addCartBtn.dataset.id);
      } else if (buyWaBtn) {
        triggerSingleWhatsApp(buyWaBtn.dataset.id);
      } else if (wishlistBtn) {
        toggleWishlist(wishlistBtn.dataset.id);
      }
    });
  }

  function triggerSingleWhatsApp(productId) {
    const product = INTI_DATA.products.find((p) => p.id === productId);
    if (!product) return;

    const message = `Hi Inti Parichayam! 🍪 I want to order *${product.name}* (${product.weight}) for ₹${product.salePrice}. Please share fresh batch delivery details!`;
    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/${INTI_DATA.phoneNumber}?text=${encoded}`;

    showToast(`Redirecting to WhatsApp for ${product.name}...`);
    window.open(waUrl, "_blank");
  }

  // 4. Wishlist Management
  function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    const product = INTI_DATA.products.find((p) => p.id === productId);

    if (index > -1) {
      wishlist.splice(index, 1);
      showToast(`Removed from Wishlist`);
    } else {
      wishlist.push(productId);
      showToast(`Added ${product ? product.name : "item"} to Wishlist ❤️`);
    }

    localStorage.setItem("inti_wishlist", JSON.stringify(wishlist));
    updateWishlistUI();
    renderProducts();
  }

  function updateWishlistUI() {
    if (wishlistCountBadge) {
      wishlistCountBadge.textContent = wishlist.length;
    }
  }

  // 5. Cart Management
  function addToCart(productId) {
    const product = INTI_DATA.products.find((p) => p.id === productId);
    if (!product) return;

    const existingIndex = cart.findIndex((item) => item.id === productId);
    if (existingIndex > -1) {
      cart[existingIndex].qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }

    saveCart();
    updateCartUI();
    showToast(`Added 1x ${product.name} to your box! 📦`);
  }

  function updateCartQuantity(productId, delta) {
    const index = cart.findIndex((item) => item.id === productId);
    if (index > -1) {
      cart[index].qty += delta;
      if (cart[index].qty <= 0) {
        cart.splice(index, 1);
      }
    }
    saveCart();
    updateCartUI();
  }

  function saveCart() {
    localStorage.setItem("inti_cart", JSON.stringify(cart));
  }

  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountBadges.forEach((b) => (b.textContent = totalCount));

    if (cartItemsContainer) {
      if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
          <div style="text-align:center; margin:auto; padding:2rem 0;">
            <span style="font-size:3.5rem; display:block; margin-bottom:0.5rem;">🍪</span>
            <p style="font-weight:700; color:var(--text-dark);">Your Box is Empty!</p>
            <p style="font-size:0.85rem; color:var(--text-muted);">Select your favorite pure butter cookie jars to start.</p>
          </div>
        `;
      } else {
        cartItemsContainer.innerHTML = cart
          .map((item) => {
            const product = INTI_DATA.products.find((p) => p.id === item.id);
            if (!product) return "";
            return `
              <div class="cart-item">
                <img src="${product.image}" alt="${product.name}" />
                <div class="cart-item-details">
                  <div class="cart-item-title">${product.name}</div>
                  <div class="cart-item-price">₹${product.salePrice * item.qty}</div>
                  <div class="cart-item-controls">
                    <button class="qty-btn minus" data-id="${product.id}">-</button>
                    <span class="qty-val">${item.qty}</span>
                    <button class="qty-btn plus" data-id="${product.id}">+</button>
                  </div>
                </div>
              </div>
            `;
          })
          .join("");
      }
    }

    const subtotal = cart.reduce((sum, item) => {
      const product = INTI_DATA.products.find((p) => p.id === item.id);
      return sum + (product ? product.salePrice * item.qty : 0);
    }, 0);

    const isFreeShipping = subtotal >= INTI_DATA.freeShippingThreshold || subtotal === 0;
    const deliveryFee = subtotal === 0 ? 0 : isFreeShipping ? 0 : INTI_DATA.defaultDeliveryFee;
    const grandTotal = subtotal + deliveryFee;

    if (cartSubtotalEl) cartSubtotalEl.textContent = `₹${subtotal}`;
    if (cartTotalEl) cartTotalEl.textContent = `₹${grandTotal}`;
  }

  if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", (e) => {
      if (e.target.classList.contains("plus")) {
        updateCartQuantity(e.target.dataset.id, 1);
      } else if (e.target.classList.contains("minus")) {
        updateCartQuantity(e.target.dataset.id, -1);
      }
    });
  }

  // Localities Populate
  function populateLocalities() {
    if (!localitySelect) return;
    localitySelect.innerHTML = INTI_DATA.localities
      .map((loc) => `<option value="${loc}">${loc}</option>`)
      .join("");
  }

  // Cart Drawer Controls
  if (cartIconBtn) {
    cartIconBtn.addEventListener("click", () => {
      cartDrawerBackdrop.classList.add("active");
    });
  }
  if (closeCartBtn) {
    closeCartBtn.addEventListener("click", () => {
      cartDrawerBackdrop.classList.remove("active");
    });
  }
  if (cartDrawerBackdrop) {
    cartDrawerBackdrop.addEventListener("click", (e) => {
      if (e.target === cartDrawerBackdrop) {
        cartDrawerBackdrop.classList.remove("active");
      }
    });
  }

  // Consolidated WhatsApp Cart Checkout
  if (sendWhatsAppCartBtn) {
    sendWhatsAppCartBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        showToast("Please add items to your box first! 🍪");
        return;
      }

      let subtotal = 0;
      let orderLines = cart
        .map((item) => {
          const product = INTI_DATA.products.find((p) => p.id === item.id);
          if (!product) return "";
          const itemTotal = product.salePrice * item.qty;
          subtotal += itemTotal;
          return `• ${item.qty}x ${product.name} (₹${itemTotal})`;
        })
        .join("\n");

      const selectedLoc = localitySelect ? localitySelect.value : "Hyderabad";
      const isFreeShipping = subtotal >= INTI_DATA.freeShippingThreshold;
      const deliveryFee = isFreeShipping ? 0 : INTI_DATA.defaultDeliveryFee;
      const grandTotal = subtotal + deliveryFee;

      const message = 
`*New Order - Inti Parichayam Website* 🍪
-----------------------------------
${orderLines}
-----------------------------------
*Subtotal:* ₹${subtotal}
*Delivery Fee:* ${isFreeShipping ? "FREE (Above ₹499)" : `₹${deliveryFee}`}
*Total Amount:* ₹${grandTotal}

*Delivery Area:* ${selectedLoc}, Hyderabad
*Payment:* UPI / Cash on Delivery

Please confirm availability & fresh batch delivery details!`;

      const encoded = encodeURIComponent(message);
      const waUrl = `https://wa.me/${INTI_DATA.phoneNumber}?text=${encoded}`;

      showToast("Opening WhatsApp with order summary...");
      window.open(waUrl, "_blank");
    });
  }

  // 6. Render Customer Reviews Grid & Modal
  function renderReviews() {
    if (!reviewsGrid) return;
    reviewsGrid.innerHTML = reviewsList
      .map(
        (r) => `
        <div class="review-card-crusant">
          <div>
            <div class="review-card-stars">${"⭐".repeat(r.rating)}</div>
            <p class="review-card-comment">"${r.comment}"</p>
          </div>
          <div class="review-card-author">
            <div>
              <strong>${r.author}</strong> (${r.location})
              <div style="font-size:0.75rem; color:#888;">Item: ${r.product || "Cookies"}</div>
            </div>
            ${r.verified ? `<span style="color:#059669; font-weight:700;">✓ Verified Hyd Buyer</span>` : ""}
          </div>
        </div>
      `
      )
      .join("");
  }

  if (writeReviewBtn && reviewModalBackdrop) {
    writeReviewBtn.addEventListener("click", () => {
      reviewModalBackdrop.classList.add("active");
    });
  }

  if (closeReviewModalBtn) {
    closeReviewModalBtn.addEventListener("click", () => {
      reviewModalBackdrop.classList.remove("active");
    });
  }

  if (reviewForm) {
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("reviewAuthorInput").value;
      const location = document.getElementById("reviewLocInput").value;
      const comment = document.getElementById("reviewCommentInput").value;
      const rating = parseInt(document.getElementById("reviewRatingSelect").value);

      const newReview = {
        id: Date.now(),
        rating,
        author: name,
        location: location || "Hyderabad",
        comment,
        product: "Pure Butter Jar",
        date: "Just now",
        verified: true
      };

      reviewsList.unshift(newReview);
      localStorage.setItem("inti_reviews", JSON.stringify(reviewsList));
      renderReviews();

      reviewModalBackdrop.classList.remove("active");
      reviewForm.reset();
      showToast("Thank you! Your review has been published ⭐");
    });
  }

  // 7. Render FAQ Accordion
  function renderFAQs() {
    if (!faqAccordionList) return;
    faqAccordionList.innerHTML = INTI_DATA.faqs
      .map(
        (faq, i) => `
        <div class="faq-item ${i === 0 ? "active" : ""}">
          <button class="faq-question-btn">
            <span>❓ ${faq.q}</span>
            <span class="toggle-icon">+</span>
          </button>
          <div class="faq-answer-content">
            <p>${faq.a}</p>
          </div>
        </div>
      `
      )
      .join("");

    faqAccordionList.addEventListener("click", (e) => {
      const qBtn = e.target.closest(".faq-question-btn");
      if (!qBtn) return;
      const item = qBtn.parentElement;
      item.classList.toggle("active");
    });
  }

  // 8. Instant Search Modal
  if (searchIconBtn) {
    searchIconBtn.addEventListener("click", () => {
      searchModalBackdrop.classList.add("active");
      if (searchInput) searchInput.focus();
    });
  }
  if (closeSearchModalBtn) {
    closeSearchModalBtn.addEventListener("click", () => {
      searchModalBackdrop.classList.remove("active");
    });
  }
  if (searchModalBackdrop) {
    searchModalBackdrop.addEventListener("click", (e) => {
      if (e.target === searchModalBackdrop) {
        searchModalBackdrop.classList.remove("active");
      }
    });
  }

  if (searchInput && searchResultsGrid) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      if (!query) {
        searchResultsGrid.innerHTML = "";
        return;
      }

      const matches = INTI_DATA.products.filter(
        (p) => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)
      );

      if (matches.length === 0) {
        searchResultsGrid.innerHTML = `<p style="color:var(--text-muted); padding:1rem; text-align:center;">No cookie jars found matching "${query}".</p>`;
      } else {
        searchResultsGrid.innerHTML = matches
          .map(
            (p) => `
            <div style="display:flex; align-items:center; gap:1rem; padding:0.75rem; border-bottom:1px solid #EEE; cursor:pointer;" onclick="window.open('https://wa.me/${INTI_DATA.phoneNumber}?text=${encodeURIComponent(`Hi Inti Parichayam! I want to order ${p.name}`)}', '_blank')">
              <img src="${p.image}" alt="${p.name}" style="width:50px; height:50px; object-fit:cover; border-radius:4px;" />
              <div>
                <div style="font-weight:700; font-size:0.9rem;">${p.name}</div>
                <div style="color:var(--button-accent); font-weight:800; font-size:0.85rem;">₹${p.salePrice} <s style="color:#999; font-weight:400;">₹${p.mrp}</s></div>
              </div>
            </div>
          `
          )
          .join("");
      }
    });
  }

  // 9. Toast Feedback
  function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `✨ ${message}`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }
});
