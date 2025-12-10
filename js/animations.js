document.querySelectorAll("a, .btn").forEach(element => {
  element.addEventListener("mouseenter", () => {
    element.style.transition = "0.3s";
  });
});