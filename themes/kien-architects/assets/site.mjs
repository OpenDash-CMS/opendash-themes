// Kien Architects — Progressive Enhancement Module (Zero External Dependencies)
function promoteLazyImages() {
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    img.loading = "eager";
    img.setAttribute("loading", "eager");
  });
}

if (document.readyState !== "loading") {
  promoteLazyImages();
}

document.addEventListener("DOMContentLoaded", () => {
  promoteLazyImages();

  // Smooth-scroll in-page anchor navigation below sticky 76px header
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    const id = anchor.getAttribute("href");
    if (!id || id.length <= 1) return;
    anchor.addEventListener("click", (event) => {
      const target = document.getElementById(id.slice(1));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
});
