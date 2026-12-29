import * as THREE from "three";

// Poses are 512px squares, read left to right. The pivot is the point of
// contact with the terrain, in atlas cell coordinates measured from the top.
const poses = {
  about:      { cell: 0, pivot: [140, 492], x: .707, ground: .835, size: .228 },
  themes:     { cell: 1, pivot: [267, 483], x: .044, ground: .855, size: .137 },
  prizes:     { cell: 2, pivot: [277, 490], x: .951, ground: .881, size: .155 },
  rules:      { cell: 3, pivot: [250, 501], x: .107, ground: .856, size: .205 },
  sponsors: { cell: 4, pivot: [245, 500], x: .391, ground: .968, size: .176 },
  faq:        { cell: 5, pivot: [264, 503], x: .919, ground: .815, size: .142 },
};

const vertexShader = `
  uniform int cell;
  uniform float time, age, response, wind;
  uniform vec2 pivot;
  uniform bool shadow;
  varying vec2 atlas, local;
  varying vec3 surface;
  varying float cloth;

  vec2 turn(vec2 p, vec2 joint, float angle) {
    float c = cos(angle), s = sin(angle);
    return joint + mat2(c, s, -s, c) * (p - joint);
  }

  void main() {
    vec2 p = vec2(uv.x, 1.0 - uv.y);
    local = p;
    atlas = (vec2(float(cell % 3), cell < 3 ? 1.0 : 0.0) + uv) / vec2(3., 2.);
    float breath = sin(2.25*time) + .26*sin(3.9*time);
    float lift = 1. - smoothstep(.72, 1.87, age);
    float glance = sin(time*1.35) + .28*sin(time*2.64);
    float head = .028*glance;
    vec2 neck = vec2(.51,.16);

    // Rotate around the shoulder or elbow. Weight falls to zero before
    // reaching the torso so the feet, belt and staff remain grounded.
    if (cell == 0) {
      neck = vec2(.615,.157);
      head -= .17*lift;
      float load = (.054*lift + .009*breath) * (1.-smoothstep(.62,.81,p.x));
      p = turn(p, vec2(.44,.49), load*(1.-smoothstep(.33,.66,p.y)));
    } else if (cell == 1) {
      neck = vec2(.61,.37);
      head += .08*sin(1.8*time) - .13*lift;
      float hand = smoothstep(.62,.785,p.x)*(1.-smoothstep(.47,.57,p.y));
      p = turn(p, vec2(.638,.53), hand*(.32*lift + .09*glance - .09*response));
    } else if (cell == 2 || cell == 4) {
      // The pointing arm rises with the podium. At the gate the palm opens wider.
      bool point = cell == 2;
      vec2 joint = point ? vec2(.568,.194) : vec2(.565,.212);
      float arm = smoothstep(.55,.69,p.x)*(1.-smoothstep(.26,.4,p.y));
      float sweep = point ? .53*(1.-smoothstep(1.18,2.45,age)) - .1*response
                          : .64*lift + .11*sin(1.75*time);
      p = turn(p, joint, arm*(sweep + .035*glance));
      head += .17*lift;
    } else if (cell == 3) {
      float hands = smoothstep(.51,.69,p.x)*(1.-smoothstep(.35,.48,p.y));
      p = turn(p, vec2(.55,.35), hands*(.29*lift + .065*sin(1.9*time)));
      head += .075*sin(1.9*time-.38) - .23*lift;
    } else {
      // Bring the radio to the mouth and listen when a question opens.
      float radio = smoothstep(.602,.669,p.x)*(1.-smoothstep(.25,.35,p.y));
      p = turn(p, vec2(.66,.30), radio*(.32*lift + .087*(1.+glance) - .12*response));
      head += .085*response;
    }
    float hood = 1.-smoothstep(.102,.204,length((p-neck)*vec2(1.,.64)));
    p = turn(p, neck, head*hood);
    p.y -= .006*breath*(1.-smoothstep(.15,.63,p.y))*(1.-smoothstep(.7,.8,p.x));

    // Pin cloth at the shoulder and along the legs. Waves travel toward
    // the hem with less free fabric near the knee and the planted boot.
    float seam = cell == 0 ? .61-.5*p.y : cell == 1 ? .54-.33*p.y : .53-.24*p.y;
    cloth = smoothstep(0.,.33,seam-p.x)*smoothstep(.1,.33,p.y);
    float reach = .55-p.x;
    float gust = sin(time*2.3-7.*reach+2.*p.y) + .34*sin(time*4.1-14.*reach);
    float fold = sin(31.*p.y - 16.*reach + time*3.1 + gust);
    vec3 wave = vec3(.023*gust, .04*gust+.011*fold, .046*gust+.016*fold);
    surface = vec3(p,0.) + wave*wind*cloth;
    vec2 offset = surface.xy - pivot;
    if (shadow) {
      offset = vec2(offset.x + .74*offset.y, -.21*offset.y);
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(offset.x, -offset.y, surface.z, 1.);
  }
`;

