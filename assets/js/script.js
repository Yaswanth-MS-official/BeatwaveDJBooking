/* ==================================
   LOAD SAVED SETTINGS
================================== */

const html = document.documentElement;

/* LOAD THEME */

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  html.setAttribute("data-bs-theme", savedTheme);
}

/* LOAD RTL */

const savedDir = localStorage.getItem("dir");

if (savedDir) {
  html.setAttribute("dir", savedDir);
}

/* ==================================
   DARK MODE TOGGLE
================================== */

const themeBtn = document.querySelector(".theme-btn");

themeBtn.addEventListener("click", () => {
  const currentTheme = html.getAttribute("data-bs-theme");

  if (currentTheme === "dark") {
    html.setAttribute("data-bs-theme", "light");

    localStorage.setItem("theme", "light");
  } else {
    html.setAttribute("data-bs-theme", "dark");

    localStorage.setItem("theme", "dark");
  }
});

/* ==================================
   RTL TOGGLE
================================== */

const rtlBtn = document.querySelector(".rtl-btn");

rtlBtn.addEventListener("click", () => {
  const currentDir = html.getAttribute("dir");

  if (currentDir === "rtl") {
    html.setAttribute("dir", "ltr");

    localStorage.setItem("dir", "ltr");

    rtlBtn.innerHTML = '<i class="fa-solid fa-language"></i>';
  } else {
    html.setAttribute("dir", "rtl");

    localStorage.setItem("dir", "rtl");

    rtlBtn.innerHTML = '<i class="fa-solid fa-globe"></i>';
  }
});

/* ==================================
   UPDATE RTL ICON ON PAGE LOAD
================================== */

if (html.getAttribute("dir") === "rtl") {
  rtlBtn.innerHTML = '<i class="fa-solid fa-globe"></i>';
}
