// Wait until the page is fully loaded before running JavaScript.
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = siteNav.querySelectorAll("a");

  // Toggle the mobile menu open and closed.
  menuToggle.addEventListener("click", function () {
    siteNav.classList.toggle("active");
  });

  // Close the mobile menu after a navigation link is clicked.
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      siteNav.classList.remove("active");
    });
  });
});
