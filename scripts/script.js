const body = document.body;

const addThemeClass = (bodyClass, btnClass) => {
  body.classList.remove("light", "dark");
  body.classList.add(bodyClass);
  const btn = document.getElementById("btn-theme");
  if (btn) {
    btn.classList.remove("fa-moon", "fa-sun");
    btn.classList.add(btnClass);
  }
};

const getBodyTheme = localStorage.getItem("portfolio-theme");
const getBtnTheme = localStorage.getItem("portfolio-btn-theme");
addThemeClass(getBodyTheme || "dark", getBtnTheme || "fa-sun");

const btnTheme = document.getElementById("btn-theme").closest("button");

const isDark = () => body.classList.contains("dark");

const setTheme = (bodyClass, btnClass) => {
  addThemeClass(bodyClass, btnClass);
  localStorage.setItem("portfolio-theme", bodyClass);
  localStorage.setItem("portfolio-btn-theme", btnClass);
};

setTheme(isDark() ? "dark" : "light", isDark() ? "fa-sun" : "fa-moon");

btnTheme.addEventListener("click", () =>
  isDark() ? setTheme("light", "fa-moon") : setTheme("dark", "fa-sun"),
);

const el =(tag, className) => {
  const node = document.createElement(tag);
  node.className = className;
  return node;
};

const scrollArrow = el("div", "scroll-arrow");
const scrollContainer = el("div", "scroll-container");
const scrollTop = el("div", "scroll-top");
const btnScrollTop = el("button", "btn btn--icon scroll-top-btn");
btnScrollTop.type = "button";
btnScrollTop.setAttribute("aria-label", "Scroll up");
const scrollIcon = el("i", "fas fa-arrow-up");
scrollIcon.setAttribute("aria-hidden", "true");

btnScrollTop.appendChild(scrollIcon);
scrollTop.appendChild(btnScrollTop);
scrollContainer.appendChild(scrollTop);
scrollArrow.appendChild(scrollContainer);
document.body.appendChild(scrollArrow);

btnScrollTop.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);

window.addEventListener("scroll", () => {
  scrollTop.style.display = window.scrollY > 500 ? "block" : "none";
});

if (document.querySelector('.post-content')) {
  const katexCSS = document.createElement('link');
  katexCSS.rel = 'stylesheet';
  katexCSS.href = 'https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.min.css';
  katexCSS.integrity = 'sha384-WwGtaC6ywCHxA5cstpj/3+xIZvTez8dq2IcBQaXRkenHZ7FVVq1ZROtURwfbtTlG';
  katexCSS.crossOrigin = 'anonymous';
  document.head.appendChild(katexCSS);

  const katexScript = document.createElement('script');
  katexScript.src = 'https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.min.js';
  katexScript.integrity = 'sha384-a1WQdjRj162i159OYq041X6I4K8NenkrI09LlPmiHg0YOb7CR+wJOraXwK9abpnE';
  katexScript.crossOrigin = 'anonymous';
  katexScript.onload = function () {
    const autoRender = document.createElement('script');
    autoRender.src = 'https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/contrib/auto-render.min.js';
    autoRender.integrity = 'sha384-bjyGPfbij8/NDKJhSGZNP/khQVgtHUE5exjm4Ydllo42FwIgYsdLO2lXGmRBf5Mz';
    autoRender.crossOrigin = 'anonymous';
    autoRender.onload = function () {
      renderMathInElement(document.body, {
        delimiters: [
          {left: '$$', right: '$$', display: true},
          {left: '\\[', right: '\\]', display: true},
          {left: '$', right: '$', display: false},
          {left: '\\(', right: '\\)', display: false},
        ],
        throwOnError: false,
      });
    };
    document.head.appendChild(autoRender);
  };
  document.head.appendChild(katexScript);
}

const blogLinks = document.querySelectorAll(
  '.blog__list-item a[href^="/blog/"]',
);

blogLinks.forEach((link) => {
  const href = link.getAttribute("href");
  const slug = (href.match(/\/blog\/([^/]+)/) || [])[1];
  if (!slug) return;
  fetch(`/blog/${slug}/index.html`)
    .then((response) => response.text())
    .then((html) => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");

      const h1 = doc.querySelector("h1.title");
      if (h1) {
        const title = h1.textContent.trim();
        const titleElement = link.querySelector(".link-text");
        if (titleElement) {
          titleElement.textContent = title;
        }
      }

      const h3 = doc.querySelector("h3.date");
      if (h3) {
        const date = h3.textContent.trim();
        const dateElement = link.querySelector(".blog-date");
        if (dateElement) {
          dateElement.textContent = date;
        }
      }
    })
    .catch((error) => console.error(`Error loading data for ${slug}:`, error));
});
