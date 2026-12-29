import * as THREE from "three";

// The wall is off-center. Keep its position on narrow screens by cropping
// around the hanging rail instead of the middle of the background.
export const wallX = 1386 / 1672;

const vertexShader = `
  uniform float time, crop, shadow;
  varying vec2 weave;
  varying vec3 cloth;
  void main() {
    float u = uv.x;
    float drop = 1.-uv.y;
    float free = smoothstep(.03,1.,drop);
    float gust = sin(2.*time - 4.*drop) + .44*sin(3.3*time - 6.*drop);
    float wave = sin(9.*u - 6.*drop + time*3.1);
    float pleats = sin(25.*u + drop*1.8*gust) + .3*sin(44.*u - 4.*drop);
    // The upper seam follows the parapet, the lower corners taper to a pennant.
    float hem = 1.-.175*abs(u*2.-1.);
    float depth = drop*(3.*pleats + 8.*wave) + free*(13.+9.*gust);
    cloth = vec3(
      1331. + u*110. - 7.*drop - free*(13.+13.*gust) - depth*.27,
      301. - u*48. + drop*hem*(230.+12.*u) + free*(4.*wave+5.*gust),
      depth
    );
    vec2 wall = cloth.xy + shadow*vec2(5.+.39*depth,6.+.17*depth);
    float x = (wall.x-1386.)/(1672.*crop) + 1386./1672.;
    gl_Position = vec4(2.*x-1.,1.-2.*wall.y/941.,0.,1.);
    weave = vec2(u,drop);
  }
`;

const fragmentShader = `
  uniform sampler2D artwork;
  uniform float alpha, shadow;
  varying vec2 weave;
  varying vec3 cloth;
  void main() {
    if (shadow > .5) {
      gl_FragColor = vec4(.06,.013,.004,.57*alpha);
      return;
    }
    vec3 n = normalize(cross(dFdx(cloth),dFdy(cloth)));
    float light = dot(n,normalize(vec3(-.8,.48,.52)));
    float thread = fract(sin(dot(floor(weave*vec2(245.,530.)),vec2(12.9898,78.233)))*43758.54);
    float side = min(weave.x,1.-weave.x);
    float seam = min(side,(1.-weave.y)*2.);
    float border = 1.-smoothstep(.005,.013,abs(seam-.038));
    vec3 red = mix(vec3(.24,.048,.014),vec3(.58,.145,.033),weave.y);
    vec3 gold = vec3(1.,.715,.292);
    vec3 fabric = mix(red,gold,border*.85);
    // Same bounding box as .jnu-emblem in the organizer panel.
    vec2 mark = (weave-vec2(.165,.22))/vec2(.67,.42);
    vec2 pixel = vec2(279.,417.) + clamp(mark,0.,1.)*vec2(100.,130.);
    float ink = smoothstep(.32,.86,texture2D(artwork,vec2(pixel.x/1671.,1.-pixel.y/941.)).g);
    fabric = mix(fabric,gold*1.45,ink);
    fabric *= .85+.36*light+.09*thread;
    if (weave.y < .026) fabric = gold*(.42+.51*sin(weave.y*125.));
    gl_FragColor = vec4(fabric,alpha);
  }
`;

export function createFortressBanner(loader: THREE.TextureLoader) {
  const artwork = loader.load("/textures/theme-pannel/f545e911-042b-45a6-9b88-445a0ceeb1c1.webp");
  const uniforms = { artwork: { value: artwork }, alpha: { value: 0 }, crop: { value: 1 }, time: { value: 0 } };
  const group = new THREE.Group();
  const geometry = new THREE.PlaneGeometry(1, 1, 56, 64);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const materials = [1, 0].map(shadow => {
    const material = new THREE.ShaderMaterial({
      uniforms: { ...uniforms, shadow: { value: shadow } },
      vertexShader, fragmentShader, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.renderOrder = -2-shadow;
    group.add(mesh);
    return material;
  });
  return {
    group,
    update(time: number, alpha: number, crop: number) {
      group.visible = alpha > 0 && !!artwork.image;
      uniforms.alpha.value = alpha;
      uniforms.crop.value = crop;
      uniforms.time.value = reduced.matches ? 0 : time;
    },
    dispose() {
      materials.forEach(material => material.dispose());
      geometry.dispose();
      artwork.dispose();
    },
  };
}
