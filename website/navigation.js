async function loadNavigation() {
  const sidebar = document.querySelector("#sidebar");

  try {
    const response = await fetch("./navigation.html");

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    sidebar.innerHTML = await response.text();

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    for (const link of sidebar.querySelectorAll(".navigation a")) {
      if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    }
  } catch (error) {
    console.error("Could not load navigation:", error);
    sidebar.textContent = "Could not load navigation.";
  }
}

loadNavigation();