console.log("✅ GSoC GitHub Finder Loaded");

let tooltip = null;
let lastSlug = null;

/* ---------- Tooltip Helpers ---------- */

function createTooltip() {
  const div = document.createElement("div");
  div.id = "gsoc-gh-tooltip";
  document.body.appendChild(div);
  return div;
}

function showTooltip(orgLink, slug) {
  if (!tooltip) tooltip = createTooltip();

  if (lastSlug === slug) return;
  lastSlug = slug;

  const githubSearchUrl =
    `https://github.com/search?q=${encodeURIComponent(slug)}&type=organizations`;

  tooltip.innerHTML = `
    <strong>GitHub</strong><br>
    <a href="${githubSearchUrl}" target="_blank">
      Search "${slug}" on GitHub →
    </a>
  `;

  // 🔥 NEW: anchor to org icon if present
  const icon =
    orgLink.querySelector("img") || orgLink;

  const rect = icon.getBoundingClientRect();

  // Center tooltip on icon
  const tooltipRect = tooltip.getBoundingClientRect();

  tooltip.style.top =
    `${rect.top + window.scrollY + rect.height / 2 - tooltipRect.height / 2}px`;

  tooltip.style.left =
    `${rect.left + window.scrollX + rect.width / 2 - tooltipRect.width / 2}px`;

  tooltip.style.opacity = "1";
}


function hideTooltip() {
  if (!tooltip) return;
  tooltip.style.opacity = "0";
  lastSlug = null;
}

/* ---------- Core Hover Detection ---------- */

document.addEventListener("mouseover", (e) => {
  const orgLink = e.target.closest("a[href^='/organization/']");
  if (!orgLink) return;

  const href = orgLink.getAttribute("href");
  if (!href) return;

  const slug = href
    .split("/")
    .filter(Boolean)
    .pop();

  if (!slug) return;

  showTooltip(orgLink, slug);
});

document.addEventListener("mouseout", (e) => {
  if (!tooltip) return;

  if (!e.relatedTarget || !tooltip.contains(e.relatedTarget)) {
    hideTooltip();
  }
});
