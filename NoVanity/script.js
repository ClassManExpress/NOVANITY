<<<<<<< HEAD
const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("[data-navigation]");
const hero = document.querySelector(".hero");
const shark = document.querySelector(".shark--hero");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const mobileNavigation = window.matchMedia("(max-width: 767px)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

const decodeContactValue = (encodedValue) => {
  const bytes = Uint8Array.from(atob(encodedValue), (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
};

const emailContact = document.querySelector("[data-email-contact]");
if (emailContact) {
  emailContact.textContent =
    `${decodeContactValue("Y29udGF0bw==")} [at] ` +
    `${decodeContactValue("bm92YW5pdHkuY29t").replace(".", " [dot] ")}`;
}

const productDetail = document.querySelector('[data-component="product-detail"]');
if (productDetail) {
  const colorSelect = productDetail.querySelector("[data-product-color]");
  const sizeSelect = productDetail.querySelector("[data-product-size]");
  const quantityInput = productDetail.querySelector("[data-product-quantity]");
  const priceDisplay = productDetail.querySelector("[data-product-price-display]");
  const productStatus = productDetail.querySelector("[data-product-status]");
  const productStatusText = productDetail.querySelector("[data-product-status-text]");
  const configMessage = productDetail.querySelector("[data-product-config-message]");
  const addToCartButton = productDetail.querySelector("[data-add-to-cart]");
  const cartSection = document.querySelector("[data-cart-section]");
  const cartItemsElement = document.querySelector("[data-cart-items]");
  const cartSubtotal = document.querySelector("[data-cart-subtotal]");
  const checkoutForm = document.querySelector("[data-checkout-form]");
  const checkoutConfirmation = document.querySelector("[data-checkout-confirmation]");

  if (
    colorSelect instanceof HTMLSelectElement &&
    sizeSelect instanceof HTMLSelectElement &&
    quantityInput instanceof HTMLInputElement &&
    priceDisplay instanceof HTMLElement &&
    productStatus instanceof HTMLElement &&
    productStatusText instanceof HTMLElement &&
    configMessage instanceof HTMLElement &&
    addToCartButton instanceof HTMLButtonElement &&
    cartSection instanceof HTMLElement &&
    cartItemsElement instanceof HTMLElement &&
    cartSubtotal instanceof HTMLElement &&
    checkoutForm instanceof HTMLFormElement &&
    checkoutConfirmation instanceof HTMLElement
  ) {
    const productName = productDetail.dataset.productName || "";
    const productSku = productDetail.dataset.productSku || "";
    const currency = productDetail.dataset.productCurrency || "BRL";
    const productPriceText = productDetail.dataset.productPrice?.trim() || "";
    const productPrice = productPriceText ? Number(productPriceText) : Number.NaN;
    const colors = (productDetail.dataset.productColors || "")
      .split(",")
      .map((color) => color.trim())
      .filter(Boolean);
    const sizes = (productDetail.dataset.productSizes || "")
      .split(",")
      .map((size) => size.trim())
      .filter(Boolean);
    const stockText = productDetail.dataset.productStock?.trim() || "";
    const stock = stockText ? Number(stockText) : null;
    const hasValidPrice = Number.isFinite(productPrice) && productPrice > 0;
    const hasValidStock = stock === null || (Number.isInteger(stock) && stock >= 0);
    const cartItems = [];

    const formatPrice = (value) =>
      value.toLocaleString("pt-BR", { style: "currency", currency });
    const populateSelect = (select, options, placeholder) => {
      select.replaceChildren(new Option(placeholder, ""));
      options.forEach((option) => select.add(new Option(option, option)));
      select.disabled = options.length === 0;
    };

    populateSelect(colorSelect, colors, colors.length ? "Selecione uma cor" : "Cores a definir");
    populateSelect(sizeSelect, sizes, sizes.length ? "Selecione um tamanho" : "Tamanhos a definir");

    if (hasValidPrice) {
      priceDisplay.textContent = formatPrice(productPrice);
    }

    const updatePurchaseState = () => {
      const quantity = Number(quantityInput.value);
      const currentCartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
      const validQuantity =
        Number.isInteger(quantity) &&
        quantity > 0 &&
        (stock === null || currentCartQuantity + quantity <= stock);
      const catalogReady =
        hasValidPrice && colors.length > 0 && sizes.length > 0 && hasValidStock && stock !== 0;
      const variantSelected = Boolean(colorSelect.value && sizeSelect.value);

      addToCartButton.disabled = !catalogReady || !validQuantity || !variantSelected;
      if (!hasValidPrice) {
        productStatusText.textContent = "Preço ainda não cadastrado";
        configMessage.textContent = "Informe um preço válido para liberar a compra.";
      } else if (!hasValidStock) {
        productStatusText.textContent = "Estoque cadastrado de forma inválida";
        configMessage.textContent = "Revise o estoque no cadastro do produto.";
      } else if (stock === 0) {
        productStatusText.textContent = "Produto sem estoque";
        configMessage.textContent = "Este produto não pode ser adicionado ao carrinho.";
      } else if (!colors.length || !sizes.length) {
        productStatusText.textContent = "Opções do produto ainda não cadastradas";
        configMessage.textContent = "Cadastre as cores e os tamanhos disponíveis para liberar a compra.";
      } else if (!validQuantity) {
        productStatusText.textContent = "Quantidade indisponível";
        configMessage.textContent =
          stock === null
            ? "Informe uma quantidade inteira maior que zero."
            : `Você pode adicionar mais ${Math.max(stock - currentCartQuantity, 0)} unidade(s).`;
      } else {
        productStatusText.textContent = "Produto configurado";
        configMessage.textContent = variantSelected
          ? "Opções selecionadas. Adicione o produto ao carrinho para revisar o pedido."
          : "Selecione uma cor e um tamanho para continuar.";
      }

      return catalogReady && validQuantity && variantSelected;
    };

    const renderCart = () => {
      cartItemsElement.replaceChildren();
      let subtotal = 0;

      cartItems.forEach((item, index) => {
        const row = document.createElement("article");
        row.className = "product-cart__item";

        const details = document.createElement("div");
        details.className = "product-cart__item-details";
        const name = document.createElement("h3");
        name.textContent = item.name;
        const variant = document.createElement("p");
        variant.textContent = `Ref. ${item.sku} · ${item.color} · ${item.size} · ${item.quantity} un.`;
        details.append(name, variant);

        const lineTotal = item.price * item.quantity;
        subtotal += lineTotal;
        const amount = document.createElement("strong");
        amount.className = "product-cart__item-total";
        amount.textContent = formatPrice(lineTotal);

        const removeButton = document.createElement("button");
        removeButton.className = "product-cart__remove";
        removeButton.type = "button";
        removeButton.textContent = "Remover";
        removeButton.setAttribute("aria-label", `Remover ${item.name} do carrinho`);
        removeButton.addEventListener("click", () => {
          cartItems.splice(index, 1);
          renderCart();
          updatePurchaseState();
        });

        row.append(details, amount, removeButton);
        cartItemsElement.append(row);
      });

      cartSubtotal.textContent = formatPrice(subtotal);
      cartSection.hidden = cartItems.length === 0;
      checkoutConfirmation.textContent = "";
    };

    [colorSelect, sizeSelect, quantityInput].forEach((input) => {
      input.addEventListener("change", updatePurchaseState);
      input.addEventListener("input", updatePurchaseState);
    });

    addToCartButton.addEventListener("click", () => {
      if (!updatePurchaseState()) return;

      const quantity = Number(quantityInput.value);
      const existingItem = cartItems.find(
        (item) => item.color === colorSelect.value && item.size === sizeSelect.value
      );
      const currentCartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
      if (stock !== null && currentCartQuantity + quantity > stock) {
        productStatusText.textContent = `A quantidade máxima disponível é ${stock}.`;
        return;
      }

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cartItems.push({
          name: productName,
          sku: productSku,
          color: colorSelect.value,
          size: sizeSelect.value,
          quantity,
          price: productPrice,
        });
      }

      renderCart();
      cartSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!cartItems.length || !checkoutForm.reportValidity()) return;

      const customerName = new FormData(checkoutForm).get("customerName");
      checkoutConfirmation.textContent =
        `Pré-pedido revisado para ${customerName}. Nenhum dado foi enviado e nenhuma cobrança foi processada.`;
    });

    updatePurchaseState();
  }
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const whatsappLink = event.target.closest("[data-whatsapp-message]");
  if (whatsappLink) {
    event.preventDefault();
    const phone = decodeContactValue("NTUxMTk3NjgxMDc0NQ==");
    const destination = new URL(`https://wa.me/${phone}`);
    destination.searchParams.set("text", whatsappLink.getAttribute("data-whatsapp-message") || "");

    const externalLink = document.createElement("a");
    externalLink.href = destination.href;
    externalLink.target = "_blank";
    externalLink.rel = "noopener noreferrer nofollow";
    document.body.append(externalLink);
    externalLink.click();
    externalLink.remove();
    return;
  }

  const addressLink = event.target.closest("[data-address-reveal]");
  if (addressLink) {
    event.preventDefault();
    addressLink.textContent = decodeContactValue("UnVhIEcuIFBlcmVpcmEsIFPDo28gUGF1bG8=");
    addressLink.setAttribute("aria-expanded", "true");
  }
});

