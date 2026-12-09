/* =========================================================
   MODAL OPEN/CLOSE & PROJECT DETAIL VIEWER
   ========================================================= */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add("open");
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("open");
}

// Close modal on outside backdrop click
window.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal-backdrop")) {
    e.target.classList.remove("open");
  }
});

function openProjectModal(projectKey) {
  const project = PROJECTS_DATA[projectKey];
  const body = document.getElementById("projectModalBody");
  if (!project || !body) return;

  const tagsHtml = project.stack.map((s) => `<span>${s}</span>`).join("");
  const bulletsHtml = project.highlights.map((h) => `<li style="margin-bottom:8px;">${h}</li>`).join("");

  body.innerHTML = `
    <span class="edu-badge">${project.org}</span>
    <h3 style="font-size:22px; margin-bottom:12px;">${project.title}</h3>
    <div class="tech-tags" style="margin-bottom:16px;">${tagsHtml}</div>
    <ul style="padding-left:20px; color:var(--muted-text); line-height:1.7;">${bulletsHtml}</ul>
  `;
  openModal("projectModal");
}
