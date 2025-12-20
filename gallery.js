// Gallery configuration - matching Figma layout exactly
const GALLERY_CONFIG = {
  totalImages: 24, // Base images from Figma
  repeatCount: 3, // Repeat images for infinite scroll effect
  gap: 96, // HStack spacing: 96px
  containerWidth: 1728, // Container width: 1728px
  containerHeight: 1117, // Container height: 1117px
  viewportCenter: window.innerWidth / 2,
  fadeZone: 400, // pixels from center where fade starts
  maxBlur: 3,
  minSaturation: 0.1,
};

// Image data - using actual images from Figma design
// Images are organized by type (portrait/landscape) based on their descriptions
// Portrait images: taller than wide (168 × 211)
// Landscape images: wider than tall (168 × 95 with 58px padding)
const IMAGE_SOURCES = {
  portrait: [
    // Portrait images (taller than wide) - 168 × 211
    "assets/photo-1624766154813-b042c1afdbc6-9f4981e7-86b0-4638-b58e-4821282d3b14.png", // Child with sparkler (portrait)
    "assets/photo-1728221850145-dad4cea79be8-c3e32fdd-67f9-4aeb-98ac-7de90295a0a9.png", // Child with firework (portrait)
    "assets/photo-1628705941782-00a5146c0687-3e08af50-018f-4ea5-b1c1-ee1f4e512420.png", // Silhouetted figures (portrait)
    "assets/photo-1728221849547-2ee724eeb884-573c4964-f579-499d-b0e2-a5e0aa741f0d.png", // Dragonfly (portrait)
    "assets/photo-1625059449504-24c1c9b068da-69f9ab5e-484d-4bc9-a1d7-f83030c14f0a.png", // Peachy flowers (portrait)
    "assets/photo-1623128446387-03566ba52727-495b2de2-4395-4562-9ce3-d2d6c2316c90.png", // Oil lamp (portrait)
    "assets/photo-1623127847471-c940f18351a6-c5c3602a-578c-4886-8921-ff034bab6fae4.png", // Yellow flower (portrait)
    "assets/photo-1623128073791-5c31c3dfef1b-db405604-2e5c-4303-9a8d-8317b1aee061.png", // White cross (portrait)
    "assets/photo-1635695803230-8a52399cc972-36dde885-0c77-43be-8fb6-07fe4fa25dce.png", // Lizard on branch (portrait)
    "assets/photo-1625062570762-52145171b22b-02cd13fd-0762-4e48-834c-4bcc7e2ac9e7.png", // Stormy ocean (portrait)
    "assets/photo-1705153302011-fb38fbec46f0-a14f2f79-657c-488d-aa57-c4baf346cf74.png", // Green plant (portrait)
    "assets/photo-1628705840133-ca2f23d77b81-65f32a7e-5b71-4e40-8151-0e4447ab3f9b.png", // Ocean with figures (portrait) - FIXED
    "assets/photo-1705153301938-2269541b3247-f4b09c22-52ee-42af-bed3-b3b9294621f9.png", // White goose (portrait) - NEW
    "assets/photo-1623127629862-e857870876b3-66c598bf-6345-4f75-8949-e3f9a6d2fae4.png", // Light flowers (portrait)
    "assets/photo-1628705941736-4b9191a290b1-b17046d6-dcf3-46ce-997b-b99347ce4241.png", // Misty landscape (portrait)
    "assets/photo-1635785885374-b4c2b489ffbb-c499d238-9cc2-4116-b03a-9a4b454c48a5.png", // Lizard on fence (portrait)
    "assets/photo-1705153302159-bbf682956344-b746fa09-c951-4c52-8fae-cbdb0011c5d4.png", // Jumping spider (portrait) - NEW
  ],
  landscape: [
    // Landscape images (wider than tall) - 168 × 95 (with 58px padding)
    "assets/photo-1728221850105-759943842f4f-02b13919-b2c5-4001-9107-b0e44e9585b5.png", // Military jets formation (landscape) - NEW
    "assets/photo-1705153302520-787cff9025ee-0532dff4-8a1a-4147-9ef0-6da36402d5c1.png", // Red airplanes (landscape) - NEW
    "assets/photo-1628705942237-98a57e117928-9194e000-8ab3-4cc9-87e8-3f1c99a36d45.png", // Sparklers (landscape)
    "assets/photo-1705153302493-dbe324c5bed3-f9481ee5-21c1-43f8-a594-359332ca47ce.png", // Fireworks burst (landscape) - NEW
    "assets/photo-1605864189142-baf660372c76-3bf1383a-2f21-4243-bdce-5ac763ec1360.png", // Pool table (landscape)
    "assets/photo-1705153302522-2f25cc5a71bc-6dfe9cd6-b497-47d2-ba4b-1d950bf06cc7.png", // White bird (landscape)
    "assets/photo-1623128226986-56adfdb17c4a-428e91ed-3ced-4fbe-93a6-4c3514b86675.png", // Monument (landscape)
    "assets/photo-1625060958567-8ceab8fb0104-dfc7b046-62f5-43e1-88db-cf3eb3fc7e3d.png", // Misty forest (landscape)
    "assets/photo-1624784933868-1679315a38e9-300db685-c1cf-4324-a1a9-aa90f0932800.png", // Dog at gate (landscape)
    "assets/photo-1628705942143-255ef8642b50-96142f0b-7a44-4482-84ce-cf4e81cce153.png", // Dragonfly on leaf (landscape)
    "assets/photo-1625079624738-807c6654a033-86447b5a-3669-4c4d-b64f-ed65772879f6.png", // White duck (landscape)
    "assets/photo-1628705942387-b75dce52e38b-c8908a3c-d1fe-4703-97cd-1cf76bab1687.png", // Archway (landscape)
    "assets/photo-1645769302856-40b63a3b38d0-372f9232-5a36-4743-9427-80e5922bbdb1.png", // Green foliage (landscape)
    "assets/photo-1728221850025-29a474879718-5cf63625-e4a6-4cf6-af4a-e88672b05716.png", // Butterfly on leaf (landscape) - NEW
  ]
};

