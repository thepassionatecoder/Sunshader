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

  // Ensure container height matches content height for sticky to work
  const aboutContent = document.querySelector('.about-content');
  const aboutContainer = document.querySelector('.about-container');
  const imageContainer = document.querySelector('.about-image-container');
  const stickyWrapper = document.querySelector('.sticky-image-wrapper');
  
  if (aboutContent && aboutContainer && imageContainer && stickyWrapper) {
    // Set container height to match content height
    const updateHeight = () => {
      // Get the full height of the content including all padding
      const contentHeight = aboutContent.scrollHeight;
      const contentOffsetHeight = aboutContent.offsetHeight;
      
      // Use the larger value to ensure we have enough height
      const finalHeight = Math.max(contentHeight, contentOffsetHeight);
      
      // The image container must be at least as tall as the content
      // for sticky positioning to work properly
      imageContainer.style.height = `${finalHeight}px`;
      
      // Also ensure the grid container has the right height
      aboutContainer.style.height = `${finalHeight}px`;
      
      // Debug logging
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const canScroll = documentHeight > viewportHeight;
      
      console.log('Sticky scroll setup:', {
        contentHeight: contentHeight,
        contentOffsetHeight: contentOffsetHeight,
        finalHeight: finalHeight,
        imageContainerHeight: imageContainer.offsetHeight,
        stickyPosition: window.getComputedStyle(stickyWrapper).position,
        viewportHeight: viewportHeight,
        documentHeight: documentHeight,
        canScroll: canScroll,
        scrollableContent: documentHeight - viewportHeight
      });
    };
    
    // Initial update
    updateHeight();
    
    // Update after a short delay to ensure content is rendered
    setTimeout(updateHeight, 100);
    setTimeout(updateHeight, 500);
    setTimeout(updateHeight, 1000);
    
    // Update on window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(updateHeight, 100);
    });
    
    // Update after images load
    if (portraitImg) {
      portraitImg.addEventListener('load', () => {
        setTimeout(updateHeight, 100);
      });
    }
    
    // Use ResizeObserver to watch for content changes
    if (window.ResizeObserver) {
      const resizeObserver = new ResizeObserver(() => {
        updateHeight();
      });
      resizeObserver.observe(aboutContent);
    }
    
    // Also watch for any layout changes
    window.addEventListener('load', updateHeight);
  } else {
    console.error('Sticky scroll setup failed - missing elements:', {
      aboutContent: !!aboutContent,
      aboutContainer: !!aboutContainer,
      imageContainer: !!imageContainer,
      stickyWrapper: !!stickyWrapper
    });
  }
});
