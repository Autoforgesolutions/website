"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { INVENTORY } from "@/components/InventoryLotSection";

const ZONES = [
  { id: "A", name: "HARBOR CITY MOTORS", rooftop: 0, centerX: -58, columns: 14, color: 0x4fc3f7 },
  { id: "B", name: "PRE-OWNED SUPERSTORE", rooftop: 1, centerX: -15, columns: 14, color: 0xff6b1a },
  { id: "C", name: "VALUE AUTO", rooftop: 2, centerX: 28, columns: 14, color: 0xffb020 },
  { id: "R", name: "SERVICE AND RECON", rooftop: -1, centerX: 70, columns: 6, color: 0xa78bfa },
];

const SLOT_WIDTH = 2.5;
const ROW_DEPTH = 5.2;
const AISLE_DEPTH = 3.4;
const START_Z = 3;
const BODY_DIMENSIONS = {
  sedan: [1.85, 0.72, 4.5, 0.52],
  suv: [1.95, 0.92, 4.7, 0.55],
  truck: [2.05, 0.98, 5.4, 0.5],
};
const AGE_COLORS = [
  [30, 0x3ddc97],
  [45, 0x4fc3f7],
  [60, 0xffb020],
  [Infinity, 0xff5a5a],
];
export const LOT_MAP_LEGENDS = {
  age: [
    ["0–30 days", "#3ddc97"],
    ["31–45 days", "#4fc3f7"],
    ["46–60 days", "#ffb020"],
    ["> 60 days", "#ff5a5a"],
  ],
  status: [
    ["Front line", "#4fc3f7"],
    ["In recon", "#ffb020"],
    ["On hold", "#8b93a1"],
    ["Sold", "#3ddc97"],
  ],
  price: [
    ["Below market", "#3ddc97"],
    ["At market", "#4fc3f7"],
    ["3–6% over", "#ffb020"],
    ["> 6% over", "#ff5a5a"],
  ],
};

function rowCenter(row) {
  return START_Z + row * ROW_DEPTH + Math.floor(row / 2) * AISLE_DEPTH + ROW_DEPTH / 2;
}

function getAgeColor(age) {
  return AGE_COLORS.find(([maxAge]) => age <= maxAge)[1];
}

function getVehicleColor(vehicle, mode) {
  if (mode === "status") {
    return {
      front: 0x4fc3f7,
      recon: 0xffb020,
      hold: 0x8b93a1,
      sold: 0x3ddc97,
    }[vehicle.status];
  }
  if (mode === "price") {
    return vehicle.marketDifference < -3
      ? 0x3ddc97
      : vehicle.marketDifference <= 3
        ? 0x4fc3f7
        : vehicle.marketDifference <= 6
          ? 0xffb020
          : 0xff5a5a;
  }
  return getAgeColor(vehicle.age);
}

function createTextSprite(text, color) {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 96;
  const context = canvas.getContext("2d");
  if (!context) return null;

  context.font = '600 40px "JetBrains Mono", ui-monospace, monospace';
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = `#${color.toString(16).padStart(6, "0")}`;
  context.shadowColor = "#000";
  context.shadowBlur = 8;
  context.fillText(text, 320, 48);

  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(canvas),
      transparent: true,
      depthWrite: false,
      fog: false,
    }),
  );
  sprite.scale.set(32, 4.8, 1);
  return sprite;
}

function disposeScene(scene) {
  scene.traverse((object) => {
    object.geometry?.dispose();
    if (Array.isArray(object.material)) {
      object.material.forEach((material) => material.dispose());
    } else {
      object.material?.dispose();
    }
    if (object.material?.map) object.material.map.dispose();
  });
}

