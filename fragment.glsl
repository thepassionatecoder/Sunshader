precision mediump float;

uniform float u_time;
uniform vec2 u_mouse;
uniform vec2 u_resolution;
uniform float u_scrollProgress;
varying vec2 v_uv;

float noise(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 2.0;
  for (int i = 0; i < 6; i++) {
    value += amplitude * noise(p * frequency);
    amplitude *= 0.5;
    frequency *= 2.0;
  }
  return value;
}

float circle(vec2 uv, vec2 center, float radius, float blur) {
  float d = length(uv - center);
  return smoothstep(radius, radius - blur, d);
}

void main() {
  vec2 uv = (gl_FragCoord.xy / u_resolution.xy) * 2.0 - 1.0;
  uv.x *= u_resolution.x / u_resolution.y;

  // Scroll-based zoom out: scale UV coordinates (smaller scale = zoom out)
  // Start at 1.0, smoothly transition to smaller values as scroll increases
  float zoomScale = mix(1.0, 0.3, u_scrollProgress);
  uv *= zoomScale;

  vec2 center = vec2(0.0);
  float mouseInfluence = length(u_mouse - uv) * 0.5;

  float time = u_time * 0.5;

  // Sun core - expand as scroll progresses
  // Base radius grows from 0.4 to 2.5 (fills screen)
  float baseRadius = mix(0.4, 2.5, u_scrollProgress);
  float blurAmount = mix(0.1, 0.8, u_scrollProgress);
  float sun = circle(uv, center, baseRadius, blurAmount);

  // Corona effect - fade out as we scroll
  float coronaIntensity = mix(1.0, 0.0, smoothstep(0.3, 0.7, u_scrollProgress));
  float corona = 0.0;
  if (coronaIntensity > 0.01) {
    for (int j = 0; j < 63; j++) {
      float i = float(j) * 0.1;

      vec2 offset = vec2(cos(i), sin(i));
      float coronaRadius = mix(0.8, 3.0, u_scrollProgress);
      corona += fbm(uv + offset * time) *
                circle(uv, center, coronaRadius + sin(time + i) * 0.1, 0.5) *
                coronaIntensity;
    }
  }

  // Surface detail - fade out as we scroll
  float surfaceIntensity = mix(1.0, 0.0, smoothstep(0.2, 0.6, u_scrollProgress));
  float surface = fbm(uv * 4.0 + time) * sun * surfaceIntensity;

  // Mouse interaction - fade out as we scroll
  float mouseIntensity = mix(1.0, 0.0, smoothstep(0.0, 0.5, u_scrollProgress));
  float distortion = sin(mouseInfluence * 10.0 - time) * 0.1 * mouseIntensity;

  // Base color transitions from orange to yellow
  vec3 baseColor = mix(vec3(1.0, 0.5, 0.2), vec3(1.0, 0.95, 0.7), u_scrollProgress);
  vec3 highlightColor = mix(vec3(1.0, 0.8, 0.3), vec3(1.0, 0.98, 0.85), u_scrollProgress);
  
  vec3 color = baseColor;
  color = mix(color, highlightColor, surface);
  color += vec3(1.0, 0.4, 0.1) * corona * 0.3 * coronaIntensity;
  color *= (1.0 + distortion);

  // Glow - expand and fade
  float glowRadius = mix(1.2, 4.0, u_scrollProgress);
  float glowBlur = mix(1.0, 2.0, u_scrollProgress);
  float glowIntensity = mix(0.3, 0.0, smoothstep(0.5, 0.9, u_scrollProgress));
  float glow = circle(uv, center, glowRadius, glowBlur);
  color += vec3(1.0, 0.3, 0.1) * glow * glowIntensity;

  // Final fade to solid yellow background
  // Smooth transition from sun to solid yellow (dim yellow)
  vec3 solidYellow = vec3(1.0, 0.98, 0.85);
  float fadeToSolid = smoothstep(0.7, 1.0, u_scrollProgress);
  color = mix(color, solidYellow, fadeToSolid);

  gl_FragColor = vec4(color, 1.0);
}