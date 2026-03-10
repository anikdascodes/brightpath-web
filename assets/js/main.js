(() => {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar .nav-link[data-page]").forEach((link) => {
    if (link.getAttribute("data-page") === path) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const form = document.querySelector("#contactForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let valid = true;
      const fields = form.querySelectorAll("[required]");
      fields.forEach((field) => {
        if (!field.value.trim()) {
          valid = false;
          field.classList.add("is-invalid");
        } else {
          field.classList.remove("is-invalid");
        }
        if (field.type === "email" && field.value.trim()) {
          const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
          valid = valid && ok;
          if (!ok) field.classList.add("is-invalid");
        }
      });

      const msg = document.querySelector("#formMessage");
      if (valid) {
        msg.textContent =
          "Thanks for reaching out. A BrightPath strategist will contact you within one business day.";
        msg.className = "alert alert-success mt-3";
        form.reset();
        form.querySelectorAll(".is-invalid").forEach((el) => {
          el.classList.remove("is-invalid");
        });
      } else {
        msg.textContent = "Please complete all required fields correctly.";
        msg.className = "alert alert-danger mt-3";
      }
    });
  }

  const searchInput = document.querySelector("#blogSearch");
  const chips = document.querySelectorAll("[data-filter]");
  const posts = document.querySelectorAll(".blog-post");
  if (searchInput && posts.length) {
    const applyFilter = () => {
      const term = searchInput.value.trim().toLowerCase();
      const activeChip = document.querySelector("[data-filter].active");
      const category = activeChip ? activeChip.getAttribute("data-filter") : "all";

      posts.forEach((post) => {
        const text = post.textContent.toLowerCase();
        const postCategory = post.getAttribute("data-category");
        const categoryMatch = category === "all" || category === postCategory;
        const termMatch = text.includes(term);
        post.style.display = categoryMatch && termMatch ? "" : "none";
      });
    };

    searchInput.addEventListener("input", applyFilter);
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => {
          c.classList.remove("active");
          c.setAttribute("aria-pressed", "false");
        });
        chip.classList.add("active");
        chip.setAttribute("aria-pressed", "true");
        applyFilter();
      });
    });
    applyFilter();
  }
})();
