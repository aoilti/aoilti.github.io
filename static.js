document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-button");
  const nav = document.querySelector(".nav");
  menuButton?.addEventListener("click", () => {
    const open = nav?.classList.toggle("nav-open") ?? false;
    menuButton.setAttribute("aria-expanded", String(open));
  });

  const innerMenu = document.querySelector(".inner-menu");
  const innerNav = document.querySelector(".inner-nav");
  innerMenu?.addEventListener("click", () => {
    const open = innerNav?.classList.toggle("inner-nav-open") ?? false;
    innerMenu.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll(".nav a, .inner-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      nav?.classList.remove("nav-open");
      innerNav?.classList.remove("inner-nav-open");
    });
  });

  const consultationLabels = new Set(["预约试听", "立即预约", "预约课程顾问"]);
  document.querySelectorAll("button").forEach((button) => {
    if (consultationLabels.has(button.textContent.trim().replace(/[→↗]/g, "").trim())) {
      button.addEventListener("click", () => { window.location.href = "/about#contact"; });
    }
  });

  const homeFilterButtons = [...document.querySelectorAll(".work-filters button")];
  const homeCards = [...document.querySelectorAll(".work-grid .work-card")];
  homeFilterButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      homeFilterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const type = index === 1 ? "设计师作品" : index === 2 ? "学生作品" : "all";
      homeCards.forEach((card) => {
        const cardType = card.querySelector(".work-info span")?.textContent.trim();
        card.style.display = type === "all" || cardType === type ? "" : "none";
      });
    });
  });

  const catalogButtons = [...document.querySelectorAll(".catalog-filters button")];
  const pathname = window.location.pathname.replace(/\/$/, "");
  const catalogItems = pathname === "/courses"
    ? [...document.querySelectorAll(".catalog-card")]
    : pathname === "/works"
      ? [...document.querySelectorAll(".portfolio-item")]
      : [...document.querySelectorAll(".resource-card")];

  catalogButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      catalogButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      catalogItems.forEach((item) => {
        let visible = index === 0;
        const text = item.textContent;
        if (pathname === "/courses") {
          visible ||= index === 1 && text.includes("ONLINE");
          visible ||= index === 2 && text.includes("OFFLINE");
          visible ||= index === 3 && text.includes("OPEN CLASS");
        } else if (pathname === "/works") {
          visible ||= index === 1 && text.includes("DESIGNER WORK");
          visible ||= index === 2 && text.includes("STUDENT WORK");
        } else {
          visible ||= index === 1 && !text.includes("免费");
          visible ||= index === 2 && text.includes("免费");
        }
        item.style.display = visible ? "" : "none";
      });
    });
  });

  const form = document.querySelector(".inquiry-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    let message = form.querySelector(".form-message");
    if (!message) {
      message = document.createElement("p");
      message.className = "form-message";
      message.setAttribute("role", "status");
      form.append(message);
    }
    message.textContent = "这是 GitHub Pages 静态展示版，暂不支持在线提交咨询。";
  });
});
