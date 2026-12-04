// Certificate controls are intentionally self-contained and use direct inline handlers.
(function () {
  const byId = (id) => document.getElementById(id);
  window.toggleCertificates = function () {
    const panel = byId("otherCertificates");
    const button = byId("allCertificatesToggle");
    if (!panel || !button) return;
    const show = panel.hidden || panel.style.display === "none" || panel.classList.contains("is-hidden");
    panel.hidden = !show;
    panel.classList.toggle("is-hidden", !show);
    panel.style.display = show ? "grid" : "none";
    panel.setAttribute("aria-hidden", String(!show));
    button.setAttribute("aria-expanded", String(show));
    const label = button.querySelector(".toggle-label");
    const arrow = button.querySelector(".toggle-arrow");
    if (label) label.textContent = show ? "Hide Other Certificates" : "All Certificates";
    if (arrow) arrow.textContent = show ? "↑" : "↓";
  };
  window.openCertificate = function (button) {
    const modal = byId("certificateLightbox");
    const image = byId("certificateLightboxImage");
    const caption = byId("certificateLightboxCaption");
    if (!modal || !image || !caption) return;
    const source = button.getAttribute("data-certificate");
    if (!source) return;
    image.onerror = function () { caption.textContent = "Certificate image could not be loaded. Please check the assets folder."; };
    image.onload = function () { caption.textContent = button.getAttribute("data-title") || "Certificate"; };
    image.src = source;
    image.alt = button.getAttribute("data-title") || "Certificate";
    caption.textContent = "Loading certificate…";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  window.closeCertificate = function () {
    const modal = byId("certificateLightbox");
    const image = byId("certificateLightboxImage");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (image) { image.removeAttribute("src"); image.onerror = null; image.onload = null; }
    document.body.style.overflow = "";
  };
  document.addEventListener("click", function (event) {
    const modal = byId("certificateLightbox");
    if (modal && event.target === modal) window.closeCertificate();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") window.closeCertificate();
  });
  document.addEventListener("DOMContentLoaded", function () {
    const panel = byId("otherCertificates");
    if (panel) { panel.hidden = true; panel.style.display = "none"; panel.classList.add("is-hidden"); }
  });
})();
