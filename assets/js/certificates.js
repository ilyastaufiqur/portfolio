(() => {
  const section = document.querySelector(".itr-certificates");
  if (!section) return;

  const modal = section.querySelector(".itr-cert-modal");
  const modalImage = section.querySelector(".itr-cert-modal__image");
  const closeButton = section.querySelector(".itr-cert-modal__close");
  let previousFocus = null;

  function openPreview(src) {
    if (!src || !modal || !modalImage) return;
    previousFocus = document.activeElement;
    modalImage.src = src;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeButton?.focus();
  }

  function closePreview() {
    if (!modal) return;
    modal.hidden = true;
    modalImage.src = "";
    document.body.style.overflow = "";
    previousFocus?.focus();
  }

  section.querySelectorAll("[data-certificate-preview]").forEach((button) => {
    button.addEventListener("click", () => {
      openPreview(button.getAttribute("data-certificate-preview"));
    });
  });

  closeButton?.addEventListener("click", closePreview);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closePreview();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) closePreview();
  });
})();
