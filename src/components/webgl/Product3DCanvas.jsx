import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js 3D Engineering CAD & Digital Twin Canvas.
 * Supports engineering assemblies:
 * - 'turbine': Multi-stage 5-axis machined steam/gas turbine rotor with sculpted blades
 * - 'robot': 6-Axis articulated industrial welding & assembly robot arm
 * - 'truss': Heavy structural steel box-girder bridge truss span
 * - 'vessel': ASME high-pressure horizontal vessel with forged nozzles & saddles
 * - 'mesh': ForgeOS global plant telemetry & laser-scanned digital twin globe
 */
export function Product3DCanvas({
  modelType = 'turbine',
  viewMode = 'solid',
  activeHotspotIndex = 0,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    camera.position.set(0, 1.9, modelType === 'mesh' ? 8.6 : 8.2);
    camera.lookAt(0, 0, 0);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Industrial studio CAD lighting
    scene.add(new THREE.AmbientLight(0xa3b3bf, 0.6));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.35);
    keyLight.position.set(9, 12, 10);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x708a99, 1.05);
    fillLight.position.set(-10, -4, 6);
    scene.add(fillLight);

    const limeRim = new THREE.PointLight(0xdff140, 2.1, 24);
    limeRim.position.set(-5, 4, -5);
    scene.add(limeRim);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Metrology datum floor grid
    const gridHelper = new THREE.PolarGridHelper(5.0, 12, 5, 64, 0x3b444a, 0x1b2024);
    gridHelper.position.y = -2.25;
    scene.add(gridHelper);

    const isWire = viewMode === 'wireframe';
    const isLidar = viewMode === 'lidar';

    const steelMat = isLidar
      ? new THREE.MeshBasicMaterial({ color: 0xdff140, wireframe: true, transparent: true, opacity: 0.35 })
      : new THREE.MeshStandardMaterial({
          color: isWire ? 0xffffff : 0x31383d,
          roughness: 0.28,
          metalness: 0.88,
          wireframe: isWire,
          flatShading: true,
        });

    const accentMat = new THREE.MeshStandardMaterial({
      color: isWire || isLidar ? 0xdff140 : 0x5c666d,
      roughness: 0.32,
      metalness: 0.8,
      wireframe: isWire || isLidar,
    });

    const safetyMat = new THREE.MeshStandardMaterial({
      color: 0xdff140,
      roughness: 0.35,
      metalness: 0.4,
      wireframe: isWire || isLidar,
    });

    const edgeMat = new THREE.LineBasicMaterial({
      color: isLidar ? 0xdff140 : 0xd0dce4,
      transparent: true,
      opacity: isLidar ? 0.72 : 0.26,
    });

    const addPart = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], parent = rootGroup) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...pos);
      mesh.rotation.set(...rot);
      mesh.scale.set(...scale);
      parent.add(mesh);
      if (!isWire) {
        const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
        edges.position.copy(mesh.position);
        edges.rotation.copy(mesh.rotation);
        edges.scale.copy(mesh.scale);
        parent.add(edges);
      }
      if (isLidar) {
        const pts = new THREE.Points(
          geo,
          new THREE.PointsMaterial({ color: 0xdff140, size: 0.052, transparent: true, opacity: 0.9 })
        );
        pts.position.copy(mesh.position);
        pts.rotation.copy(mesh.rotation);
        pts.scale.copy(mesh.scale);
        parent.add(pts);
      }
      return mesh;
    };

    const hotspotCoords = [];
    let spinGroup = null;
    let orbitalNodes = [];

    if (modelType === 'turbine') {
      // Multi-Stage Machined Turbine Rotor & Impeller
      spinGroup = new THREE.Group();
      rootGroup.add(spinGroup);

      // Forged Central Drive Shaft
      addPart(new THREE.CylinderGeometry(0.36, 0.36, 5.4, 20), accentMat, [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], spinGroup);

      // Three Progressive Rotor Disks + Sculpted Airfoil Blades
      const stages = [
        { x: -1.35, r: 0.95, blades: 16, len: 0.75 },
        { x: 0.0, r: 1.15, blades: 20, len: 0.92 },
        { x: 1.35, r: 1.32, blades: 24, len: 1.05 },
      ];
      stages.forEach((st) => {
        addPart(new THREE.CylinderGeometry(st.r, st.r, 0.28, 24), steelMat, [st.x, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], spinGroup);
        for (let b = 0; b < st.blades; b++) {
          const ang = (b / st.blades) * Math.PI * 2;
          const dist = st.r + st.len * 0.45;
          addPart(
            new THREE.BoxGeometry(0.18, st.len, 0.05),
            b % 4 === 0 ? accentMat : steelMat,
            [st.x, Math.cos(ang) * dist, Math.sin(ang) * dist],
            [ang, 0.32, 0],
            [1, 1, 1],
            spinGroup
          );
        }
      });

      // Bearing Journals & Coupling Flange
      addPart(new THREE.CylinderGeometry(0.72, 0.72, 0.22, 16), safetyMat, [-2.55, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], spinGroup);
      addPart(new THREE.CylinderGeometry(0.65, 0.65, 0.28, 16), accentMat, [2.45, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], spinGroup);

      hotspotCoords.push(
        new THREE.Vector3(1.35, 1.9, 0.35),
        new THREE.Vector3(-2.5, 0.45, 0.35),
        new THREE.Vector3(-0.2, 0.5, 0.8)
      );
    } else if (modelType === 'robot') {
      // 6-Axis Articulated Industrial Robot Arm on 7th-Axis Track
      addPart(new THREE.BoxGeometry(4.4, 0.22, 1.2), steelMat, [0, -2.0, 0]);
      addPart(new THREE.CylinderGeometry(0.78, 0.92, 0.65, 16), steelMat, [-0.6, -1.55, 0]);
      // Shoulder Turret
      addPart(new THREE.BoxGeometry(0.95, 0.85, 0.95), accentMat, [-0.6, -0.85, 0]);
      // Lower Arm
      addPart(new THREE.BoxGeometry(0.46, 2.15, 0.46), safetyMat, [-0.15, 0.25, 0], [0, 0, -0.42]);
      // Elbow Joint
      addPart(new THREE.CylinderGeometry(0.36, 0.36, 0.72, 16), steelMat, [0.32, 1.15, 0], [Math.PI / 2, 0, 0]);
      // Forearm
      addPart(new THREE.BoxGeometry(2.1, 0.34, 0.34), accentMat, [1.35, 1.05, 0], [0, 0, -0.15]);
      // 6-Axis Wrist + Welding Torch End Effector
      addPart(new THREE.CylinderGeometry(0.18, 0.24, 0.55, 12), steelMat, [2.45, 0.82, 0], [0, 0, 0.65]);
      addPart(new THREE.ConeGeometry(0.12, 0.65, 10), safetyMat, [2.75, 0.45, 0], [0, 0, -2.55]);

      hotspotCoords.push(
        new THREE.Vector3(2.6, 0.75, 0.25),
        new THREE.Vector3(0.32, 1.35, 0.4),
        new THREE.Vector3(0.9, -1.85, 0.55)
      );
    } else if (modelType === 'truss') {
      // Heavy Structural Steel Bridge Truss & Box-Girder Span
      const length = 6.2;
      const w = 1.65;
      const h = 1.55;
      // Top & Bottom Longitudinal Box Chords
      [-w / 2, w / 2].forEach((z) => {
        addPart(new THREE.BoxGeometry(length, 0.22, 0.22), steelMat, [0, h / 2, z]);
        addPart(new THREE.BoxGeometry(length, 0.26, 0.26), steelMat, [0, -h / 2, z]);
        // Vertical & Warren Diagonal Bracing
        for (let i = -2; i <= 2; i++) {
          const x = i * 1.24;
          addPart(new THREE.BoxGeometry(0.16, h, 0.16), accentMat, [x, 0, z]);
          if (i < 2) {
            const diagLen = Math.hypot(1.24, h);
            const ang = Math.atan2(h, 1.24) * (i % 2 === 0 ? 1 : -1);
            addPart(new THREE.BoxGeometry(diagLen, 0.14, 0.14), accentMat, [x + 0.62, 0, z], [0, 0, ang]);
          }
        }
      });
      // Deck Orthotropic Plate & Cross-Frames
      addPart(new THREE.BoxGeometry(length, 0.12, w + 0.35), steelMat, [0, -h / 2 + 0.08, 0]);
      for (let i = -2; i <= 2; i++) {
        addPart(new THREE.BoxGeometry(0.14, 0.16, w), safetyMat, [i * 1.24, h / 2, 0]);
      }

      hotspotCoords.push(
        new THREE.Vector3(0, h / 2 + 0.2, w / 2),
        new THREE.Vector3(1.24, 0, w / 2 + 0.15),
        new THREE.Vector3(-2.45, -h / 2, w / 2)
      );
    } else if (modelType === 'vessel') {
      // ASME High-Pressure Horizontal Vessel & Forged Nozzles
      const shell = new THREE.CapsuleGeometry(1.05, 3.6, 10, 24);
      shell.rotateZ(Math.PI / 2);
      addPart(shell, steelMat);
      // Support Saddles
      addPart(new THREE.BoxGeometry(0.45, 1.15, 2.1), accentMat, [-1.35, -1.18, 0]);
      addPart(new THREE.BoxGeometry(0.45, 1.15, 2.1), accentMat, [1.35, -1.18, 0]);
      // Forged Top Nozzles & Bolted Blind Flanges
      [-1.1, 0.0, 1.15].forEach((x, idx) => {
        const nr = idx === 1 ? 0.36 : 0.22;
        addPart(new THREE.CylinderGeometry(nr, nr, 0.72, 16), accentMat, [x, 1.25, 0]);
        addPart(new THREE.CylinderGeometry(nr * 1.55, nr * 1.55, 0.12, 16), safetyMat, [x, 1.62, 0]);
      });
      // Circumferential Weld Seam Rings
      [-1.6, 0, 1.6].forEach((x) => {
        addPart(new THREE.TorusGeometry(1.07, 0.03, 8, 36), safetyMat, [x, 0, 0], [0, Math.PI / 2, 0]);
      });

      hotspotCoords.push(
        new THREE.Vector3(0, 1.72, 0.2),
        new THREE.Vector3(1.6, 0.9, 0.65),
        new THREE.Vector3(-1.35, -1.25, 1.05)
      );
    } else {
      // ForgeOS Global Plant Telemetry Digital Twin Point-Cloud Globe
      const pointCount = 3200;
      const radius = 2.6;
      const positions = new Float32Array(pointCount * 3);
      const goldenRatio = (1 + Math.sqrt(5)) / 2;

      for (let i = 0; i < pointCount; i++) {
        const theta = (2 * Math.PI * i) / goldenRatio;
        const phi = Math.acos(1 - (2 * (i + 0.5)) / pointCount);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.cos(phi);
        positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      }

      const globeGeo = new THREE.BufferGeometry();
      globeGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      rootGroup.add(
        new THREE.Points(
          globeGeo,
          new THREE.PointsMaterial({
            color: isLidar ? 0xdff140 : 0xd4dde4,
            size: isLidar ? 0.048 : 0.036,
            transparent: true,
            opacity: 0.82,
          })
        )
      );

      rootGroup.add(
        new THREE.Mesh(
          new THREE.SphereGeometry(radius * 0.96, 32, 32),
          new THREE.MeshBasicMaterial({ color: 0x050708, wireframe: isWire, transparent: isWire, opacity: isWire ? 0.2 : 1 })
        )
      );

      [
        [3.3, 0.55, 0.35],
        [3.7, -0.7, 0.25],
      ].forEach(([r, rx, rz]) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(r, 0.01, 8, 96),
          new THREE.MeshBasicMaterial({ color: 0xdff140, transparent: true, opacity: 0.35 })
        );
        ring.rotation.set(rx, 0, rz);
        rootGroup.add(ring);

        const sat = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.09, 0),
          new THREE.MeshBasicMaterial({ color: 0xdff140 })
        );
        rootGroup.add(sat);
        orbitalNodes.push({ mesh: sat, radius: r, rx, rz, speed: r === 3.3 ? 0.6 : -0.45 });
      });

      const siteVecs = [
        new THREE.Vector3(1.8, 1.5, 1.25).normalize().multiplyScalar(radius),
        new THREE.Vector3(-1.7, 1.2, 1.65).normalize().multiplyScalar(radius),
        new THREE.Vector3(0.4, -1.35, 2.2).normalize().multiplyScalar(radius),
      ];
      for (let i = 0; i < siteVecs.length; i++) {
        const a = siteVecs[i];
        const b = siteVecs[(i + 1) % siteVecs.length];
        const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(radius * 1.42);
        const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
        rootGroup.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)),
            new THREE.LineBasicMaterial({ color: 0xdff140, transparent: true, opacity: 0.78 })
          )
        );
        hotspotCoords.push(a);
      }
    }

    // 3D Callout Beacons
    const beaconMeshes = hotspotCoords.slice(0, 3).map((vec, idx) => {
      const g = new THREE.Group();
      g.position.copy(vec);
      const isSelected = idx === activeHotspotIndex;
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(isSelected ? 0.12 : 0.08, 12, 12),
        new THREE.MeshBasicMaterial({ color: isSelected ? 0xdff140 : 0xffffff })
      );
      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.16, 0.22, 24),
        new THREE.MeshBasicMaterial({
          color: 0xdff140,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: isSelected ? 0.95 : 0.35,
        })
      );
      g.add(core, halo);
      rootGroup.add(g);
      return { halo, isSelected };
    });

    // Pointer orbit interaction
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.5;
    let targetRotX = 0.18;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      targetRotY += (e.clientX - prevX) * 0.0085;
      targetRotX = Math.max(-0.85, Math.min(0.85, targetRotX + (e.clientY - prevY) * 0.0065));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) targetRotY += 0.003;
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.08;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.08;

      if (spinGroup) {
        spinGroup.rotation.x = t * 0.65;
      }

      orbitalNodes.forEach((node) => {
        const angle = t * node.speed;
        const v = new THREE.Vector3(Math.cos(angle) * node.radius, 0, Math.sin(angle) * node.radius);
        v.applyEuler(new THREE.Euler(node.rx, 0, node.rz));
        node.mesh.position.copy(v);
      });

      beaconMeshes.forEach(({ halo, isSelected }) => {
        halo.lookAt(camera.position);
        if (isSelected) {
          const s = 1 + Math.sin(t * 4) * 0.2;
          halo.scale.set(s, s, 1);
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [modelType, viewMode, activeHotspotIndex]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Engineering CAD Viewport"
    />
  );
}
