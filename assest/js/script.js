

document.addEventListener('DOMContentLoaded', function() {
  document.addEventListener('scroll', function() {
      const image = document.querySelector('.hakkimizda-img');
      const scrollY = window.scrollY;

      const rotation = scrollY * 0.1; 

      image.style.transform = `rotate(${rotation}deg)`;
  });
});







//slider


var swiper = new Swiper(".mySwiper", {
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
    pagination: {
      el: ".swiper-pagination",
    },
  });