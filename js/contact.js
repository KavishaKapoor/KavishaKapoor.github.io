/* =========================================================
   CLIENT-SIDE CONTACT FORM VALIDATION
   ========================================================= */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    const nameErr = document.getElementById("nameError");
    const emailErr = document.getElementById("emailError");
    const subjectErr = document.getElementById("subjectError");
    const msgErr = document.getElementById("messageError");
    const status = document.getElementById("formStatus");

    nameErr.textContent = "";
    emailErr.textContent = "";
    subjectErr.textContent = "";
    msgErr.textContent = "";
    status.textContent = "";

    let valid = true;

    if (name.length < 2) {
      nameErr.textContent = "Please enter your full name (at least 2 characters).";
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      emailErr.textContent = "Please enter a valid email address.";
      valid = false;
    }

    if (subject.length < 3) {
      subjectErr.textContent = "Please enter a subject (at least 3 characters).";
      valid = false;
    }

    if (message.length < 10) {
      msgErr.textContent = "Please write a message of at least 10 characters.";
      valid = false;
    }

    if (!valid) return;

    status.style.color = "var(--main-color)";
    status.textContent = `Thank you, ${name}! Your message has been validated and prepared for Kavisha Kapoor.`;
    form.reset();
  });
}
