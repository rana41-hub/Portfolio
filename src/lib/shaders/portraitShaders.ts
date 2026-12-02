export const REST_LIGHT_X = -0.65;
export const REST_LIGHT_Y = 0.35;

export const PORTRAIT_DIFFUSE_SRC = '/images/profile.png';
export const PORTRAIT_DEPTH_SRC = '/images/profile-depth.png';

export const PORTRAIT_VERTEX_SHADER = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vec2 raw = aPos * 0.5 + 0.5;
  vUv = vec2((raw.x - 0.5) / 1.14 + 0.535, raw.y / 1.14);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

export const PORTRAIT_FRAGMENT_SHADER = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uDiffuse;
uniform sampler2D uDepth;
uniform vec2 uMouse;
uniform vec2 uLight;
uniform vec2 uTexel;

void main() {
  if (vUv.x < 0.0 || vUv.x > 1.0 || vUv.y < 0.0 || vUv.y > 1.0) discard;
  float depth = texture2D(uDepth, vUv).r;
  vec2 uv = vUv - uMouse * depth * 0.045;
  if (uv.x < 0.002 || uv.x > 0.998 || uv.y < 0.002 || uv.y > 0.998) discard;

  vec4 diffuse = texture2D(uDiffuse, uv);
  if (diffuse.a < 0.05) discard;

  float dL = texture2D(uDepth, clamp(uv - vec2(uTexel.x, 0.0), 0.0, 1.0)).r;
  float dR = texture2D(uDepth, clamp(uv + vec2(uTexel.x, 0.0), 0.0, 1.0)).r;
  float dD = texture2D(uDepth, clamp(uv - vec2(0.0, uTexel.y), 0.0, 1.0)).r;
  float dU = texture2D(uDepth, clamp(uv + vec2(0.0, uTexel.y), 0.0, 1.0)).r;
  vec3 normal = normalize(vec3((dL - dR) * 5.2, (dD - dU) * 5.2, 1.0));

  float edgeMag = smoothstep(0.08, 0.65, length(normal.xy) * 1.6);
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 lightDir = normalize(vec3(uLight.x, uLight.y, 0.28));

  float rim = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.8) * edgeMag;
  float spec = pow(max(dot(normal, lightDir), 0.0), 16.0) * edgeMag;

  vec3 crimson = vec3(0.937, 0.267, 0.267);
  vec3 coolWhite = vec3(0.94, 0.97, 1.0);
  vec3 color = diffuse.rgb + crimson * rim * 0.85 + coolWhite * spec * 0.32;

  gl_FragColor = vec4(color, diffuse.a);
}`;
