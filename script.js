(() => {
  const root = document.documentElement;
  const themeKey = "reading-desk-theme";

  const setTheme = (theme) => {
    root.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(themeKey, theme);
    } catch (error) {
      return;
    }
  };

  const getStoredTheme = () => {
    try {
      return localStorage.getItem(themeKey);
    } catch (error) {
      return null;
    }
  };

  const preferredTheme = () => {
    const stored = getStoredTheme();
    if (stored === "dark" || stored === "light") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  setTheme(preferredTheme());

  document.querySelectorAll('[aria-label="Toggle theme"]').forEach((button) => {
    button.addEventListener("click", () => {
      setTheme(root.classList.contains("dark") ? "light" : "dark");
    });
  });

  document.querySelectorAll('[aria-label="Toggle navigation"]').forEach((button) => {
    const header = button.closest(".site-header");
    const nav = header ? header.querySelector(".site-nav") : null;

    if (!nav) return;

    const closeNav = () => {
      nav.setAttribute("data-open", "false");
      button.setAttribute("aria-expanded", "false");
    };

    const openNav = () => {
      nav.setAttribute("data-open", "true");
      button.setAttribute("aria-expanded", "true");
    };

    button.addEventListener("click", () => {
      const isOpen = nav.getAttribute("data-open") === "true";
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });

    document.addEventListener("click", (event) => {
      if (!header.contains(event.target)) closeNav();
    });
  });

  const progressBar = document.querySelector(".reading-progress__bar");

  if (progressBar) {
    const updateReadingProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = documentHeight > 0 ? Math.min(scrollTop / documentHeight, 1) : 0;
      progressBar.style.width = `${Math.round(progress * 100)}%`;
    };

    updateReadingProgress();
    window.addEventListener("scroll", updateReadingProgress, { passive: true });
    window.addEventListener("resize", updateReadingProgress);
  }
})();
