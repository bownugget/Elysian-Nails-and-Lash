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

async function loadHeader() {
  try {
    const response = await fetch("header.html");

    if (!response.ok) {
      throw new Error("Could not load header.html");
    }

    const data = await response.text();

    const placeholder = document.getElementById("header-placeholder");

    if (!placeholder) {
      throw new Error("Header placeholder not found");
    }

    placeholder.innerHTML = data;

    // Header scroll animation
    const header = document.getElementById("main-header");
    const scrollThreshold = 100;

    function updateHeader() {
      if (window.scrollY > scrollThreshold) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();
  } catch (error) {
    console.error("Error loading header:", error);
  }
}

loadHeader();
