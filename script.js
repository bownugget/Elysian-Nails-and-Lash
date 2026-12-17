const button = document.getElementById("bookAnimation");

if (button) {
  button.style.transition =
    "transform 0.15s cubic-bezier(0.175, 0.885, 0.3, 1.275)";

  button.addEventListener("mousedown", () => {
    button.style.transform = "scale(0.5)";
  });

  button.addEventListener("mouseup", () => {
    setTimeout(() => {
      button.style.transform = "scale(1)";
    }, 100);
  });
}

// LINKS THE HEADERS
fetch("header.html")
  .then((response) => response.text())
  .then((data) => {
    document.getElementById("header-placeholder").innerHTML = data;

    // HEADER TRANSITION AFTER SCROLL
    const header = document.getElementById("main-header");
    const scrollThreshold = 100;

    // Check initial scroll position
    function updateHeader() {
      if (window.scrollY > scrollThreshold) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    // Listen for scrolling
    window.addEventListener("scroll", updateHeader);

    // Run once when header loads
    updateHeader();
  })
  .catch((error) => console.error("Error loading header:", error));
