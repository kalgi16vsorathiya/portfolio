// Modal Functionality
const modal = document.getElementById("projectModal");
const closeBtn = document.querySelector(".close-btn");
const viewButtons = document.querySelectorAll(".view-details");

viewButtons.forEach(button => {
  button.addEventListener("click", () => {
    modal.style.display = "block";
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.onclick = function(e) {
  if (e.target == modal) {
    modal.style.display = "none";
  }
};

// Image Slider Functionality
let slideIndex = 0;
const slides = document.querySelectorAll(".slides img");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.style.display = i === index ? "block" : "none";
  });
}

showSlide(slideIndex);

nextBtn.addEventListener("click", () => {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide(slideIndex);
});

prevBtn.addEventListener("click", () => {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length;
  showSlide(slideIndex);
});

// Filtering Projects by Category
const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    projects.forEach(project => {
      project.style.display = (category === "all" || project.dataset.category === category)
        ? "block"
        : "none";
    });
  });
});
