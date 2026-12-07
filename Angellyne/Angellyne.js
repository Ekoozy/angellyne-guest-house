const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

// header container
ScrollReveal().reveal(".header__container p", {
  ...scrollRevealOption,
});

ScrollReveal().reveal(".header__container h1", {
  ...scrollRevealOption,
  delay: 500,
});

// about container
ScrollReveal().reveal(".about__image img",".about-col img", {
  ...scrollRevealOption,
  origin: "left",
}); 

ScrollReveal().reveal(".about-col img", {
  ...scrollRevealOption,
  origin: "left",
});

ScrollReveal().reveal(".about__content .section__subheader", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".about__content .section__header", {
  ...scrollRevealOption,
  delay: 1000,
});

ScrollReveal().reveal(".about__content .section__description", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".about__btn", {
  ...scrollRevealOption,
  delay: 2000,
});

// room container
ScrollReveal().reveal(".room__card", {
  ...scrollRevealOption,
  interval: 500,
});

// service container
ScrollReveal().reveal(".service__list li", {
  ...scrollRevealOption,
  interval: 500,
  origin: "right",
});

//EXPLORE
// Open modal
document.querySelectorAll('.explore-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    const modalId = btn.getAttribute('data-modal');
    document.getElementById(modalId).style.display = "flex";
  });
});

// Close modal
document.querySelectorAll('.close').forEach(closeBtn => {
  closeBtn.addEventListener('click', () => {
    closeBtn.closest('.modal').style.display = "none";
  });
});

// Close modal when clicking outside content
window.addEventListener('click', e => {
  document.querySelectorAll('.modal').forEach(modal => {
    if (e.target === modal) modal.style.display = "none";
  });
});

// Slider with autoplay
document.querySelectorAll('.slider').forEach(slider => {
  let index = 0;
  const slides = slider.querySelector('.slides');
  const images = slider.querySelectorAll('img');
  const total = images.length;

  const showSlide = () => {
    slides.style.transform = `translateX(-${index * 100}%)`;
  };

  slider.querySelector('.next').addEventListener('click', () => {
    index = (index + 1) % total;
    showSlide();
  });

  slider.querySelector('.prev').addEventListener('click', () => {
    index = (index - 1 + total) % total;
    showSlide();
  });

  setInterval(() => {
    index = (index + 1) % total;
    showSlide();
  }, 4000);
});