// Layout pattern matching Figma design exactly
// 4 rows x 6 columns = 24 images total
// Based on the exact Figma screenshot description
const LAYOUT_PATTERN = [
  // Row 1: 6 items
  { type: "landscape", colSpan: 1 }, // R1C1: Military jets in formation
  { type: "portrait", colSpan: 1 },  // R1C2: Green hills/mountains
  { type: "landscape", colSpan: 1 },  // R1C3: Dark green foliage
  { type: "portrait", colSpan: 1 },  // R1C4: Insect on plant
  { type: "landscape", colSpan: 1 },  // R1C5: Boat on water
  { type: "portrait", colSpan: 1 },   // R1C6: Light flowers
  
  // Row 2: 6 items
  { type: "portrait", colSpan: 1 },  // R2C1: Child with sparkler
  { type: "portrait", colSpan: 1 },  // R2C2: Yellow flower
  { type: "portrait", colSpan: 1 },  // R2C3: White cross on hill
  { type: "landscape", colSpan: 1 },  // R2C4: Fireworks/sparks
  { type: "portrait", colSpan: 1 },  // R2C5: Macaw parrot (using lizard as substitute)
  { type: "landscape", colSpan: 1 },  // R2C6: Sparkler close-up
  
  // Row 3: 6 items
  { type: "portrait", colSpan: 1 },  // R3C1: Silhouetted figures
  { type: "portrait", colSpan: 1 },  // R3C2: Lizard on fence
  { type: "landscape", colSpan: 1 },  // R3C3: Fireworks burst
  { type: "landscape", colSpan: 1 },  // R3C4: Archway path
  { type: "landscape", colSpan: 1 },  // R3C5: Misty mountains
  { type: "portrait", colSpan: 1 },   // R3C6: Stormy ocean waves
  
  // Row 4: 6 items
  { type: "landscape", colSpan: 1 },  // R4C1: Red airplanes formation
  { type: "portrait", colSpan: 1 },   // R4C2: Green plant close-up
  { type: "portrait", colSpan: 1 },   // R4C3: Ocean with figures
  { type: "portrait", colSpan: 1 },   // R4C4: Oil lamp (diya)
  { type: "portrait", colSpan: 1 },   // R4C5: White goose
  { type: "landscape", colSpan: 1 },  // R4C6: Butterfly on leaf
];

