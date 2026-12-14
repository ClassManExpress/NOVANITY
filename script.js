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
