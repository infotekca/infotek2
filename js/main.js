document.addEventListener("DOMContentLoaded", function () {
  // Mobile navigation toggle
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Case studies filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("[data-category]");
  if (filterBtns.length && cards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");
        cards.forEach(function (card) {
          const categories = (card.getAttribute("data-category") || "").split(" ");
          if (filter === "all" || categories.includes(filter)) {
            card.style.display = "";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  // Request Proposal inquiry form -> send directly to infotektechnologysolution@gmail.com (no email client)
  const form = document.getElementById("inquiry-form");
  const status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      const endpoint = form.getAttribute("data-endpoint") || "https://formsubmit.co/ajax/infotektechnologysolution@gmail.com";
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.textContent : "Submit Inquiry";

      const name = (document.getElementById("name") || {}).value || "";
      const email = (document.getElementById("email") || {}).value || "";
      const company = (document.getElementById("company") || {}).value || "";
      const service = (document.getElementById("service") || {}).value || "";
      const details = (document.getElementById("details") || {}).value || "";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      if (status) {
        status.style.color = "#0369a1";
        status.textContent = "Sending your proposal request...";
      }

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            name: name,
            email: email,
            company: company,
            service: service,
            details: details,
            _subject: "Proposal Request - " + service + (company ? " (" + company + ")" : ""),
            _template: "table",
            _captcha: "false"
          })
        });

        const result = await response.json();
        if (response.ok && (result.success === "true" || result.success === true)) {
          if (status) {
            status.style.color = "#0369a1";
            status.textContent = "Thank you! Your proposal request has been sent directly to our team.";
          }
          form.reset();
        } else {
          throw new Error(result.message || "Submission failed");
        }
      } catch (err) {
        if (status) {
          status.style.color = "#b91c1c";
          status.textContent = "Sorry, there was an error sending your request. Please try again or email infotektechnologysolution@gmail.com directly.";
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      }
    });
  }
});
