/* =========================================================
   CURRICULUM VITAE PREVIEW & ONE-CLICK PDF PRINT/DOWNLOAD
   ========================================================= */
function initResume() {
  const resumeContainer = document.getElementById("resumeSheetContent");
  if (resumeContainer) {
    resumeContainer.innerHTML = `
      <h2>KAVISHA KAPOOR</h2>
      <div class="res-meta">
        Phone: +91-7069123155 | Email: kavisha.kapoor@example.com | LinkedIn · GitHub · HackerRank: Kavisha Kapoor
      </div>

      <h4>Education</h4>
      <ul>
        <li><strong>B.Sc. Data Science &amp; Applications</strong> — IIT Madras (2024–Present) | CGPA: 7.5</li>
        <li><strong>B.Tech Computer Science &amp; Engineering</strong> — Gyanmanjari Innovative University (2023–Present) | CGPA: 8.21</li>
      </ul>

      <h4>Work Experience</h4>
      <ul>
        <li><strong>MERN Stack Developer Intern, OriginEdge Technologies</strong> (Jun 2026–Present, Remote): Built 6+ full-stack &amp; AI apps (AI Travel Planner, AI Code Reviewer, AI Interview Prep, AI Study Notes Generator) and capstone AI vehicle-rental system.</li>
        <li><strong>Open-Source Contributor, Open Source Global Connect (OSGC)</strong> (2026): Collaborative development, issue resolution, and Git/GitHub workflows.</li>
        <li><strong>Python &amp; Computer Vision Intern, KMS Solutions, Bhavnagar</strong> (June 2025): Production Visitor Gate Pass System with DeepFace + OpenCV + Flask REST + MySQL for 50+ concurrent records.</li>
        <li><strong>Node.js &amp; React.js Developer Intern, Azziptech, Bhavnagar</strong> (June 2024): Full-stack web applications using Node.js, Express, React.js, and MySQL.</li>
      </ul>

      <h4>Key Projects</h4>
      <ul>
        <li><strong>TrekSphere (IIT Madras, Jun–Jul 2026):</strong> Full-Stack Travel Booking &amp; Trip Planning Platform (Flask, React.js, SQLAlchemy, SQLite, Bootstrap, Anthropic API, Chart.js).</li>
        <li><strong>Krishimitra AI Agricultural Drone + Rover (2024–Present, Seed Funded):</strong> YOLOv5 + TensorFlow + OpenCV on Raspberry Pi; 7th at IDE Bootcamp 2025; presented at Robofest 4.0.</li>
        <li><strong>ANAV Autonomous Navigation System (ISRO Robotics Challenge 2025):</strong> Raspberry Pi 4, IMU &amp; Ultrasonic sensor fusion in Python.</li>
        <li><strong>AI Resona (2025):</strong> Python conversational voice assistant with environmental intelligence and visual interface.</li>
      </ul>

      <h4>Research &amp; Leadership</h4>
      <ul>
        <li><strong>Research Contributor, AVASYA Research Labs, IIT Madras (2024):</strong> AI-integrated payload controls, satellite-tracking algorithms, and autonomous drone stabilization.</li>
        <li><strong>Research Contributor, R&amp;D Cell, GMIU (2025):</strong> Agentic AI platform for automated test generation in software testing systems.</li>
        <li><strong>Positions of Responsibility:</strong> Secretary at AVASYA Society (IIT Madras, Mar 2026–Present); Event Head SDC-3.0 at SAAVAN'25; Co-Founder of KrishiMitra Startup (GMIU); Coordinator at Paradox 2025; PR &amp; Outreach Manager at Kanha House WebOps.</li>
      </ul>

      <h4>Scholastic Achievements &amp; Certifications</h4>
      <ul>
        <li>Top 40 teams at Tetrathon 2026; Top 1000 at Odoo Hackathon 2026 (Finals); Finalist at Odoo-LDCE Hackathon 2026; GMIU Ratna Award (2024–25); 7th at IDE Bootcamp 2025.</li>
        <li>Certifications: Code in Place 2026 (Stanford University), IIT Madras Foundation Certificate, GCI World 2026 (Matsuo Iwasa Lab, Japan), Microsoft AINSI AI Foundations, Green Skills &amp; AI (Edunet), Udemy Web Dev.</li>
      </ul>
    `;
  }

  const openTriggers = ["downloadResumeNav", "downloadResumeHero", "openResumePreview"];
  openTriggers.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", () => {
        openModal("resumeModal");
      });
    }
  });

  const printBtn = document.getElementById("printResumeBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }
}
