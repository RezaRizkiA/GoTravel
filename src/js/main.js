/*=============== SHOW MENU (Toggle Logic Biasa) ===============*/
const navMenu = document.getElementById("nav-menu");
const navClose = document.getElementById("nav-close");
const navToggle = document.getElementById("nav-toggle");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}
/*=============== LOGIC BARU: CLOSE CLICK OUTSIDE ===============*/
document.addEventListener("click", (e) => {
  const targetElement = e.target; // Elemen yang di-klik user

  // Cek kondisi
  // 1. Klik bukan di dalam navMenu (!navMenu.contains)
  // 2. Klik bukan di tombol toggle (!navToggle.contains)

  if (!navMenu.contains(targetElement) && !navToggle.contains(targetElement)) {
    // Tutup menu jika kondisi terpenuhi
    navMenu.classList.remove("show-menu");
  }
});

/*=============== Remove menu mobile ===============*/
const navLink = document.querySelectorAll(".nav__link");

function linkAction() {
  const navMenu = document.getElementById("nav-menu");
  // When we click on each nav__link, we remove the show-menu class
  navMenu.classList.remove("show-menu");
}
navLink.forEach((n) => n.addEventListener("click", linkAction));

/*=============== SWIPER JS ===============*/
import Swiper from "swiper";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css/bundle";
import "swiper/css/navigation";

const homeSwiper = new Swiper(".swiper", {
  modules: [Navigation, Autoplay],
  loop: true,
  slidesPerView: "auto",

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  autoplay: {
    delay: 1500,
    disableOnInteraction: false,
  },
});

/*=============== TESTIMONIAL SWIPER ===============*/
const testimonialSwiper = new Swiper(".testimonial-swiper", {
  modules: [Autoplay], // Removed Navigation if not used, or keep if you add buttons
  loop: true,
  spaceBetween: 16,
  grabCursor: true,
  slidesPerView: "auto",
  centeredSlides: true, // Optional: centers the active slide
  
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  
  breakpoints: {
    1150: {
      slidesPerView: 1, // Show 1 slide on large screens if that's the design
      centeredSlides: false,
    }
  }
});

// CHANGE BACKGROUND HEADER
const bgHeader = () => {
  const header = document.getElementById("header");
  window.scrollY >= 50
    ? header.classList.add("bg-header")
    : header.classList.remove("bg-header");
};
window.addEventListener("scroll", bgHeader);

/*=============== DARK LIGHT THEME ===============*/
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'ri-sun-line'

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-fill' : 'ri-sun-line'

// We validate if the user previously chose a topic
if (selectedTheme) {
  // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList[selectedIcon === 'ri-moon-fill' ? 'add' : 'remove'](iconTheme)
  // Fix: Ensure we remove the default icon if we are adding the new one, or handle the toggle correctly
  if (selectedIcon === 'ri-sun-line') {
      themeButton.classList.remove('ri-moon-fill')
      themeButton.classList.add('ri-sun-line')
  }
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    themeButton.classList.toggle('ri-moon-fill') // Toggle the default icon as well

    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})
