document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const enquiryForm = document.getElementById("enquiryForm");
  const formStatus = document.getElementById("formStatus");

  if (enquiryForm && formStatus) {
    enquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !phone || !message) {
        formStatus.textContent = "Please fill in your name, mobile number, and enquiry message.";
        formStatus.classList.add("visible");
        return;
      }

      const subject = encodeURIComponent(`Website Enquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nMobile: ${phone}\n\nMessage:\n${message}`
      );
      const mailtoUrl = `mailto:eklavyaeducational1313society@gmail.com?subject=${subject}&body=${body}`;

      formStatus.textContent =
        "Opening your email app to send the enquiry to eklavyaeducational1313society@gmail.com...";
      formStatus.classList.add("visible");

      window.location.href = mailtoUrl;
    });
  }
});
