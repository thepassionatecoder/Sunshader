const canvas = document.getElementById("c");
const gl = canvas.getContext("webgl");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
gl.viewport(0, 0, canvas.width, canvas.height);

// Helper to load shader files
async function loadShader(url) {
  const res = await fetch(url);
  return res.text();
}

async function start() {
  const vertexSource = await loadShader("vertex.glsl");
  const fragmentSource = await loadShader("fragment.glsl");

  function compile(type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(s));
    }
    return s;
  }

  const vs = compile(gl.VERTEX_SHADER, vertexSource);
  const fs = compile(gl.FRAGMENT_SHADER, fragmentSource);

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.useProgram(program);

  // Fullscreen quad
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([
      -1, -1, 1, -1, -1, 1,
      -1, 1, 1, -1, 1, 1,
    ]),
    gl.STATIC_DRAW
  );

  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const u_time = gl.getUniformLocation(program, "u_time");
  const u_resolution = gl.getUniformLocation(program, "u_resolution");
  const u_mouse = gl.getUniformLocation(program, "u_mouse");
  const u_scrollProgress = gl.getUniformLocation(program, "u_scrollProgress");

  let mouseX = 0;
  let mouseY = 0;
  let scrollProgress = 0;

  // Smooth easing function (ease-in-out cubic)
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  // Calculate scroll progress with smooth easing
  function updateScrollProgress() {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const rawProgress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
    scrollProgress = easeInOutCubic(rawProgress);
  }

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / canvas.width) * 2 - 1;
    mouseY = -((e.clientY / canvas.height) * 2 - 1);
  });

  window.addEventListener("scroll", () => {
    updateScrollProgress();
  });

  // Initialize scroll progress
  updateScrollProgress();

  function render(t) {
    gl.uniform1f(u_time, t * 0.001);
    gl.uniform2f(u_resolution, canvas.width, canvas.height);
    gl.uniform2f(u_mouse, mouseX, mouseY);
    gl.uniform1f(u_scrollProgress, scrollProgress);

    gl.drawArrays(gl.TRIANGLES, 0, 6);
    requestAnimationFrame(render);
  }

  render(0);
}

start();

/* ================================
   DOM Gallery Wave (Non-WebGL)
   ================================ */

   const galleryContainer = document.querySelector(".gallery-container");

   function setupGalleryWave() {
     const items = document.querySelectorAll(".gallery-item");
     if (!galleryContainer || !items.length) return;
   
     galleryContainer.addEventListener("scroll", () => {
       const scrollX = galleryContainer.scrollLeft;
   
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
   }
   
   // Run after images are injected
   window.addEventListener("load", setupGalleryWave);
   