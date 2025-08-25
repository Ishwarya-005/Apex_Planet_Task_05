const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

document.querySelectorAll(".read-more").forEach(button => {
  button.addEventListener("click", () => {
    const post = button.parentElement;
    const moreText = post.querySelector(".more-text");
    moreText.classList.toggle("hidden");

    button.textContent = moreText.classList.contains("hidden")
      ? "Read More"
      : "Read Less";
  });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
