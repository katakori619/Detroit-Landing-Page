function handleNavBar() {
  const navbar = document.getElementById("navbar");
  const btn = document.getElementById("toggle");
  
  if (window.innerWidth < 700) {
    navbar.classList.remove("flex");
    navbar.classList.add("hidden"); 
    btn.classList.remove("hidden");
    document.getElementById("sidebar").classList.remove("hidden");
  } else {
    navbar.classList.remove("hidden");
    navbar.classList.add("flex");
    btn.classList.add("hidden");
    document.getElementById("sidebar").classList.add("hidden");
  }
}

handleNavBar();
window.addEventListener("resize", handleNavBar);

document.getElementById("toggle").addEventListener("click", () => {
  const sidebar = document.getElementById("sidebar");
  sidebar.classList.toggle("translate-x-0");
  sidebar.classList.toggle("translate-x-full");
});

const reveals = document.querySelectorAll(".reveal");

const navLinks = document.querySelectorAll(".list li a, .list2 li a");
const sections = Array.from(navLinks).map(link =>
  document.querySelector(link.getAttribute("href"))
);

navLinks.forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);
    targetSection.scrollIntoView({ behavior: "smooth" });

    navLinks.forEach(l => l.classList.remove("active"));
    document.querySelectorAll(`a[href="#${targetId}"]`).forEach(l => {
      l.classList.add("active");
    });

    if (window.innerWidth < 700) {
      const sidebar = document.getElementById("sidebar");
      sidebar.classList.remove("translate-x-0");
      sidebar.classList.add("translate-x-full");
    }
  });
});


window.addEventListener("scroll", () => {
  let fromTop = window.scrollY + 150;
  let currentSection = null;
  navLinks.forEach(link => link.classList.remove("active"));

  for (let section of sections) {
    if (
      section.offsetTop <= fromTop &&
      section.offsetTop + section.offsetHeight > fromTop
    ) {
      currentSection = section;
      break;
    }
  }

  if (window.scrollY + window.innerHeight >= document.body.scrollHeight - 5) {
    currentSection = document.getElementById("contactUs");
  }

  if (currentSection) {
    document.querySelectorAll(`a[href="#${currentSection.id}"]`).forEach(l => {
      l.classList.add("active");
    });
  } else {
    document.querySelectorAll(`a[href="#home"]`).forEach(l => {
      l.classList.add("active");
    });
  }
});

const darkToggles = document.querySelectorAll(".darkModeToggle");
const html = document.documentElement;

if (!darkToggles.length) {
  console.warn("No .darkModeToggle elements found");
}

function updateIcons() {
  darkToggles.forEach(btn => {
    const icon = btn.querySelector("i");
    if (!icon) return;

    icon.classList.remove("fa-moon", "fa-sun", "fa-desktop");

    const currentTheme = localStorage.getItem("theme") || "system";

    if (currentTheme === "system") {
      icon.classList.add("fa-desktop");
    } else if (currentTheme === "dark") {
      icon.classList.add("fa-moon");
    } else {
      icon.classList.add("fa-sun");
    }
  });
}

function applyTheme(theme) {
  if (theme === "dark") {
    html.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else if (theme === "light") {
    html.classList.remove("dark");
    localStorage.setItem("theme", "light");
  } else {
    localStorage.removeItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    html.classList.toggle("dark", prefersDark);
  }
  updateIcons();
}


(function initTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "dark" || saved === "light") {
    applyTheme(saved);
  } else {
    applyTheme("system");
  }
})();

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (!localStorage.getItem("theme")) {
    applyTheme("system");
  }
});

darkToggles.forEach(btn => {
  btn.addEventListener("click", () => {
    const nowDark = html.classList.contains("dark");
    applyTheme(nowDark ? "light" : "dark");
  });
});
updateIcons();