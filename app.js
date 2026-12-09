(() => {
  "use strict";

  const header = document.querySelector("[data-header]");
  const nav = document.querySelector("[data-nav]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const toast = document.querySelector("[data-toast]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const setHeaderState = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  const closeMenu = () => {
    nav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "打开菜单");
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "打开菜单" : "关闭菜单");
    nav?.classList.toggle("is-open", !isOpen);
  });

  nav?.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (!nav?.classList.contains("is-open")) return;
    if (nav.contains(event.target) || menuToggle?.contains(event.target)) return;
    closeMenu();
  });

  const revealItems = [...document.querySelectorAll("[data-reveal]")];
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealItems.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 4, 3) * 55}ms`;
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const stack = document.querySelector("[data-gift-stack]");
  const spread = document.querySelector("[data-hero-spread]");

  const setStackSpread = (value) => {
    if (!stack) return;
    const ratio = Math.max(0, Math.min(1, Number(value) / 100));
    stack.style.setProperty("--back-x", `${10 + ratio * 70}px`);
    stack.style.setProperty("--back-y", `${-(4 + ratio * 38)}px`);
    stack.style.setProperty("--story-x", `${4 + ratio * 43}px`);
    stack.style.setProperty("--story-y", `${-(3 + ratio * 29)}px`);
    stack.style.setProperty("--photo-x", `${-(8 + ratio * 34)}px`);
    stack.style.setProperty("--photo-y", `${3 + ratio * 24}px`);
  };

  if (spread) {
    setStackSpread(spread.value);
    spread.addEventListener("input", () => setStackSpread(spread.value));
  }

  const tiltArea = document.querySelector("[data-tilt-area]");
  if (tiltArea && stack && !reducedMotion.matches) {
    tiltArea.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const rect = tiltArea.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      stack.style.setProperty("--tilt-x", `${-y * 7}deg`);
      stack.style.setProperty("--tilt-y", `${x * 9}deg`);
    });

    tiltArea.addEventListener("pointerleave", () => {
      stack.style.setProperty("--tilt-x", "0deg");
      stack.style.setProperty("--tilt-y", "0deg");
    });
  }

  const heroSamples = {
    cat: {
      src: "assets/cat.jpg",
      alt: "黑白猫的示例照片",
      title: "她最喜欢<br>窗边的下午。",
      copy: "不是一只“猫”的照片，而是每天四点，阳光刚好落在竹席上的那一段日子。"
    },
    dog: {
      src: "assets/dog.jpg",
      alt: "叼着花的金毛犬示例照片",
      title: "它总会把花<br>叼回家。",
      copy: "看起来像一张普通抓拍，其实每次看到，都会想起它从门口冲过来的那几秒钟。"
    },
    memory: {
      src: "assets/memory.jpg",
      alt: "朋友在海边合照的示例照片",
      title: "那年夏天，<br>风真的很大。",
      copy: "没有谁看镜头，却刚好留下了所有人靠在一起的样子。"
    }
  };

  const heroImage = document.querySelector("[data-hero-image]");
  const storyTitle = document.querySelector("[data-story-title]");
  const storyCopy = document.querySelector("[data-story-copy]");
  const sampleButtons = [...document.querySelectorAll("[data-sample]")];

  sampleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const sample = heroSamples[button.dataset.sample];
      if (!sample || !heroImage || !storyTitle || !storyCopy) return;
      heroImage.style.opacity = "0";
      window.setTimeout(() => {
        heroImage.src = sample.src;
        heroImage.alt = sample.alt;
        storyTitle.innerHTML = sample.title;
        storyCopy.textContent = sample.copy;
        heroImage.style.opacity = "1";
      }, reducedMotion.matches ? 0 : 130);
      sampleButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    });
  });

  document.querySelectorAll("[data-layer-accordion] .layer-item").forEach((item) => {
    const button = item.querySelector(".layer-button");
    button?.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      item.classList.toggle("is-open", !isOpen);
      button.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  document.querySelectorAll("[data-year]").forEach((item) => {
    item.textContent = String(new Date().getFullYear());
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) closeMenu();
  });

  if (toast) {
    window.showToast = (message) => {
      toast.textContent = message;
      toast.classList.add("is-visible");
      window.clearTimeout(window.__toastTimer);
      window.__toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
    };
  }
})();
