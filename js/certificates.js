/* =========================================================
   DEDICATED CERTIFICATE VAULT CONTROLLER (certificates.html)
   ========================================================= */
const STORAGE_KEY = "kavisha_uploaded_certificates_v1";
let activeFilter = "All";
let searchQuery = "";

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  renderCertificatesVault();
  initCertificateControls();
});

function getAllCertificates() {
  const uploaded = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  return [...uploaded, ...DEFAULT_CERTIFICATES];
}

function renderCertificatesVault() {
  const grid = document.getElementById("certVaultGrid");
  if (!grid) return;

  const all = getAllCertificates();
  const filtered = all.filter((cert) => {
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Uploaded" && cert.isUploaded) ||
      cert.category === activeFilter;

    const q = searchQuery.toLowerCase();
    const matchesSearch =
      cert.title.toLowerCase().includes(q) ||
      cert.issuer.toLowerCase().includes(q) ||
      cert.description.toLowerCase().includes(q);

    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color:var(--muted-text); grid-column:1/-1; text-align:center; padding:40px;">No certificates matched your filter. Click "Upload Certificate" to add new credentials.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (cert) => `
      <div class="vault-card">
        <div class="vault-thumb">
          <span class="vault-cat-tag">${cert.category} · ${cert.year}</span>
          ${
            cert.image
              ? `<img src="${cert.image}" alt="${cert.title}" />`
              : `<i class="bx bxs-certification"></i>`
          }
        </div>
        <div class="vault-body">
          <h3>${cert.title}</h3>
          <p><strong>${cert.issuer}</strong><br/>${cert.description}</p>
          <div class="vault-footer">
            <button class="btn-box small-btn" onclick="viewCertificate('${cert.id}')">Inspect</button>
            ${
              cert.isUploaded
                ? `<button class="btn-box btn-outline small-btn" onclick="deleteCertificate('${cert.id}')">Remove</button>`
                : ""
            }
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function initCertificateControls() {
  const searchInput = document.getElementById("certSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderCertificatesVault();
    });
  }

  const pills = document.querySelectorAll("#certFilterPills .pill");
  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeFilter = pill.getAttribute("data-filter");
      renderCertificatesVault();
    });
  });

  const openUploadBtn = document.getElementById("openUploadModalBtn");
  if (openUploadBtn) {
    openUploadBtn.addEventListener("click", () => openModal("uploadCertModal"));
  }

  const uploadForm = document.getElementById("uploadCertForm");
  if (uploadForm) {
    uploadForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("newCertTitle").value.trim();
      const issuer = document.getElementById("newCertIssuer").value.trim();
      const year = document.getElementById("newCertYear").value.trim();
      const category = document.getElementById("newCertCategory").value;
      const link = document.getElementById("newCertLink").value.trim();
      const fileInput = document.getElementById("newCertFile");

      const saveCert = (imageData) => {
        const uploaded = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        uploaded.unshift({
          id: "upload-" + Date.now(),
          title,
          issuer,
          year,
          category,
          description: "Uploaded certificate credential.",
          image: imageData,
          link,
          isUploaded: true
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(uploaded));
        uploadForm.reset();
        closeModal("uploadCertModal");
        renderCertificatesVault();
      };

      if (fileInput && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = () => saveCert(reader.result);
        reader.readAsDataURL(fileInput.files[0]);
      } else {
        saveCert("");
      }
    });
  }

  const exportBtn = document.getElementById("exportCertsJsonBtn");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const dataStr =
        "data:text/json;charset=utf-8," +
        encodeURIComponent(JSON.stringify(getAllCertificates(), null, 2));
      const dlAnchor = document.createElement("a");
      dlAnchor.setAttribute("href", dataStr);
      dlAnchor.setAttribute("download", "kavisha-certificates-backup.json");
      document.body.appendChild(dlAnchor);
      dlAnchor.click();
      dlAnchor.remove();
    });
  }
}

function viewCertificate(certId) {
  const cert = getAllCertificates().find((c) => c.id === certId);
  const viewerBody = document.getElementById("certViewerBody");
  if (!cert || !viewerBody) return;

  viewerBody.innerHTML = `
    <span class="edu-badge">${cert.category} · ${cert.year}</span>
    <h3 style="font-size:22px; margin:8px 0;">${cert.title}</h3>
    <p style="color:var(--main-color); font-weight:600; margin-bottom:14px;">Issued by ${cert.issuer}</p>
    <p style="color:var(--muted-text); margin-bottom:18px;">${cert.description}</p>
    ${
      cert.image
        ? `<img src="${cert.image}" alt="${cert.title}" style="width:100%; border-radius:12px; border:1px solid var(--card-border);" />`
        : `<div style="padding:36px; text-align:center; border:1px dashed var(--main-color); border-radius:14px; color:var(--muted-text);">No certificate image attached yet. You can upload a scanned copy via "Upload Certificate".</div>`
    }
    ${
      cert.link
        ? `<div style="margin-top:16px;"><a href="${cert.link}" target="_blank" rel="noopener" class="btn-box small-btn">Verify Credential Online</a></div>`
        : ""
    }
  `;
  openModal("certViewerModal");
}

function deleteCertificate(certId) {
  const uploaded = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  const updated = uploaded.filter((c) => c.id !== certId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  renderCertificatesVault();
}
