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
  const u_loadingProgress = gl.getUniformLocation(program, "u_loadingProgress");

  let mouseX = 0;
  let mouseY = 0;
  let loadingProgress = 0;
  let isLoaded = false;

  // Smooth easing function (ease-in-out cubic)
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  // Automatic loading animation
  const loadingDuration = 3000; // 3 seconds
  let loadingStartTime = null;

  function updateLoadingProgress(timestamp) {
    if (!loadingStartTime) {
      loadingStartTime = timestamp;
    }
    
    const elapsed = timestamp - loadingStartTime;
    const rawProgress = Math.min(elapsed / loadingDuration, 1);
    loadingProgress = easeInOutCubic(rawProgress);
    
    // When loading reaches 100%, show the home page
    if (loadingProgress >= 1.0 && !isLoaded) {
      isLoaded = true;
      showHomePage();
    }
  }

  function showHomePage() {
    // Fade in the canvas/content
    canvas.style.opacity = "1";
    canvas.style.transition = "opacity 0.5s ease-in";
    
    // Enable scrolling after loading
    document.body.style.overflow = "auto";
  }

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / canvas.width) * 2 - 1;
    mouseY = -((e.clientY / canvas.height) * 2 - 1);
  });

  // Initialize: hide canvas initially, will fade in when loaded
  canvas.style.opacity = "0";
  document.body.style.overflow = "hidden";

  function render(t) {
    // Update loading progress automatically
    updateLoadingProgress(t);
    
    gl.uniform1f(u_time, t * 0.001);
    gl.uniform2f(u_resolution, canvas.width, canvas.height);
    gl.uniform2f(u_mouse, mouseX, mouseY);
    gl.uniform1f(u_loadingProgress, loadingProgress);

    gl.drawArrays(gl.TRIANGLES, 0, 6);
    requestAnimationFrame(render);
  }

  render(0);
}

start();
