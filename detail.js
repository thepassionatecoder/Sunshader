// Detail View Management
const detailView = document.getElementById('detailView');
const detailClose = document.getElementById('detailClose');
const detailMainImage = document.getElementById('detailMainImage');
const detailThumbnails = document.getElementById('detailThumbnails');

// Get all unique images from the gallery (only base set, not repeated)
function getAllGalleryImages() {
  // Get images from the first set only (first 24 images)
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const images = [];
  const seenUrls = new Set();
  
  galleryItems.forEach((item, index) => {
    // Only get images from the first set (indices 0-23)
    if (index < 24) {
      const img = item.querySelector('img');
      if (img && img.src && !seenUrls.has(img.src)) {
        seenUrls.add(img.src);
        images.push({
          url: img.src,
          alt: img.alt || 'Gallery image'
        });
      }
    }
  });
  
  return images;
}

// Create thumbnail elements
function createThumbnails(images, currentIndex) {
  detailThumbnails.innerHTML = '';
  
  images.forEach((image, index) => {
    const thumbnail = document.createElement('div');
    thumbnail.className = 'detail-thumbnail';
    if (index === currentIndex) {
      thumbnail.classList.add('active');
    }
    
    const img = document.createElement('img');
    img.src = image.url;
    img.alt = image.alt;
    
    thumbnail.appendChild(img);
    thumbnail.addEventListener('click', () => {
      showDetailView(index);
    });
    
    detailThumbnails.appendChild(thumbnail);
  });
}

// Align thumbnails with the left edge of the centered main image
function alignThumbnailsWithMainImage() {
  const mainImageContainer = document.querySelector('.detail-main-image-container');
  const thumbnailsContainer = document.querySelector('.detail-thumbnails-container');
  
  if (mainImageContainer && thumbnailsContainer) {
    // Wait for image to load to get accurate dimensions
    const img = mainImageContainer.querySelector('.detail-main-image');
    if (img.complete) {
      updateThumbnailAlignment();
    } else {
      img.addEventListener('load', updateThumbnailAlignment);
    }
  }
}

function updateThumbnailAlignment() {
  const mainImageContainer = document.querySelector('.detail-main-image-container');
  const thumbnailsContainer = document.querySelector('.detail-thumbnails-container');
  
  if (mainImageContainer && thumbnailsContainer) {
    const containerRect = mainImageContainer.getBoundingClientRect();
    const leftEdge = containerRect.left;
    
    // Set the left padding of thumbnails container to match the main image's left edge
    thumbnailsContainer.style.paddingLeft = `${leftEdge}px`;
  }
}

// Show detail view with specific image
function showDetailView(imageIndex) {
  const images = getAllGalleryImages();
  
  if (images.length === 0 || imageIndex < 0 || imageIndex >= images.length) {
    return;
  }
  
  const currentImage = images[imageIndex];
  detailMainImage.src = currentImage.url;
  detailMainImage.alt = currentImage.alt;
  
  createThumbnails(images, imageIndex);
  
  detailView.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // Align thumbnails after a brief delay to ensure layout is complete
  setTimeout(() => {
    alignThumbnailsWithMainImage();
  }, 100);
  
  // Also align on window resize
  window.addEventListener('resize', updateThumbnailAlignment);
}

// Hide detail view
function hideDetailView() {
  detailView.classList.remove('active');
  document.body.style.overflow = '';
}

// Close button handler
if (detailClose) {
  detailClose.addEventListener('click', hideDetailView);
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && detailView.classList.contains('active')) {
    hideDetailView();
  }
});

// Close on background click
detailView.addEventListener('click', (e) => {
  if (e.target === detailView) {
    hideDetailView();
  }
});

// Export function to be called from gallery.js
window.showDetailView = showDetailView;
