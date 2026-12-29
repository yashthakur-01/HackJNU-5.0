import * as THREE from "three";

// The survey craft occupies the upper half of the atlas. The serpent's
// buried portion is clipped against a stationary dune as it breaks through.
const vertexShader = `
  varying vec2 point;
  void main() {
    point = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;

const fragmentShader = `
  uniform sampler2D atlas;
  uniform float time, alpha, thrust, dive, bank;
  uniform bool flight;
  varying vec2 point;

  float plume(vec2 p) {
    float trail = max(-p.x,0.);
    float lengthScale = .09+.25*thrust+.01*sin(26.*time);
    float falloff = exp(-trail/lengthScale) * (1.-smoothstep(.44,.53,trail));
    return falloff * exp(-abs(p.y)/(.012+.04*trail)) * (1.-smoothstep(.0,.03,p.x));
  }

  void main() {
    vec2 p = point;
    if (flight) {
      p = mat2(cos(bank),-sin(bank),sin(bank),cos(bank))*p;
      vec4 hull = texture2D(atlas, p+vec2(.5,.74));
      hull.a *= step(-.5,p.x)*step(p.x,.5)*step(abs(p.y),.24);
      float flame = plume(p-vec2(-.442,.019))+plume(p-vec2(-.438,-.031));
      vec3 color = mix(vec3(1.,.41,.06),hull.rgb*1.36,hull.a);
      color += flame*vec3(1.,.64,.28);
      gl_FragColor = vec4(color,alpha*max(hull.a,clamp(flame*1.9,0.,1.)));
    } else {
      float sand = .014*sin(9.*p.x) + .006*sin(34.*p.x) + .003*sin(100.*p.x);
      float above = p.y-sand;
      float crest = .015*sin(4.*time-9.*p.x);
      vec2 uv = p+vec2(.5,.057+dive-crest);
      vec4 scales = texture2D(atlas,uv);
      scales.a *= smoothstep(0.,.06,uv.x)*step(uv.y,.49)*step(0.,uv.y)*step(uv.x,1.);
      scales.a *= smoothstep(-.015,.035,above);
      float dust = exp(-abs(above)*36.)*(1.-smoothstep(.22,.62,abs(p.x)));
      float grain = fract(sin(dot(floor(p*350.),vec2(32.13,73.675)))*4358.7);
      vec3 color = mix(vec3(.92,.39,.08),scales.rgb,scales.a);
      color += vec3(.6,.21,.04)*dust*(.5+grain);
      gl_FragColor = vec4(color,alpha*max(scales.a,dust*.78));
    }
  }