// Direct mapping of images to positions (0-23) matching the layout pattern
// Each position gets a specific image based on the layout pattern type
const IMAGE_MAPPING = [
  // Row 1: 6 items (indices 0-5)
  { url: IMAGE_SOURCES.landscape[0], type: "landscape" }, // R1C1: Military jets
  { url: IMAGE_SOURCES.portrait[0], type: "portrait" },   // R1C2: Green hills
  { url: IMAGE_SOURCES.landscape[1], type: "landscape" }, // R1C3: Dark green foliage
  { url: IMAGE_SOURCES.portrait[1], type: "portrait" },   // R1C4: Insect on plant
  { url: IMAGE_SOURCES.landscape[2], type: "landscape" }, // R1C5: Boat on water
  { url: IMAGE_SOURCES.portrait[2], type: "portrait" },   // R1C6: Light flowers
  
  // Row 2: 6 items (indices 6-11)
  { url: IMAGE_SOURCES.portrait[3], type: "portrait" },   // R2C1: Child with sparkler
  { url: IMAGE_SOURCES.portrait[4], type: "portrait" },   // R2C2: Yellow flower
  { url: IMAGE_SOURCES.portrait[5], type: "portrait" },   // R2C3: White cross
  { url: IMAGE_SOURCES.landscape[3], type: "landscape" }, // R2C4: Fireworks/sparks
  { url: IMAGE_SOURCES.portrait[6], type: "portrait" },   // R2C5: Macaw/lizard
  { url: IMAGE_SOURCES.landscape[4], type: "landscape" }, // R2C6: Sparkler close-up
  
  // Row 3: 6 items (indices 12-17)
  { url: IMAGE_SOURCES.portrait[7], type: "portrait" },   // R3C1: Silhouetted figures
  { url: IMAGE_SOURCES.portrait[8], type: "portrait" },   // R3C2: Lizard on fence
  { url: IMAGE_SOURCES.landscape[5], type: "landscape" }, // R3C3: Fireworks burst
  { url: IMAGE_SOURCES.landscape[6], type: "landscape" }, // R3C4: Archway path
  { url: IMAGE_SOURCES.landscape[7], type: "landscape" }, // R3C5: Misty mountains
  { url: IMAGE_SOURCES.portrait[9], type: "portrait" },   // R3C6: Stormy ocean
  
  // Row 4: 6 items (indices 18-23)
  { url: IMAGE_SOURCES.landscape[8], type: "landscape" }, // R4C1: Red airplanes
  { url: IMAGE_SOURCES.portrait[10], type: "portrait" },   // R4C2: Green plant
  { url: IMAGE_SOURCES.portrait[11], type: "portrait" },   // R4C3: Ocean with figures (INDEX 20 - IMAGE 21)
  { url: IMAGE_SOURCES.portrait[12], type: "portrait" },   // R4C4: Oil lamp
  { url: IMAGE_SOURCES.portrait[13], type: "portrait" },   // R4C5: White goose
  { url: IMAGE_SOURCES.landscape[9], type: "landscape" },  // R4C6: Butterfly on leaf
];

