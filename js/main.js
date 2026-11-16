/** Native dialogs provide keyboard focus containment and an inert background. */
const modalTriggers = new WeakMap();
let savedOverflow = "";

document.querySelectorAll("[data-modal]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const modal = document.getElementById(trigger.dataset.modal);
    if (!(modal instanceof HTMLDialogElement) || modal.open) return;
    modalTriggers.set(modal, trigger);
    savedOverflow = document.body.style.overflow;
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