`;

export function createDesertEncounters(loader: THREE.TextureLoader) {
  const atlas = loader.load("/textures/desert-encounters.webp");
  const uniforms = {
    atlas: { value: atlas }, flight: { value: false }, time: { value: 0 },
    alpha: { value: 0 }, thrust: { value: 0 }, dive: { value: 0 }, bank: { value: 0 },
  };
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, .84),
    new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false })
  );
  mesh.renderOrder = 1;

  // Grains follow short ballistic arcs from the shifting crest.
  const count = 110;
  const grains = new THREE.BufferAttribute(new Float32Array(count*3), 3);
  const spray = new THREE.Points(
    new THREE.BufferGeometry().setAttribute("position", grains),
    new THREE.PointsMaterial({ color: 0xffb250, sizeAttenuation: false, transparent: true, depthWrite: false })
  );
  spray.renderOrder = 2;
  const group = new THREE.Group();
  group.add(mesh, spray);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const trail = document.querySelector<SVGPathElement>("#timeline .route-progress");
  const pointer = new THREE.Vector2();
  const steer = new THREE.Vector2();
  let active = "";
  let triggered = -10;
  let previousTime = 0;
  let previousDistance = 0;

  function aim(event: MouseEvent) {
    if (active !== "about" && active !== "timeline") return;
    if (event.target instanceof Element && event.target.closest("button, a, nav")) return;
    pointer.set(event.clientX/innerWidth-.5, event.clientY/innerHeight-.5);
    if (event.type === "click" && previousTime-triggered > (active === "about" ? 2.2 : 1)) {
      triggered = previousTime;
    }
  }
  window.addEventListener("pointermove", aim);
  window.addEventListener("click", aim);

  return {
    group,
    update(scene: string, opacity: number, time: number) {
      if (active !== scene) {
        active = scene;
        triggered = -10;
        steer.set(0,0);
        pointer.set(0,0);
      }
      const flight = scene === "about";
      group.visible = (flight || scene === "timeline") && !!atlas.image && opacity > 0;
      if (!group.visible) return;

      const w = innerWidth, h = innerHeight;
      const compact = w <= 920 || w < h;
      const dt = Math.min(.08, time-previousTime);
      previousTime = time;
      steer.lerp(pointer,1-Math.exp(-dt*4));
      const t = reduced.matches ? 0 : time;
      const elapsed = reduced.matches ? 10 : t-triggered;
      const pulse = Math.sin(Math.PI*Math.min(elapsed,1)) ** 2;
      uniforms.flight.value = flight;
      uniforms.time.value = t;
      uniforms.alpha.value = opacity;
      spray.visible = !flight && !reduced.matches;
      if (flight) {
        // Accelerate offscreen, then return from the distance above the dunes.
        const launching = elapsed < .95;
        const boost = launching ? .78*elapsed**2 : 0;
        const approach = THREE.MathUtils.smoothstep(elapsed,.95,2.2);
        const far = launching ? 0 : 1-approach;
        const width = Math.min(w*.22,h*.228)*(1-.83*far);
        const turn = reduced.matches ? 0 : steer.x;
        const rise = reduced.matches ? 0 : steer.y;
        const x = (compact ? .72 : .604) + turn*.102 + .021*Math.sin(.72*t) + boost - .13*far;
        const y = (compact ? .139 : .37) + rise*(compact ? .035 : .08) + .009*Math.sin(1.65*t)
          - boost*(compact ? .035 : .32) + (compact ? 0 : .053*far);
        uniforms.alpha.value *= launching ? 1 : Math.min(1,approach*5);
        uniforms.bank.value = .08 - rise*.22 + pulse*.18 + .04*Math.sin(t);
        uniforms.thrust.value = pulse + Math.abs(turn)*.4;
        group.scale.set(2*width/w,2*width/h,1);
        group.position.set(2*x-1,1-2*y,-.5);
      } else {
        // CSS can serialize stroke-dashoffset with units. Use the unitless route progress.
        const progress = Number(trail?.dataset.progress);
        const distance = reduced.matches ? .5 : Number.isFinite(progress)
          ? THREE.MathUtils.clamp(progress, 0, 1)
          : previousDistance;
        const speed = Math.min(1, Math.abs(distance-previousDistance)/Math.max(dt,.001));
        previousDistance = distance;
        const width = Math.min(.32*h,.38*w);
        const x = .25 + .46*distance;
        const y = .964 - .021*Math.cos(distance*6.28);
        const plunge = .34*pulse + .025*Math.sin(t*1.92+distance*13.);
        uniforms.dive.value = plunge;
        group.scale.set(2*width/w,2*width/h,1);
        group.position.set(2*x-1,1-2*y,-.5);
        if (!spray.visible) return;
        spray.material.size = Math.min(devicePixelRatio,1.5)*Math.max(1,width/160);
        spray.material.opacity = opacity*(.42+.45*speed);
        for (let i=0; i<count; i++) {
          const age = (t*(1.4+.36*Math.sin(i))+i*.618)%1;
          const lift = (.07+.045*Math.sin(i*11.))*(1+speed+pulse);
          grains.setXYZ(i,.445*Math.sin(i*2.4)-age*.12,4*age*(1-age)*lift,.01);
        }
        grains.needsUpdate = true;
      }
    },
    dispose() {
      window.removeEventListener("pointermove", aim);
      window.removeEventListener("click", aim);
      atlas.dispose();
      mesh.geometry.dispose();
      mesh.material.dispose();
      spray.geometry.dispose();
      spray.material.dispose();
    },
  };
}
