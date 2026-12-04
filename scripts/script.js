const body = document.body;

const isDark = () => body.classList.contains("dark");

const setTheme = (theme) => {
  body.classList.remove("light", "dark");
  body.classList.add(theme);
  localStorage.setItem("portfolio-theme", theme);
};

document
  .getElementById("btn-theme")
  .addEventListener("click", () => setTheme(isDark() ? "light" : "dark"));

const el = (tag, className) => {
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
const SVG_NS = "http://www.w3.org/2000/svg";
const scrollIcon = document.createElementNS(SVG_NS, "svg");
scrollIcon.setAttribute("class", "icon");
scrollIcon.setAttribute("viewBox", "0 0 384 512");
scrollIcon.setAttribute("aria-hidden", "true");
const scrollIconUse = document.createElementNS(SVG_NS, "use");
scrollIconUse.setAttribute("href", "/assets/icons.svg#arrow-up");
scrollIcon.appendChild(scrollIconUse);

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
  katexCSS.href = '/assets/katex/katex.min.css';
  document.head.appendChild(katexCSS);

  const katexScript = document.createElement('script');
  katexScript.src = '/assets/katex/katex.min.js';
  katexScript.onload = function () {
    const autoRender = document.createElement('script');
    autoRender.src = '/assets/katex/contrib/auto-render.min.js';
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
