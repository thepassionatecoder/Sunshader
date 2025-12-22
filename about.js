// About page functionality
document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll behavior
  document.documentElement.style.scrollBehavior = 'smooth';

  // Handle image loading
  const portraitImg = document.querySelector('.about-portrait');
  if (portraitImg) {
    portraitImg.onerror = function() {
      console.warn('Portrait image not found. Please add About-picture.jpeg');
    };
  }
});