// Get image data and layout info based on layout pattern
// This ensures each position gets the correct type (portrait/landscape) from the layout pattern
function getImageData(index) {
  const layoutItem = LAYOUT_PATTERN[index];
  if (!layoutItem) {
    // Fallback if index is out of bounds
    return {
      image: { url: IMAGE_SOURCES.portrait[0], type: "portrait" },
      layout: { type: "portrait", colSpan: 1 }
    };
  }
  
  // Use direct mapping if available, otherwise fall back to cycling
  if (IMAGE_MAPPING[index]) {
    return {
      image: IMAGE_MAPPING[index],
      layout: layoutItem
    };
  }
  
  // Fallback: cycle through images of the correct type
  const imagesOfType = IMAGE_SOURCES[layoutItem.type] || IMAGE_SOURCES.portrait;
  const imageIndex = index % imagesOfType.length;
  return {
    image: { url: imagesOfType[imageIndex], type: layoutItem.type },
    layout: layoutItem
  };
}

// Create gallery item
function createGalleryItem(imageData, index, layoutItem) {
  const item = document.createElement("div");
  item.className = `gallery-item ${imageData.type}`;
  item.setAttribute("data-index", index);
  
  // Set column index for wavy effect
  // For grid: items are placed row by row, so column pattern = index % 6
  // This works because we have 6 columns per set and items fill row by row
  const columnIndex = index % 6; // Pattern repeats every 6 columns
  item.setAttribute("data-column", columnIndex);
  
  // Apply column span if specified
  if (layoutItem && layoutItem.colSpan) {
    item.style.gridColumn = `span ${layoutItem.colSpan}`;
  }
  
  const img = document.createElement("img");
  img.alt = `Gallery image ${index + 1}`;
  img.loading = "lazy";
  
  // Set image dimensions based on type
  if (imageData.type === 'portrait') {
    // Portrait: 168 × 211
    img.width = 168;
    img.height = 211;
  } else if (imageData.type === 'landscape') {
    // Landscape: 168 × 95 (container 211 - 58 top - 58 bottom = 95)
    img.width = 168;
    img.height = 95;
  } else {
    // Square: 168 × 168
    img.width = 168;
    img.height = 168;
  }
  
  img.src = imageData.url;
  
  // Handle image load errors
  img.onerror = function() {
    console.warn(`Failed to load image ${index + 1}: ${imageData.url}`);
  };
  
  // Add click handler to open detail view
  item.style.cursor = 'pointer';
  item.addEventListener('click', () => {
    // Calculate the actual index in the base image set (not repeated)
    const baseIndex = index % GALLERY_CONFIG.totalImages;
    if (window.showDetailView) {
      window.showDetailView(baseIndex);
    }
  });
  
  item.appendChild(img);
  return item;
}

// Initialize gallery with repeated images for infinite scroll
function initGallery() {
  const gallery = document.getElementById("gallery");
  gallery.innerHTML = "";
  
  // Create multiple sets of images for smooth scrolling
  // Layout: 4 rows x 6 columns = 24 images per set
  // We'll repeat the entire set horizontally
  const rowsPerSet = 4;
  const columnsPerSet = 6;
  const totalColumns = columnsPerSet * GALLERY_CONFIG.repeatCount;
  const totalItems = GALLERY_CONFIG.totalImages * GALLERY_CONFIG.repeatCount;
  
  // Create items in the correct order for grid layout
  // Grid fills row by row, so we need to organize items properly
  for (let set = 0; set < GALLERY_CONFIG.repeatCount; set++) {
    // For each set, add all 24 images in order (row by row)
    for (let i = 0; i < GALLERY_CONFIG.totalImages; i++) {
      const globalIndex = set * GALLERY_CONFIG.totalImages + i;
      const { image, layout } = getImageData(i);
      const item = createGalleryItem(image, globalIndex, layout);
      gallery.appendChild(item);
    }
  }
  
  // Update grid to accommodate all columns
  gallery.style.gridTemplateColumns = `repeat(${totalColumns}, var(--portrait-width))`;
  
  // Ensure gallery has enough width to scroll
  // Calculate total width: (item width + gap) * totalColumns - gap
  const itemWidth = 168; // --portrait-width
  const gap = GALLERY_CONFIG.gap;
  const totalWidth = (itemWidth + gap) * totalColumns - gap;
  gallery.style.minWidth = `${totalWidth}px`;
}

