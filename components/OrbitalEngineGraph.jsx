"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const ENGINE_COLORS = {
  ForgeIQ: "#B4101D",
  ForgeLead: "#4fc3f7",
  ForgeVoice: "#8fa8ff",
  ForgeChat: "#5ee0d1",
  ForgeStock: "#ffb020",
  ForgeDesk: "#c4cad4",
  ForgeFinance: "#3ddc97",
  ForgeService: "#ff8a5c",
  ForgeReach: "#e879f9",
  ForgeBooks: "#a3e635",
  ForgeGuard: "#ff5a5a",
};

const CORE_COLOR = 0xb4101d;
const ORBIT_RADIUS = 4.6;

function createGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(255,235,235,1)");
  gradient.addColorStop(0.35, "rgba(180,16,29,0.65)");
  gradient.addColorStop(1, "rgba(180,16,29,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

function createLineMaterial(color, opacity) {
  return new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
}

export default function OrbitalEngineGraph({
  engines,
  activeIndex,
  onSelect,
}) {
  const hostRef = useRef(null);
  const labelRefs = useRef([]);
  const coreLabelRef = useRef(null);
  const apiRef = useRef(null);
  const autoRef = useRef(true);
  const activeIndexRef = useRef(activeIndex);
  const onSelectRef = useRef(onSelect);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    onSelectRef.current = onSelect;
    apiRef.current?.select(activeIndex, true);
  }, [activeIndex, onSelect]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (error) {
      console.error("Unable to initialize the engine graph WebGL renderer.", error);
      host.dataset.webglUnavailable = "true";
      return undefined;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    host.insertBefore(renderer.domElement, host.firstChild);
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "pan-y";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
    const root = new THREE.Group();
    scene.add(root);

    const glowTexture = createGlowTexture();
    const core = new THREE.Group();
    root.add(core);

    const outerCore = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.25, 1)),
      createLineMaterial(CORE_COLOR, 0.98),
    );
    const innerCore = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.66, 0)),
      createLineMaterial(0xffb8bd, 0.95),
    );
    core.add(outerCore, innerCore);

    const coreHalo = glowTexture
      ? new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTexture,
            color: CORE_COLOR,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            opacity: 0.9,
          }),
        )
      : null;
    if (coreHalo) {
      coreHalo.scale.set(6.4, 6.4, 1);
      core.add(coreHalo);
    }

    const ring = new THREE.Group();
    ring.rotation.x = 0.3;
    root.add(ring);

    const orbitPoints = Array.from({ length: 120 }, (_, index) => {
      const angle = (index / 120) * Math.PI * 2;
      return new THREE.Vector3(
        Math.sin(angle) * ORBIT_RADIUS,
        0,
        Math.cos(angle) * ORBIT_RADIUS,
      );
    });
    ring.add(
      new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(orbitPoints),
        createLineMaterial(CORE_COLOR, 0.36),
      ),
    );

    const nodes = engines.slice(1).map((engine, index) => {
      const angle = (index / (engines.length - 1)) * Math.PI * 2;
      const group = new THREE.Group();
      group.position.set(
        Math.sin(angle) * ORBIT_RADIUS,
        0,
        Math.cos(angle) * ORBIT_RADIUS,
      );

      const color = new THREE.Color(ENGINE_COLORS[engine.name]);
      const octahedron = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.46)),
        new THREE.LineBasicMaterial({
          color,
          transparent: true,
          opacity: 0.98,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      group.add(octahedron);

      const halo = glowTexture
        ? new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: glowTexture,
              color,
              transparent: true,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
              opacity: 0.55,
            }),
          )
        : null;
      if (halo) {
        halo.scale.set(2.2, 2.2, 1);
        group.add(halo);
      }

      ring.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(0, 0, 0),
            group.position.clone(),
          ]),
          createLineMaterial(0xffffff, 0.12),
        ),
      );

      const pulse = glowTexture
        ? new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: glowTexture,
              color: 0xffb8bd,
              transparent: true,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
              opacity: 0.9,
            }),
          )
        : null;
      if (pulse) {
        pulse.scale.set(0.55, 0.55, 1);
        ring.add(pulse);
      }

      ring.add(group);
      return {
        group,
        octahedron,
        halo,
        pulse,
        angle,
        phase: index * 0.7,
        engineIndex: index + 1,
      };
    });

    const vector = new THREE.Vector3();
    let width = 1;
    let height = 1;
    let visible = true;
    let animationFrame = 0;
    let targetYaw = 0;
    let selectedIndex = activeIndexRef.current;
    let pointerX = 0;
    let pointerY = 0;

    const draw = (time) => {
      outerCore.rotation.y = time * 0.35;
      outerCore.rotation.x = time * 0.2;
      innerCore.rotation.y = -time * 0.6;
      innerCore.rotation.z = time * 0.3;
      if (coreHalo) {
        coreHalo.material.opacity = 0.76 + 0.14 * Math.sin(time * 2);
      }

      let difference = targetYaw - ring.rotation.y;
      difference = Math.atan2(Math.sin(difference), Math.cos(difference));
      ring.rotation.y += difference * (reducedMotion ? 1 : 0.06);
      camera.position.x = pointerX * 1.2;
      camera.position.y = 1.8 - pointerY * 0.8;
      camera.lookAt(0, 0, 0);

      nodes.forEach((node) => {
        const isActive = node.engineIndex === selectedIndex;
        node.group.position.y = reducedMotion
          ? 0
          : Math.sin(time * 1.2 + node.phase) * 0.18;
        node.octahedron.rotation.y = time * 0.8;
        node.octahedron.rotation.x = time * 0.4;
        node.octahedron.scale.setScalar(isActive ? 1.55 : 1);
        if (node.halo) node.halo.material.opacity = isActive ? 0.95 : 0.45;

        if (node.pulse) {
          const progress = (time * 0.35 + node.phase / (Math.PI * 2)) % 1;
          node.pulse.position.set(
            node.group.position.x * progress,
            node.group.position.y * progress,
            node.group.position.z * progress,
          );
        }
      });

      renderer.render(scene, camera);

      nodes.forEach((node) => {
        node.group.getWorldPosition(vector);
        const depth = vector.z;
        vector.project(camera);
        const depthAmount = THREE.MathUtils.clamp(
          (depth + ORBIT_RADIUS) / (2 * ORBIT_RADIUS),
          0,
          1,
        );
        const label = labelRefs.current[node.engineIndex - 1];
        if (!label) return;
        label.style.transform = `translate3d(${((vector.x * 0.5 + 0.5) * width).toFixed(1)}px, ${((-vector.y * 0.5 + 0.5) * height).toFixed(1)}px, 0) translate(-50%, -50%) scale(${(0.78 + 0.28 * depthAmount).toFixed(2)})`;
        label.style.opacity = String(0.4 + 0.6 * depthAmount);
        label.style.zIndex = String(Math.round(depthAmount * 10));
        label.dataset.active = String(node.engineIndex === selectedIndex);
      });

      vector.set(0, -2.1, 0);
      vector.project(camera);
      if (coreLabelRef.current) {
        coreLabelRef.current.style.transform = `translate3d(${((vector.x * 0.5 + 0.5) * width).toFixed(1)}px, ${((-vector.y * 0.5 + 0.5) * height).toFixed(1)}px, 0) translate(-50%, -50%)`;
        coreLabelRef.current.dataset.active = String(selectedIndex === 0);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      width = host.clientWidth || 1;
      height = host.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = Math.max(13.5, 5.4 / (camera.aspect * 0.325));
      camera.updateProjectionMatrix();
      if (reducedMotion) draw(0);
    });
    resizeObserver.observe(host);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reducedMotion && !animationFrame) {
        animationFrame = window.requestAnimationFrame(tick);
      } else if (!visible && animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    });
    visibilityObserver.observe(host);

    const handlePointerMove = (event) => {
      const bounds = host.getBoundingClientRect();
      if (bounds.width && bounds.height) {
        pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
        pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      }
    };
    const handlePointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };
    const handleVisibilityChange = () => {
      if (!document.hidden && visible && !reducedMotion && !animationFrame) {
        animationFrame = window.requestAnimationFrame(tick);
      }
    };
    host.addEventListener("pointermove", handlePointerMove);
    host.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    function tick(timestamp) {
      animationFrame = 0;
      if (!visible || document.hidden) return;
      draw(timestamp / 1000);
      if (!reducedMotion) animationFrame = window.requestAnimationFrame(tick);
    }

    const api = {
      select(index) {
        selectedIndex = index;
        if (index > 0) {
          const node = nodes[index - 1];
          if (node) targetYaw = -node.angle;
        }
        if (reducedMotion) draw(0);
      },
    };
    apiRef.current = api;
    api.select(activeIndexRef.current);
    if (reducedMotion) draw(0);
    else animationFrame = window.requestAnimationFrame(tick);
    const autoAdvance = reducedMotion ? 0 : window.setInterval(() => {
      const bounds = host.getBoundingClientRect();
      if (
        !autoRef.current ||
        document.hidden ||
        !visible ||
        bounds.top >= window.innerHeight ||
        bounds.bottom <= 0
      ) {
        return;
      }
      const nextIndex = (selectedIndex + 1) % engines.length;
      onSelectRef.current(nextIndex);
      api.select(nextIndex);
    }, 6000);

    return () => {
      window.clearInterval(autoAdvance);
      window.cancelAnimationFrame(animationFrame);
      apiRef.current = null;
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      nodes.forEach(({ group, octahedron, halo, pulse }) => {
        group.traverse((object) => {
          object.geometry?.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose());
          } else {
            object.material?.dispose();
          }
        });
        octahedron.geometry.dispose();
        octahedron.material.dispose();
        halo?.material.dispose();
        pulse?.material.dispose();
      });
      root.traverse((object) => {
        object.geometry?.dispose();
        if (Array.isArray(object.material)) {
          object.material.forEach((material) => material.dispose());
        } else {
          object.material?.dispose();
        }
      });
      glowTexture?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [engines]);

  const selectEngine = (index) => {
    autoRef.current = false;
    onSelectRef.current(index);
    apiRef.current?.select(index);
  };

  const stepEngine = (offset) => {
    const nextIndex =
      (activeIndex + offset + engines.length) % engines.length;
    selectEngine(nextIndex);
  };

  return (
    <div className="grid gap-3">
      <div
        ref={hostRef}
        className="relative h-[clamp(380px,46vw,540px)] overflow-hidden border border-white/10 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(180,16,29,0.10),transparent_70%),rgba(0,0,0,0.25)]"
        role="group"
        aria-label="Interactive 3D ForgeIQ model with ten orbiting engines"
      >
        <div className="pointer-events-none absolute inset-0 z-10">
          {engines.slice(1).map((engine, index) => (
            <button
              key={engine.name}
              ref={(element) => {
                labelRefs.current[index] = element;
              }}
              type="button"
              onClick={() => selectEngine(index + 1)}
              aria-label={`Select ${engine.name}`}
              aria-pressed={activeIndex === index + 1}
              className="pointer-events-auto absolute left-0 top-0 inline-flex min-h-[30px] -translate-x-1/2 -translate-y-1/2 items-center gap-[7px] whitespace-nowrap rounded-sm border border-white/20 bg-[#050507]/85 px-[9px] py-[6px] font-grotesk text-[10px] tracking-wide text-white/75 shadow-[0_0_16px_rgba(0,0,0,0.4)] transition-colors data-[active=true]:border-[#B4101D] data-[active=true]:bg-[#15080a]/95 data-[active=true]:text-white"
            >
              <i
                aria-hidden="true"
                className="h-[7px] w-[7px] rounded-full"
                style={{ backgroundColor: ENGINE_COLORS[engine.name] }}
              />
              {engine.name}
            </button>
          ))}
          <button
            ref={coreLabelRef}
            type="button"
            onClick={() => selectEngine(0)}
            aria-label="Select ForgeIQ, the brain at the center"
            aria-pressed={activeIndex === 0}
            className="pointer-events-auto absolute left-0 top-0 inline-flex min-h-[30px] -translate-x-1/2 -translate-y-1/2 items-center gap-[7px] whitespace-nowrap rounded-sm border border-[#B4101D]/50 bg-[#10090b]/95 px-[9px] py-[6px] font-grotesk text-[10px] font-semibold tracking-wide text-white shadow-[0_0_18px_rgba(180,16,29,0.2)] transition-colors data-[active=true]:border-[#B4101D] data-[active=true]:text-[#e35d66]"
          >
            <i
              aria-hidden="true"
              className="h-[7px] w-[7px] rounded-full bg-[#B4101D]"
            />
            ForgeIQ
          </button>
        </div>
      </div>
      <div className="flex justify-between gap-2">
        <button
          type="button"
          onClick={() => stepEngine(-1)}
          aria-label="Previous engine"
          className="rounded-sm border border-white/20 bg-transparent px-3 py-2 font-grotesk text-[11px] text-white/75 transition-colors hover:border-[#B4101D]/70 hover:text-white"
        >
          ← Previous
        </button>
        <button
          type="button"
          onClick={() => stepEngine(1)}
          aria-label="Next engine"
          className="rounded-sm border border-white/20 bg-transparent px-3 py-2 font-grotesk text-[11px] text-white/75 transition-colors hover:border-[#B4101D]/70 hover:text-white"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