export default function LoginLotBackground({
  interactive = false,
  mode = "age",
  visibleVehicleIds,
  selectedVehicleId = null,
  onSelect,
}) {
  const hostRef = useRef(null);
  const mapApiRef = useRef(null);
  const optionsRef = useRef({ interactive, mode, visibleVehicleIds, selectedVehicleId, onSelect });
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (error) {
      console.error("Unable to initialize the login lot background.", error);
      host.dataset.webglUnavailable = "true";
      return undefined;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    Object.assign(renderer.domElement.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
    });
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x07080b, 140, 360);
    const camera = new THREE.PerspectiveCamera(40, 1, 1, 800);
    scene.add(new THREE.HemisphereLight(0xcfe3ff, 0x0b0d12, 0.95));
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.85);
    directionalLight.position.set(-50, 90, 40);
    scene.add(directionalLight);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(560, 380),
      new THREE.MeshLambertMaterial({ color: 0x090b0f }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.03, 20);
    scene.add(ground);

    const grid = new THREE.GridHelper(560, 112, 0x141922, 0x0e1218);
    grid.position.set(0, -0.01, 20);
    scene.add(grid);

    const lineMaterial = (color, opacity) =>
      new THREE.LineBasicMaterial({ color, transparent: true, opacity });
    const stallLines = [];
    const displayedZones = ZONES.map((zone) => {
      const vehicles = INVENTORY.filter((vehicle) =>
        zone.rooftop === -1
          ? vehicle.status === "recon"
          : vehicle.rooftop === zone.rooftop && vehicle.status !== "recon",
      );
      let row = 0;
      let column = 0;
      let seed = 777 + zone.rooftop + 1;
      const random = () => {
        seed |= 0;
        seed = (seed + 0x6d2b79f5) | 0;
        let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
        return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
      };
      const placedVehicles = vehicles.map((vehicle) => {
        while (random() < 0.06) {
          column += 1;
          if (column >= zone.columns) {
            column = 0;
            row += 1;
          }
        }
        const placed = {
          vehicle,
          x: zone.centerX + (column - (zone.columns - 1) / 2) * SLOT_WIDTH,
          z: rowCenter(row),
        };
        column += 1;
        if (column >= zone.columns) {
          column = 0;
          row += 1;
        }
        return placed;
      });
      const rows = Math.max(1, row + (column > 0 ? 1 : 0));
      const width = zone.columns * SLOT_WIDTH;
      const depth = rows * ROW_DEPTH + Math.floor(rows / 2) * AISLE_DEPTH;
      const x0 = zone.centerX - width / 2;
      const z0 = START_Z - 1.6;
      const z1 = START_Z + depth + 1.6;

      const pad = new THREE.Mesh(
        new THREE.PlaneGeometry(width + 3, depth + 4),
        new THREE.MeshLambertMaterial({ color: 0x0f1219 }),
      );
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(zone.centerX, 0, START_Z + depth / 2 - 0.3);
      scene.add(pad);

      const outline = [
        new THREE.Vector3(x0 - 1.5, 0.06, z0),
        new THREE.Vector3(x0 + width + 1.5, 0.06, z0),
        new THREE.Vector3(x0 + width + 1.5, 0.06, z1),
        new THREE.Vector3(x0 - 1.5, 0.06, z1),
      ];
      scene.add(
        new THREE.LineLoop(
          new THREE.BufferGeometry().setFromPoints(outline),
          lineMaterial(zone.color, 0.55),
        ),
      );

      for (let stallRow = 0; stallRow < rows; stallRow += 1) {
        const zStart = rowCenter(stallRow) - ROW_DEPTH / 2;
        const zEnd = rowCenter(stallRow) + ROW_DEPTH / 2;
        for (let stallColumn = 0; stallColumn <= zone.columns; stallColumn += 1) {
          const x = x0 + stallColumn * SLOT_WIDTH;
          stallLines.push(
            new THREE.Vector3(x, 0.05, zStart),
            new THREE.Vector3(x, 0.05, zEnd),
          );
        }
      }

      const label = createTextSprite(zone.name, zone.color);
      if (label) {
        label.position.set(zone.centerX, 7, START_Z - 14);
        scene.add(label);
      }

      const buildingWidth = zone.id === "R" ? 20 : Math.min(width, 30);
      const buildingHeight = zone.id === "A" ? 7 : 5.5;
      const building = new THREE.Group();
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(buildingWidth, buildingHeight, 10),
        new THREE.MeshLambertMaterial({ color: 0x141a24, transparent: true, opacity: 0.92 }),
      );
      box.position.y = buildingHeight / 2;
      building.add(box);

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(buildingWidth, buildingHeight, 10)),
        lineMaterial(zone.color, 0.9),
      );
      edges.position.y = buildingHeight / 2;
      building.add(edges);

      const glass = new THREE.Mesh(
        new THREE.BoxGeometry(buildingWidth * 0.92, buildingHeight * 0.45, 0.3),
        new THREE.MeshBasicMaterial({
          color: zone.color,
          transparent: true,
          opacity: 0.28,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      glass.position.set(0, buildingHeight * 0.42, 5.1);
      building.add(glass);
      building.position.set(zone.centerX, 0, START_Z - 9);
      scene.add(building);

      return { zone, vehicles: placedVehicles };
    });
    scene.add(
      new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(stallLines),
        lineMaterial(0x2b3342, 0.9),
      ),
    );

    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(400, 9),
      new THREE.MeshLambertMaterial({ color: 0x0c0e13 }),
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.01, -30);
    scene.add(road);
    const roadDashes = [];
    for (let x = -190; x < 190; x += 10) {
      roadDashes.push(new THREE.Vector3(x, 0.04, -30), new THREE.Vector3(x + 4, 0.04, -30));
    }
    scene.add(
      new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(roadDashes),
        lineMaterial(0x3a4254, 0.9),
      ),
    );

    const traffic = Array.from({ length: 7 }, (_, index) => {
      const direction = index % 2 ? 1 : -1;
      const color = [0x4fc3f7, 0xc4cad4, 0xff6b1a][index % 3];
      const vehicle = new THREE.Mesh(
        new THREE.BoxGeometry(4.2, 1.4, 1.9),
        new THREE.MeshBasicMaterial({ color }),
      );
      vehicle.userData.speed = (0.12 + ((index * 17) % 12) / 100) * direction;
      vehicle.position.set(-180 + index * 55, 0.8, -30 + (direction > 0 ? 2.2 : -2.2));
      scene.add(vehicle);
      return vehicle;
    });

    const vehicleCount = INVENTORY.length;
    const carGeometry = new THREE.BoxGeometry(1, 1, 1);
    carGeometry.translate(0, 0.5, 0);
    const bodies = new THREE.InstancedMesh(
      carGeometry,
      new THREE.MeshLambertMaterial({ color: 0xffffff }),
      vehicleCount,
    );
    const cabins = new THREE.InstancedMesh(
      carGeometry,
      new THREE.MeshLambertMaterial({ color: 0xffffff }),
      vehicleCount,
    );
    scene.add(bodies, cabins);

    const positioned = [];
    displayedZones.forEach(({ vehicles }) => positioned.push(...vehicles));
    const matrixObject = new THREE.Object3D();
    const color = new THREE.Color();

    const refreshVehicles = () => {
      const { mode: currentMode, visibleVehicleIds: currentVisibleIds, selectedVehicleId: currentSelectedId } = optionsRef.current;
      const visibleIds = currentVisibleIds ? new Set(currentVisibleIds) : null;
      positioned.forEach(({ vehicle, x, z }, index) => {
        const dimensions = BODY_DIMENSIONS[vehicle.body] ?? BODY_DIMENSIONS.sedan;
        const rotation = ((vehicle.index * 9301 + 49297) % 233280) / 233280 * 0.035 - 0.0175;
        const isVisible = !visibleIds || visibleIds.has(vehicle.index);
        matrixObject.position.set(x, 0, z);
        matrixObject.rotation.set(0, rotation, 0);
        matrixObject.scale.set(
          isVisible ? dimensions[0] : 0,
          isVisible ? dimensions[1] : 0,
          isVisible ? dimensions[2] : 0,
        );
        matrixObject.updateMatrix();
        bodies.setMatrixAt(index, matrixObject.matrix);
        color.setHex(
          vehicle.index === currentSelectedId
            ? 0xffffff
            : getVehicleColor(vehicle, currentMode),
        );
        bodies.setColorAt(index, color);

        matrixObject.position.set(
          x + Math.sin(rotation) * dimensions[2] * 0.08,
          dimensions[1] * 0.92,
          z + Math.cos(rotation) * dimensions[2] * 0.08,
        );
        matrixObject.scale.set(
          isVisible ? dimensions[0] * 0.86 : 0,
          isVisible ? dimensions[3] : 0,
          isVisible ? dimensions[2] * 0.5 : 0,
        );
        matrixObject.updateMatrix();
        cabins.setMatrixAt(index, matrixObject.matrix);
        color.setHex(
          vehicle.index === currentSelectedId
            ? 0xb9c9dd
            : getVehicleColor(vehicle, currentMode),
        ).multiplyScalar(0.55);
        cabins.setColorAt(index, color);
      });
      bodies.instanceMatrix.needsUpdate = true;
      cabins.instanceMatrix.needsUpdate = true;
      if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true;
      if (cabins.instanceColor) cabins.instanceColor.needsUpdate = true;
      renderer.render(scene, camera);
    };
    const alertCanvas = document.createElement("canvas");
    alertCanvas.width = alertCanvas.height = 64;
    const alertContext = alertCanvas.getContext("2d");
    let alertSprites = [];
    if (alertContext) {
      const gradient = alertContext.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(255,120,120,1)");
      gradient.addColorStop(0.35, "rgba(255,70,70,0.55)");
      gradient.addColorStop(1, "rgba(255,70,70,0)");
      alertContext.fillStyle = gradient;
      alertContext.fillRect(0, 0, 64, 64);
      const glowTexture = new THREE.CanvasTexture(alertCanvas);
      alertSprites = positioned
        .filter(({ vehicle }) => vehicle.age > 95 && vehicle.status === "front" && vehicle.price > 20000)
        .slice(0, 9)
        .map(({ x, z }) => {
          const sprite = new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: glowTexture,
              color: 0xff5a5a,
              transparent: true,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
              fog: false,
            }),
          );
          sprite.scale.set(7, 7, 1);
          sprite.position.set(x, 2.8, z);
          scene.add(sprite);
          return sprite;
        });
    }

    const cameraState = { azimuth: 0.38, polar: 0.95, distance: 110, targetX: 6, targetZ: 26 };
    const placeCamera = () => {
      const sinPolar = Math.sin(cameraState.polar);
      camera.position.set(
        cameraState.targetX + cameraState.distance * sinPolar * Math.sin(cameraState.azimuth),
        cameraState.distance * Math.cos(cameraState.polar),
        cameraState.targetZ + cameraState.distance * sinPolar * Math.cos(cameraState.azimuth),
      );
      camera.lookAt(cameraState.targetX, 0, cameraState.targetZ);
    };
    const initialCameraState = { ...cameraState };
    renderer.domElement.style.touchAction = optionsRef.current.interactive ? "none" : "pan-y";
    let pointerDown = null;
    let interacted = false;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onPointerDown = (event) => {
      if (!optionsRef.current.interactive) return;
      pointerDown = {
        x: event.clientX,
        y: event.clientY,
        azimuth: cameraState.azimuth,
        polar: cameraState.polar,
        moved: false,
      };
      interacted = true;
      renderer.domElement.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event) => {
      if (!pointerDown) return;
      const deltaX = event.clientX - pointerDown.x;
      const deltaY = event.clientY - pointerDown.y;
      if (Math.abs(deltaX) + Math.abs(deltaY) > 5) pointerDown.moved = true;
      cameraState.azimuth = pointerDown.azimuth - deltaX * 0.006;
      cameraState.polar = THREE.MathUtils.clamp(pointerDown.polar - deltaY * 0.004, 0.25, 1.35);
      placeCamera();
      renderer.render(scene, camera);
    };
    const onPointerEnd = (event) => {
      if (pointerDown && !pointerDown.moved && optionsRef.current.interactive) {
        const bounds = renderer.domElement.getBoundingClientRect();
        pointer.set(
          ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
          -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
        );
        raycaster.setFromCamera(pointer, camera);
        const [hit] = raycaster.intersectObject(bodies, false);
        if (hit?.instanceId != null) {
          const vehicle = positioned[hit.instanceId]?.vehicle;
          const currentOptions = optionsRef.current;
          if (
            vehicle &&
            (!currentOptions.visibleVehicleIds ||
              currentOptions.visibleVehicleIds.includes(vehicle.index))
          ) {
            currentOptions.onSelect?.(vehicle);
          }
        }
      }
      pointerDown = null;
    };
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerEnd);
    renderer.domElement.addEventListener("pointercancel", onPointerEnd);
    mapApiRef.current = {
      refresh: refreshVehicles,
      setZoom: (value) => {
        cameraState.distance = initialCameraState.distance / value;
        placeCamera();
        renderer.render(scene, camera);
      },
      reset: () => {
        Object.assign(cameraState, initialCameraState);
        interacted = false;
        placeCamera();
        renderer.render(scene, camera);
      },
    };
    refreshVehicles();

    const sizeRenderer = () => {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      placeCamera();
      renderer.render(scene, camera);
    };

    let visible = true;
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    visibilityObserver.observe(host);
    const resizeObserver = new ResizeObserver(sizeRenderer);
    resizeObserver.observe(host);
    sizeRenderer();

    let animationFrame = 0;
    const clock = new THREE.Clock();
    if (!reducedMotion) {
      const animate = () => {
        animationFrame = window.requestAnimationFrame(animate);
        if (!visible || document.hidden) return;
        const elapsed = clock.getElapsedTime();
        if (!interacted) cameraState.azimuth += 0.0016;
        placeCamera();
        traffic.forEach((vehicle) => {
          vehicle.position.x += vehicle.userData.speed;
          if (vehicle.position.x > 200) vehicle.position.x = -200;
          if (vehicle.position.x < -200) vehicle.position.x = 200;
        });
        alertSprites.forEach((sprite, index) => {
          sprite.material.opacity = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(elapsed * 3 + index));
        });
        renderer.render(scene, camera);
      };
      animationFrame = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(animationFrame);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerEnd);
      renderer.domElement.removeEventListener("pointercancel", onPointerEnd);
      mapApiRef.current = null;
      disposeScene(scene);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    optionsRef.current = { interactive, mode, visibleVehicleIds, selectedVehicleId, onSelect };
    mapApiRef.current?.refresh();
  }, [interactive, mode, visibleVehicleIds, selectedVehicleId, onSelect]);

  useEffect(() => {
    mapApiRef.current?.setZoom(zoom);
  }, [zoom]);

  return (
    <div className={interactive ? "relative h-full w-full overflow-hidden bg-[#080a0d]" : "pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[radial-gradient(ellipse_at_72%_45%,rgba(180,16,29,0.12),transparent_58%),#07080b]"}>
      <div ref={hostRef} aria-hidden="true" className="absolute inset-0" />
      {interactive && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,13,0.06),transparent_55%,rgba(8,10,13,0.32))]" />
          <div className="absolute right-3 top-3 z-10 flex overflow-hidden rounded border border-white/15 bg-[#080a0d]/90 font-grotesk text-[10px] text-white/75 shadow-lg">
            <button type="button" aria-label="Zoom in on lot map" onClick={() => setZoom((value) => Math.min(1.6, Math.round((value + 0.15) * 100) / 100))} className="h-8 w-8 border-r border-white/10 hover:bg-white/10">+</button>
            <button type="button" aria-label="Zoom out on lot map" onClick={() => setZoom((value) => Math.max(0.65, Math.round((value - 0.15) * 100) / 100))} className="h-8 w-8 border-r border-white/10 hover:bg-white/10">−</button>
            <button type="button" onClick={() => { setZoom(1); mapApiRef.current?.reset(); }} className="h-8 px-3 hover:bg-white/10">Reset</button>
          </div>
          <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded bg-black/55 px-2 py-1 font-grotesk text-[8px] uppercase tracking-wider text-white/60">Drag to orbit · Select a vehicle</span>
        </>
      )}
    </div>
  );
}
