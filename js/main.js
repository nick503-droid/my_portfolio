/** Manual galleries: keyboard, touch and controls, without automatic rotation. */
const galleryControllers = new WeakMap();

document.querySelectorAll("[data-gallery]").forEach((gallery) => {
  const slides = [...gallery.querySelectorAll(".gallery-slide")];
  const choices = [...gallery.querySelectorAll("[data-gallery-index]")];
  const counter = gallery.querySelector(".gallery-count");
  let current = 0;
  let touchStart = null;
  let suppressClickUntil = 0;

  const show = (index) => {
    const focusWasInSlide = slides[current].contains(document.activeElement);
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
    });
    choices.forEach((choice, i) => {
      if (i === current) choice.setAttribute("aria-current", "true");
      else choice.removeAttribute("aria-current");
    });
    counter.textContent = `${current + 1} / ${slides.length}`;
    gallery.dataset.galleryActive = String(current);
    if (focusWasInSlide)
      slides[current]
        .querySelector("a, button")
        ?.focus({ preventScroll: true });
  };

  gallery.querySelectorAll("[data-gallery-step]").forEach((button) => {
    button.addEventListener("click", () =>
      show(current + Number(button.dataset.galleryStep)),
    );
  });
  choices.forEach((button) => {
    button.addEventListener("click", () =>
      show(Number(button.dataset.galleryIndex)),
    );
  });
  gallery.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      show(current + (event.key === "ArrowRight" ? 1 : -1));
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      show(event.key === "Home" ? 0 : slides.length - 1);
    }
  });
  gallery.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length !== 1) {
        touchStart = null;
        return;
      }
      const touch = event.touches[0];
      touchStart = { x: touch.clientX, y: touch.clientY };
    },
    { passive: true },
  );
  gallery.addEventListener(
    "touchend",
    (event) => {
      if (!touchStart || !event.changedTouches.length) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStart.x;
      const dy = touch.clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        show(current + (dx < 0 ? 1 : -1));
        suppressClickUntil = performance.now() + 500;
      }
    },
    { passive: true },
  );
  gallery.addEventListener(
    "touchcancel",
    () => {
      touchStart = null;
    },
    { passive: true },
  );
  gallery.addEventListener(
    "click",
    (event) => {
      if (performance.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true,
  );
  show(0);
  galleryControllers.set(gallery, {
    show,
    get current() {
      return current;
    },
  });
});

/** Native dialogs provide an inert background; Tab also wraps within controls. */
const modalTriggers = new WeakMap();
let savedOverflow = "";

document.querySelectorAll("[data-modal]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const modal = document.getElementById(trigger.dataset.modal);
    if (!(modal instanceof HTMLDialogElement) || modal.open) return;
    modalTriggers.set(modal, trigger);
    savedOverflow = document.body.style.overflow;
    const cardGallery = trigger
      .closest("article")
      ?.querySelector("[data-gallery]");
    const modalGallery = modal.querySelector("[data-gallery]");
    galleryControllers
      .get(modalGallery)
      ?.show(galleryControllers.get(cardGallery)?.current ?? 0);
    modal.showModal();
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-content").scrollTop = 0;
  });
});

document.querySelectorAll("dialog.modal").forEach((modal) => {
  modal
    .querySelector("[data-close-modal]")
    .addEventListener("click", () => modal.close());
  // Keep Tab inside the dialog, including dialogs with just one close control.
  modal.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const controls = [
      ...modal.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ].filter((element) => element.getClientRects().length > 0);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  // The full-screen dialog surrounds the content; clicking that area dismisses it.
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
  // This also runs when the browser closes the dialog with Escape.
  modal.addEventListener("close", () => {
    document.body.style.overflow = savedOverflow;
    modalTriggers.get(modal)?.focus({ preventScroll: true });
  });
});

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

if (
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
  "IntersectionObserver" in window
) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  document.querySelectorAll("main > section:not(#home)").forEach((section) => {
    observer.observe(section);
  });
}