const closeMenu = () => {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  navigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
};

if (header) {
  const updateHeader = () => {
    header.classList.toggle("is-compact", window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    navigation.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  mobileNavigation.addEventListener("change", (event) => {
    if (!event.matches) closeMenu();
  });
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  document.body.classList.add("js-ready");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

if (
  hero &&
  shark &&
  finePointer.matches &&
  !mobileNavigation.matches &&
  !reducedMotion.matches
) {
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frameId = 0;

  const renderParallax = () => {
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;
    shark.style.translate = `${currentX}px ${currentY}px`;

    if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
      frameId = window.requestAnimationFrame(renderParallax);
    } else {
      frameId = 0;
    }
  };

  hero.addEventListener(
    "pointermove",
    (event) => {
      const bounds = hero.getBoundingClientRect();
      targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 18;
      targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 12;

      if (!frameId) frameId = window.requestAnimationFrame(renderParallax);
    },
    { passive: true }
  );

  hero.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    if (!frameId) frameId = window.requestAnimationFrame(renderParallax);
  });

  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      shark.style.translate = "0px 0px";
    }
  });
}
=======
const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("[data-navigation]");
const hero = document.querySelector(".hero");
const shark = document.querySelector(".shark--hero");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const mobileNavigation = window.matchMedia("(max-width: 767px)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

const decodeContactValue = (encodedValue) => {
  const bytes = Uint8Array.from(atob(encodedValue), (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
};

const emailContact = document.querySelector("[data-email-contact]");
if (emailContact) {
  emailContact.textContent =
    `${decodeContactValue("Y29udGF0bw==")} [at] ` +
    `${decodeContactValue("bm92YW5pdHkuY29t").replace(".", " [dot] ")}`;
}

const productDetail = document.querySelector('[data-component="product-detail"]');
if (productDetail) {
  const colorSelect = productDetail.querySelector("[data-product-color]");
  const sizeSelect = productDetail.querySelector("[data-product-size]");
  const quantityInput = productDetail.querySelector("[data-product-quantity]");
  const priceDisplay = productDetail.querySelector("[data-product-price-display]");
  const productStatus = productDetail.querySelector("[data-product-status]");
  const productStatusText = productDetail.querySelector("[data-product-status-text]");
  const configMessage = productDetail.querySelector("[data-product-config-message]");
  const addToCartButton = productDetail.querySelector("[data-add-to-cart]");
  const cartSection = document.querySelector("[data-cart-section]");
  const cartItemsElement = document.querySelector("[data-cart-items]");
  const cartSubtotal = document.querySelector("[data-cart-subtotal]");
  const checkoutForm = document.querySelector("[data-checkout-form]");
  const checkoutConfirmation = document.querySelector("[data-checkout-confirmation]");

  if (
    colorSelect instanceof HTMLSelectElement &&
    sizeSelect instanceof HTMLSelectElement &&
    quantityInput instanceof HTMLInputElement &&
    priceDisplay instanceof HTMLElement &&
    productStatus instanceof HTMLElement &&
    productStatusText instanceof HTMLElement &&
    configMessage instanceof HTMLElement &&
    addToCartButton instanceof HTMLButtonElement &&
    cartSection instanceof HTMLElement &&
    cartItemsElement instanceof HTMLElement &&
    cartSubtotal instanceof HTMLElement &&
    checkoutForm instanceof HTMLFormElement &&
    checkoutConfirmation instanceof HTMLElement
  ) {
    const productName = productDetail.dataset.productName || "";
    const productSku = productDetail.dataset.productSku || "";
    const currency = productDetail.dataset.productCurrency || "BRL";
    const productPriceText = productDetail.dataset.productPrice?.trim() || "";
    const productPrice = productPriceText ? Number(productPriceText) : Number.NaN;
    const colors = (productDetail.dataset.productColors || "")
      .split(",")
      .map((color) => color.trim())
      .filter(Boolean);
    const sizes = (productDetail.dataset.productSizes || "")
      .split(",")
      .map((size) => size.trim())
      .filter(Boolean);
    const stockText = productDetail.dataset.productStock?.trim() || "";
    const stock = stockText ? Number(stockText) : null;
    const hasValidPrice = Number.isFinite(productPrice) && productPrice > 0;
    const hasValidStock = stock === null || (Number.isInteger(stock) && stock >= 0);
    const cartItems = [];

    const formatPrice = (value) =>
      value.toLocaleString("pt-BR", { style: "currency", currency });
    const populateSelect = (select, options, placeholder) => {
      select.replaceChildren(new Option(placeholder, ""));
      options.forEach((option) => select.add(new Option(option, option)));
      select.disabled = options.length === 0;
    };

    populateSelect(colorSelect, colors, colors.length ? "Selecione uma cor" : "Cores a definir");
    populateSelect(sizeSelect, sizes, sizes.length ? "Selecione um tamanho" : "Tamanhos a definir");

    if (hasValidPrice) {
      priceDisplay.textContent = formatPrice(productPrice);
    }

    const updatePurchaseState = () => {
      const quantity = Number(quantityInput.value);
      const currentCartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
      const validQuantity =
        Number.isInteger(quantity) &&
        quantity > 0 &&
        (stock === null || currentCartQuantity + quantity <= stock);
      const catalogReady =
        hasValidPrice && colors.length > 0 && sizes.length > 0 && hasValidStock && stock !== 0;
      const variantSelected = Boolean(colorSelect.value && sizeSelect.value);

      addToCartButton.disabled = !catalogReady || !validQuantity || !variantSelected;
      if (!hasValidPrice) {
        productStatusText.textContent = "Preço ainda não cadastrado";
        configMessage.textContent = "Informe um preço válido para liberar a compra.";
      } else if (!hasValidStock) {
        productStatusText.textContent = "Estoque cadastrado de forma inválida";
        configMessage.textContent = "Revise o estoque no cadastro do produto.";
      } else if (stock === 0) {
        productStatusText.textContent = "Produto sem estoque";
        configMessage.textContent = "Este produto não pode ser adicionado ao carrinho.";
      } else if (!colors.length || !sizes.length) {
        productStatusText.textContent = "Opções do produto ainda não cadastradas";
        configMessage.textContent = "Cadastre as cores e os tamanhos disponíveis para liberar a compra.";
      } else if (!validQuantity) {
        productStatusText.textContent = "Quantidade indisponível";
        configMessage.textContent =
          stock === null
            ? "Informe uma quantidade inteira maior que zero."
            : `Você pode adicionar mais ${Math.max(stock - currentCartQuantity, 0)} unidade(s).`;
      } else {
        productStatusText.textContent = "Produto configurado";
        configMessage.textContent = variantSelected
          ? "Opções selecionadas. Adicione o produto ao carrinho para revisar o pedido."
          : "Selecione uma cor e um tamanho para continuar.";
      }

      return catalogReady && validQuantity && variantSelected;
    };

    const renderCart = () => {
      cartItemsElement.replaceChildren();
      let subtotal = 0;

      cartItems.forEach((item, index) => {
        const row = document.createElement("article");
        row.className = "product-cart__item";

        const details = document.createElement("div");
        details.className = "product-cart__item-details";
        const name = document.createElement("h3");
        name.textContent = item.name;
        const variant = document.createElement("p");
        variant.textContent = `Ref. ${item.sku} · ${item.color} · ${item.size} · ${item.quantity} un.`;
        details.append(name, variant);

        const lineTotal = item.price * item.quantity;
        subtotal += lineTotal;
        const amount = document.createElement("strong");
        amount.className = "product-cart__item-total";
        amount.textContent = formatPrice(lineTotal);

        const removeButton = document.createElement("button");
        removeButton.className = "product-cart__remove";
        removeButton.type = "button";
        removeButton.textContent = "Remover";
        removeButton.setAttribute("aria-label", `Remover ${item.name} do carrinho`);
        removeButton.addEventListener("click", () => {
          cartItems.splice(index, 1);
          renderCart();
          updatePurchaseState();
        });

        row.append(details, amount, removeButton);
        cartItemsElement.append(row);
      });

      cartSubtotal.textContent = formatPrice(subtotal);
      cartSection.hidden = cartItems.length === 0;
      checkoutConfirmation.textContent = "";
    };

    [colorSelect, sizeSelect, quantityInput].forEach((input) => {
      input.addEventListener("change", updatePurchaseState);
      input.addEventListener("input", updatePurchaseState);
    });

    addToCartButton.addEventListener("click", () => {
      if (!updatePurchaseState()) return;

      const quantity = Number(quantityInput.value);
      const existingItem = cartItems.find(
        (item) => item.color === colorSelect.value && item.size === sizeSelect.value
      );
      const currentCartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
      if (stock !== null && currentCartQuantity + quantity > stock) {
        productStatusText.textContent = `A quantidade máxima disponível é ${stock}.`;
        return;
      }

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cartItems.push({
          name: productName,
          sku: productSku,
          color: colorSelect.value,
          size: sizeSelect.value,
          quantity,
          price: productPrice,
        });
      }

      renderCart();
      cartSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!cartItems.length || !checkoutForm.reportValidity()) return;

      const customerName = new FormData(checkoutForm).get("customerName");
      checkoutConfirmation.textContent =
        `Pré-pedido revisado para ${customerName}. Nenhum dado foi enviado e nenhuma cobrança foi processada.`;
    });

    updatePurchaseState();
  }
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const whatsappLink = event.target.closest("[data-whatsapp-message]");
  if (whatsappLink) {
    event.preventDefault();
    const phone = decodeContactValue("NTUxMTk3NjgxMDc0NQ==");
    const destination = new URL(`https://wa.me/${phone}`);
    destination.searchParams.set("text", whatsappLink.getAttribute("data-whatsapp-message") || "");

    const externalLink = document.createElement("a");
    externalLink.href = destination.href;
    externalLink.target = "_blank";
    externalLink.rel = "noopener noreferrer nofollow";
    document.body.append(externalLink);
    externalLink.click();
    externalLink.remove();
    return;
  }

  const addressLink = event.target.closest("[data-address-reveal]");
  if (addressLink) {
    event.preventDefault();
    addressLink.textContent = decodeContactValue("UnVhIEcuIFBlcmVpcmEsIFPDo28gUGF1bG8=");
    addressLink.setAttribute("aria-expanded", "true");
  }
});

const closeMenu = () => {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  navigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
};

if (header) {
  const updateHeader = () => {
    header.classList.toggle("is-compact", window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    navigation.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  mobileNavigation.addEventListener("change", (event) => {
    if (!event.matches) closeMenu();
  });
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  document.body.classList.add("js-ready");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

if (
  hero &&
  shark &&
  finePointer.matches &&
  !mobileNavigation.matches &&
  !reducedMotion.matches
) {
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frameId = 0;

  const renderParallax = () => {
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;
    shark.style.translate = `${currentX}px ${currentY}px`;

    if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
      frameId = window.requestAnimationFrame(renderParallax);
    } else {
      frameId = 0;
    }
  };

  hero.addEventListener(
    "pointermove",
    (event) => {
      const bounds = hero.getBoundingClientRect();
      targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 18;
      targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 12;

      if (!frameId) frameId = window.requestAnimationFrame(renderParallax);
    },
    { passive: true }
  );

  hero.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    if (!frameId) frameId = window.requestAnimationFrame(renderParallax);
  });

  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      shark.style.translate = "0px 0px";
    }
  });
}
>>>>>>> 9873bf1 (Atualização do projeto NOVANITY)