// Calculate distance from viewport center
function getDistanceFromCenter(element) {
  const rect = element.getBoundingClientRect();
  const elementCenter = rect.left + rect.width / 2;
  const viewportCenter = window.innerWidth / 2;
  return Math.abs(elementCenter - viewportCenter);
}

// Apply fade effect based on distance from center (Photoyoshi style)
function updateImageEffects() {
  const items = document.querySelectorAll(".gallery-item");
  const viewportCenter = window.innerWidth / 2;
  
  items.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const itemCenter = rect.left + rect.width / 2;
    const distance = Math.abs(itemCenter - viewportCenter);
    
    // Normalize distance (0 = center, 1 = edge of fade zone)
    const normalizedDistance = Math.min(distance / GALLERY_CONFIG.fadeZone, 1);
    
    // Calculate saturation (1.0 at center, minSaturation at edge)
    const saturation = 1.0 - normalizedDistance * (1.0 - GALLERY_CONFIG.minSaturation);
    
    // Calculate blur (0 at center, maxBlur at edge)
    const blur = normalizedDistance * GALLERY_CONFIG.maxBlur;
    
    // Calculate opacity (1.0 at center, 0.4 at edge)
    const opacity = 1.0 - normalizedDistance * 0.6;
    
    // Apply effects
    item.style.filter = `saturate(${saturation}) blur(${blur}px)`;
    item.style.opacity = opacity;
    
    // Remove old classes
    item.classList.remove("focused", "faded", "transitioning");
    
    // Add appropriate class
    if (normalizedDistance < 0.2) {
      item.classList.add("focused");
    } else if (normalizedDistance > 0.8) {
      item.classList.add("faded");
    } else {
      item.classList.add("transitioning");
    }
  });
}

// Handle horizontal scroll
let scrollTimeout;
function handleScroll() {
  if (scrollTimeout) {
    cancelAnimationFrame(scrollTimeout);
  }
  
  scrollTimeout = requestAnimationFrame(() => {
    updateImageEffects();
  });
}

// Smooth scroll handler with throttling
let ticking = false;
function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      handleScroll();
      ticking = false;
    });
    ticking = true;
  }
}

// Setup horizontal scroll on gallery container
function setupHorizontalScroll() {
  const galleryContainer = document.querySelector('.gallery-container');
  if (galleryContainer) {
    galleryContainer.addEventListener('scroll', onScroll, { passive: true });
    
    // Also enable mouse wheel horizontal scrolling
    galleryContainer.addEventListener('wheel', (e) => {
      // If scrolling vertically, prevent default and scroll horizontally instead
      if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) {
        e.preventDefault();
        galleryContainer.scrollLeft += e.deltaY;
      }
    }, { passive: false });
  }
}

// Initialize on load
document.addEventListener("DOMContentLoaded", () => {
  initGallery();
  
  // Wait a frame for layout to settle
  requestAnimationFrame(() => {
    updateImageEffects();
    
    // Setup horizontal scroll on gallery container
    setupHorizontalScroll();
    
    // Update effects on resize
    window.addEventListener("resize", () => {
      GALLERY_CONFIG.viewportCenter = window.innerWidth / 2;
      updateImageEffects();
    });
    
    // View toggle buttons
    const viewButtons = document.querySelectorAll(".view-btn");
    viewButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        viewButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  });
});

// Update effects on scroll and periodically for smooth animation
let animationFrameId;
function animate() {
  updateImageEffects();
  animationFrameId = requestAnimationFrame(animate);
}
animate();

const container = document.querySelector(".gallery-container");
const items = document.querySelectorAll(".gallery-item");

container.addEventListener("scroll", () => {
  const scrollX = container.scrollLeft;

  items.forEach((item, index) => {
    const baseOffset =
      parseFloat(
        getComputedStyle(item).getPropertyValue("--base-offset")
      ) || 0;

    const wave =
      Math.sin(scrollX * 0.01 + index * 0.6) * 24;

    item.style.transform = `translateY(${baseOffset + wave}px)`;
  });
});
