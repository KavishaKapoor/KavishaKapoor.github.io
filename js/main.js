/* =========================================================
   MAIN ENTRY SCRIPT FOR index.html
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initAnimations();
  initResume();
  initContactForm();
  renderFeaturedCertificatesPreview();
  initAvatarUploader();
});

function renderFeaturedCertificatesPreview() {
  const grid = document.getElementById("certPreviewGrid");
  if (!grid || typeof DEFAULT_CERTIFICATES === "undefined") return;

  const previewItems = DEFAULT_CERTIFICATES.slice(0, 4);
  grid.innerHTML = previewItems
    .map(
      (cert) => `
      <div class="mini-cert-card">
        <span>${cert.year} · ${cert.category}</span>
        <h5>${cert.title}</h5>
        <p>${cert.issuer}</p>
      </div>
    `
    )
    .join("");
}

function initAvatarUploader() {
  const input = document.getElementById("photoUpload");
  const heroImg = document.getElementById("heroAvatar");
  const aboutImg = document.getElementById("aboutAvatar");

  const savedAvatar = localStorage.getItem("kavisha_custom_avatar");
  if (savedAvatar) {
    if (heroImg) heroImg.src = savedAvatar;
    if (aboutImg) aboutImg.src = savedAvatar;
  }

  if (input) {
    input.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        localStorage.setItem("kavisha_custom_avatar", reader.result);
        if (heroImg) heroImg.src = reader.result;
        if (aboutImg) aboutImg.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }
}
