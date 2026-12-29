import * as THREE from "three";

// Coordinates are in body heights, with the origin between the boots.
// The collar stays fixed while waves travel along and across the fabric.
const clothVertex = `
  uniform float time;
  varying vec3 cloth;
  varying vec2 weave;
  void main() {
    float u = uv.x;
    float s = 1.0 - uv.y;
    float freeEnd = s * s;
    float gust = sin(1.65*time - 4.1*s) + 0.42*sin(2.7*time - 6.3*s + u);
    float wave = sin(3.5*time - 8.0*s + 4.0*u);
    float pleat = 21.0*u + 0.8*sin(7.0*u + 2.1*s) + s*(0.72*wave + 0.5*gust);
    float fold = sin(pleat) + 0.22*sin(pleat*2.0 + 0.6);
    float spread = 0.174 + 0.24*s;
    float drift = -0.02 - 0.35*pow(s, 1.48) - 0.043*freeEnd*gust;
    float drop = 0.58*s + 0.145*(u-0.5)*freeEnd;
    float hem = freeEnd*(0.014*fold + 0.036*wave + 0.042*gust);
    float collar = 0.82 - 0.025*cos((u-0.5)*3.14) + 0.003*sin(20.0*u);
    cloth = vec3(
      drift + (u - 0.5)*spread + s*0.011*fold,
      collar - drop + hem,
      0.045 + s*0.1 + (0.007 + 0.017*s)*fold + s*0.03*wave
    );
    weave = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(cloth, 1.0);
  }
`;

const clothFragment = `
  uniform float alpha;
  varying vec3 cloth;
  varying vec2 weave;
  void main() {
    vec3 n = normalize(cross(dFdx(cloth), dFdy(cloth)));
    float sun = dot(n, normalize(vec3(0.94, 0.48, 0.08)));
    float light = pow(0.5 + 0.5*sun, 2.5);
    float edge = pow(1.0 - abs(n.z), 3.0);
    float grain = fract(sin(dot(floor(weave*550.0), vec2(12.9898,78.233))) * 43758.5453);
    vec3 color = vec3(0.046,0.032,0.028) + vec3(0.16,0.085,0.047)*light;
    color += vec3(0.43,0.17,0.035)*edge*light;
    color *= 0.88 + 0.24*grain;
    float seam = min(weave.x, min(1.0-weave.x, weave.y));
    color += vec3(0.5,0.21,0.06)*(1.0-smoothstep(0.0,0.009,seam))*(0.25 + light);
    gl_FragColor = vec4(color, alpha);
  }
`;

export function createHeroTraveler(loader: THREE.TextureLoader) {
  const group = new THREE.Group();
  const portrait = loader.load("/textures/traveler.webp");
  portrait.colorSpace = THREE.SRGBColorSpace;
  const body = new THREE.Mesh(
    new THREE.PlaneGeometry(923 / 1704, 1),
    new THREE.MeshBasicMaterial({ map: portrait, transparent: true, depthWrite: false })
  );
  body.position.y = 0.475;
  body.renderOrder = 2;

  // Project the silhouette away from the sun along the foreground ridge.
  const shadow = new THREE.Mesh(
    body.geometry,
    new THREE.MeshBasicMaterial({ map: portrait, color: 0x080201, transparent: true, depthWrite: false })
  );
  shadow.matrixAutoUpdate = false;
  shadow.matrix.set(
    1, -0.86, 0, -0.4085,
    0, -0.24, 0, -0.114,
    0, 0, 1, -0.01,
    0, 0, 0, 1
  );
  shadow.material.side = THREE.DoubleSide;
  shadow.renderOrder = 1;

  const uniforms = { time: { value: 0 }, alpha: { value: 1 } };
  const cape = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1, 72, 64),
    new THREE.ShaderMaterial({
      vertexShader: clothVertex,
      fragmentShader: clothFragment,
      uniforms,
      transparent: true,
      side: THREE.DoubleSide,
    })
  );
  cape.renderOrder = 3;
  group.add(shadow, body, cape);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  return {
    group,
    resize(width: number, height: number) {
      const portraitView = width < height;
      const size = Math.min(height * 0.38, width * 0.29);
      const x = portraitView ? 0.19 : 0.17;
      const ground = portraitView ? 0.93 : 0.85;
      group.scale.set(2 * size / width, 2 * size / height, 1);
      group.position.set(2 * x - 1, 1 - 2 * ground, -0.5);
    },
    update(time: number, visibility: number) {
      group.visible = visibility > 0 && !!portrait.image;
      uniforms.time.value = reduced.matches ? 0 : time;
      uniforms.alpha.value = body.material.opacity = visibility;
      shadow.material.opacity = visibility * 0.72;
    },
    dispose() {
      portrait.dispose();
      body.geometry.dispose();
      body.material.dispose();
      shadow.material.dispose();
      cape.geometry.dispose();
      cape.material.dispose();
    },
  };
}
