// Hash-based navigation, uses the browser's hashchange event instead

const routes = {
  index: "index.html",
  about: "about.html",
  services: "services.html",
  gallery: "gallery.html",
  contact: "contact.html",
  book: "book.html"
};

async function navigate() {
  const route = windows.location.hash.slice(2) || "home";

  const page = routes[route];

  if (!page) {
    console.error("Page not found:", route);
    return;
  }

  try {
    const response = await fetch(page);

    if (!response.ok) {
      throw new Error("Could not load " + page);
    }

    const html = await response.text();

    const doc = new DOMParser().parseFromString(
      html,
      "text/html"
    );

    const newContent = doc.querySelector("#content");

    if (!newContent) {
      throw new Error("Missing #content in " + page);
    }

    document.querySelector("#content").innerHTML =
      newContent.innerHTML;

    document.title = doc.title;

    window.scrollTo(0, 0);

  } catch (error) {
    console.error("Navigation error:", error);
  }
}

// Handle navigation clicks
document.addEventListener("click", (e) => {
  const link = e.target.closest("a[data-link]");

  if (!link) return;

  e.preventDefault();

  if (window.location.hash === link.hash) {
    navigate();
  } else {
    window.location.hash = link.hash;
  }
});

// Handle browser back and forward
window.addEventListener("hashchange", navigate);

// Load the correct page when the website opens
navigate();