const fragmentShader = `
  uniform sampler2D poses;
  uniform int cell;
  uniform bool shadow;
  uniform float alpha, time, response;
  varying vec2 atlas, local;
  varying vec3 surface;
  varying float cloth;
  void main() {
    vec4 texel = texture2D(poses,atlas);
    if (shadow) {
      gl_FragColor = vec4(.03,.01,.0,texel.a*alpha*.67);
      return;
    }
    vec3 normal = normalize(cross(dFdx(surface),dFdy(surface)));
    vec3 color = texel.rgb * (1.17 + cloth*normal.y*.55);
    float light = 0.;
    if (cell == 1) {
      light = exp(-16.*distance(local,vec2(.841,.374))) * (.65+.32*sin(time*2.7)+response);
    } else if (cell == 3) {
      light = exp(-11.*distance(local,vec2(.707,.257))) * (.38+.17*sin(time*1.9));
    } else if (cell == 5) {
      light = exp(-52.*distance(local,vec2(.67,.124))) * (response*2.+.6*pow(abs(sin(time*2.)),10.));
    }
    gl_FragColor = vec4(color+vec3(1.,.65,.16)*light,texel.a*alpha);
  }
`;

export function createSceneGuide(loader: THREE.TextureLoader) {
  const atlas = loader.load("/textures/guide-poses.webp");
  const group = new THREE.Group();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const uniforms = {
    poses: { value: atlas }, cell: { value: 0 }, pivot: { value: new THREE.Vector2() },
    time: { value: 0 }, age: { value: 0 }, response: { value: 0 },
    wind: { value: 1 }, alpha: { value: 0 },
  };
  const geometry = new THREE.PlaneGeometry(1, 1, 48, 56);
  const layers = [true, false].map(shadow => {
    const material = new THREE.ShaderMaterial({
      vertexShader, fragmentShader, uniforms: { ...uniforms, shadow: { value: shadow } },
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.renderOrder = shadow ? 1 : 2;
    group.add(mesh);
    return material;
  });

  let scene = "";
  let entered = 0;
  let reacted = -10;

  const footer = document.querySelector("footer.event-footer");

  function place() {
    const pose = poses[scene as keyof typeof poses];
    if (!pose) return;
    const { innerWidth: w, innerHeight: h } = window;
    const narrow = w <= 1100 || h <= 620 || w/h < 1.42;
    let { x, ground, size } = pose;
    if (narrow) {
      // The side ledges are cropped in portrait. Use the exposed foreground.
      x = scene === "sponsors" ? .32 : scene === "rules" ? .25 : .76;
      ground = .966;
      size = Math.min(.135, .26*w/h);
    }
    if (scene === "faq" && footer) {
      ground = Math.min(narrow ? .86 : ground, 1-(footer.clientHeight+12)/h);
    }
    const facing = scene === "prizes" || scene === "faq" || (narrow && scene === "themes") ? -1 : 1;
    uniforms.cell.value = pose.cell;
    uniforms.pivot.value.set(pose.pivot[0]/512, pose.pivot[1]/512);
    uniforms.wind.value = scene === "themes" ? .61 : scene === "about" ? 1.35 : 1;
    group.position.set(2*x-1, 1-2*ground, -.5);
    group.scale.set(facing*2*size*h/w, 2*size, 1);
  }

  const observer = new ResizeObserver(place);
  if (footer) observer.observe(footer);

  function react(event: Event) {
    if (event.target instanceof Element && event.target.closest(".questions button, .prize-amount, .theme-grid li")) {
      reacted = performance.now()/1000;
    }
  }
  document.addEventListener("click", react);
  document.addEventListener("pointerover", react);

  return {
    group,
    resize: place,
    update(next: string, alpha: number, time: number) {
      if (next !== scene) {
        scene = next;
        entered = time - (alpha < 1 ? .55 : 0);
        reacted = -10;
        place();
      }
      group.visible = Object.hasOwn(poses, scene) && !!atlas.image;
      if (!group.visible) return;
      const fade = THREE.MathUtils.smoothstep;
      uniforms.alpha.value = alpha;
      uniforms.age.value = reduced.matches ? 3 : time-entered;
      uniforms.time.value = reduced.matches ? 0 : time;
      const since = performance.now()/1000 - reacted;
      uniforms.response.value = reduced.matches ? 0 : fade(since,0,.22)*(1-fade(since,.35,1.2));
    },
    dispose() {
      document.removeEventListener("click", react);
      document.removeEventListener("pointerover", react);
      observer.disconnect();
      atlas.dispose();
      layers.forEach(layer => layer.dispose());
      geometry.dispose();
    },
  };
}
