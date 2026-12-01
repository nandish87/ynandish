import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SCENE_THEMES = {
  day: {
    particleColors: ['#ffffff', '#fef08a', '#38bdf8', '#7dd3fc'],
    particleOpacity: 0.75,
    particleSize: 2.2,
    useAdditive: false,
    celestialColor: 0xfff7cc,
    celestialHaloInner: 'rgba(255, 248, 200, 0.95)',
    celestialHaloMid: 'rgba(253, 224, 71, 0.38)',
    celestialPos: [36, 24, -48],
    celestialSize: 5.8,
    haloScale: 34,
    cloudColor: 0xffffff,
    cloudEmissive: 0xe0f2fe,
    cloudOpacity: 0.72,
    showClouds: true,
    showStars: false,
    geoColors: [0x0284c7, 0x4f46e5, 0x0ea5e9, 0xf59e0b],
    geoOpacity: 0.24,
    ambientColor: 0xffffff,
    ambientIntensity: 1.15,
    light1Color: 0xfef08a,
    light2Color: 0x38bdf8,
  },
  evening: {
    particleColors: ['#fde68a', '#fda4af', '#f9a8d4', '#ffffff'],
    particleOpacity: 0.85,
    particleSize: 2.1,
    useAdditive: true,
    celestialColor: 0xffedd5,
    celestialHaloInner: 'rgba(255, 228, 181, 0.95)',
    celestialHaloMid: 'rgba(251, 113, 133, 0.42)',
    celestialPos: [30, 5, -50],
    celestialSize: 7.2,
    haloScale: 42,
    cloudColor: 0xfecdd3,
    cloudEmissive: 0xfb923c,
    cloudOpacity: 0.58,
    showClouds: true,
    showStars: true,
    geoColors: [0xe11d48, 0x9333ea, 0xf59e0b, 0xec4899],
    geoOpacity: 0.24,
    ambientColor: 0xffedd5,
    ambientIntensity: 0.95,
    light1Color: 0xfb923c,
    light2Color: 0xc084fc,
  },
  night: {
    particleColors: ['#38bdf8', '#818cf8', '#c084fc', '#f8fafc'],
    particleOpacity: 0.9,
    particleSize: 1.9,
    useAdditive: true,
    celestialColor: 0xe2e8f0,
    celestialHaloInner: 'rgba(226, 232, 240, 0.92)',
    celestialHaloMid: 'rgba(56, 189, 248, 0.28)',
    celestialPos: [34, 24, -46],
    celestialSize: 5.2,
    haloScale: 30,
    cloudColor: 0x1e293b,
    cloudEmissive: 0x0f172a,
    cloudOpacity: 0,
    showClouds: false,
    showStars: true,
    geoColors: [0x6366f1, 0x06b6d4, 0xa855f7, 0xf43f5e],
    geoOpacity: 0.22,
    ambientColor: 0xcbd5e1,
    ambientIntensity: 0.65,
    light1Color: 0x06b6d4,
    light2Color: 0xa855f7,
  },
};

export default function ThreeBackground({ atmosphere = 'day' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const cfg = SCENE_THEMES[atmosphere] || SCENE_THEMES.day;
    const disposables = [];
    const track = (obj) => {
      disposables.push(obj);
      return obj;
    };

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 80;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    const isMobile = window.innerWidth < 768;

    // Helper: radial glow texture
    const createGlowTexture = (innerRgba, midRgba) => {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
      g.addColorStop(0, innerRgba);
      g.addColorStop(0.32, midRgba);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      return track(new THREE.CanvasTexture(canvas));
    };

    // 1. Celestial Body (Sun / Sunset / Moon)
    const celestialGroup = new THREE.Group();
    celestialGroup.position.set(...cfg.celestialPos);
    scene.add(celestialGroup);

    const celestialGeo = track(new THREE.SphereGeometry(cfg.celestialSize, 32, 32));
    const celestialMat = track(
      new THREE.MeshBasicMaterial({
        color: cfg.celestialColor,
        transparent: true,
        opacity: 0.96,
      })
    );
    const celestialMesh = new THREE.Mesh(celestialGeo, celestialMat);
    celestialGroup.add(celestialMesh);

    const haloTex = createGlowTexture(cfg.celestialHaloInner, cfg.celestialHaloMid);
    const haloMat = track(
      new THREE.SpriteMaterial({
        map: haloTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    const haloSprite = new THREE.Sprite(haloMat);
    haloSprite.scale.set(cfg.haloScale, cfg.haloScale, 1);
    celestialGroup.add(haloSprite);

    // 2. Particles (Stars / Fireflies / Sunlit Motes)
    const particleCount = isMobile ? 550 : 1300;
    const particleGeo = track(new THREE.BufferGeometry());
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = cfg.particleColors.map((hex) => new THREE.Color(hex));

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 260;
      positions[i3 + 1] = (Math.random() - 0.5) * 220;
      positions[i3 + 2] = (Math.random() - 0.5) * 180;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleTex = createGlowTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0.45)');
    const particleMat = track(
      new THREE.PointsMaterial({
        size: isMobile ? cfg.particleSize * 0.85 : cfg.particleSize,
        vertexColors: true,
        transparent: true,
        opacity: cfg.particleOpacity,
        map: particleTex,
        blending: cfg.useAdditive ? THREE.AdditiveBlending : THREE.NormalBlending,
        depthWrite: false,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 3. Stylized 3D Clouds (Day & Evening)
    const clouds = [];
    if (cfg.showClouds) {
      const cloudMat = track(
        new THREE.MeshStandardMaterial({
          color: cfg.cloudColor,
          emissive: cfg.cloudEmissive,
          emissiveIntensity: 0.35,
          transparent: true,
          opacity: cfg.cloudOpacity,
          roughness: 0.9,
          metalness: 0.0,
        })
      );
      const puffGeo = track(new THREE.IcosahedronGeometry(2.6, 1));
      const cloudCount = isMobile ? 6 : 11;

      for (let i = 0; i < cloudCount; i++) {
        const cloud = new THREE.Group();
        const puffCount = 3 + Math.floor(Math.random() * 3);
        for (let p = 0; p < puffCount; p++) {
          const puff = new THREE.Mesh(puffGeo, cloudMat);
          puff.position.set(
            (p - puffCount / 2) * 2.5 + (Math.random() - 0.5) * 0.8,
            (Math.random() - 0.3) * 1.1,
            (Math.random() - 0.5) * 1.2
          );
          const s = 0.75 + Math.random() * 0.65;
          puff.scale.set(s * 1.25, s * 0.78, s);
          cloud.add(puff);
        }

        const startX = (Math.random() - 0.5) * 180;
        const startY = -10 + Math.random() * 52;
        const startZ = -18 - Math.random() * 45;
        cloud.position.set(startX, startY, startZ);
        const scale = 0.85 + Math.random() * 0.9;
        cloud.scale.setScalar(scale);
        cloud.userData = {
          speed: 0.7 + Math.random() * 1.1,
          baseY: startY,
          phase: Math.random() * Math.PI * 2,
        };
        scene.add(cloud);
        clouds.push(cloud);
      }
    }

    // 4. Night Shooting Star
    let shootingStar = null;
    let shootingTimer = 0;
    if (atmosphere === 'night') {
      const shootGeo = track(new THREE.BufferGeometry());
      const shootPositions = new Float32Array([0, 0, 0, -10, 4, 0]);
      shootGeo.setAttribute('position', new THREE.BufferAttribute(shootPositions, 3));
      const shootMat = track(
        new THREE.LineBasicMaterial({
          color: 0x7dd3fc,
          transparent: true,
          opacity: 0,
        })
      );
      shootingStar = new THREE.Line(shootGeo, shootMat);
      shootingStar.position.set(-80, 40, -30);
      scene.add(shootingStar);
    }

    // 5. Floating 3D Geometric Polyhedra
    const floatingGroup = new THREE.Group();
    scene.add(floatingGroup);

    const makeWireMesh = (geo, colorHex, pos) => {
      track(geo);
      const mat = track(
        new THREE.MeshStandardMaterial({
          color: colorHex,
          wireframe: true,
          transparent: true,
          opacity: cfg.geoOpacity,
          emissive: colorHex,
          emissiveIntensity: atmosphere === 'night' ? 0.35 : 0.15,
        })
      );
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...pos);
      floatingGroup.add(mesh);
      return mesh;
    };

    const torusKnot = makeWireMesh(
      new THREE.TorusKnotGeometry(7.5, 2.0, 90, 14),
      cfg.geoColors[0],
      [-36, 14, -22]
    );
    const icosahedron = makeWireMesh(
      new THREE.IcosahedronGeometry(6.8, 1),
      cfg.geoColors[1],
      [38, -12, -25]
    );
    const octahedron = makeWireMesh(
      new THREE.OctahedronGeometry(5.6, 0),
      cfg.geoColors[2],
      [-28, -22, -16]
    );
    const dodecahedron = makeWireMesh(
      new THREE.DodecahedronGeometry(4.8, 0),
      cfg.geoColors[3],
      [24, 24, -34]
    );

    // 6. Lighting
    const ambientLight = new THREE.AmbientLight(cfg.ambientColor, cfg.ambientIntensity);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(cfg.light1Color, 2.5, 160);
    pointLight1.position.set(30, 40, 25);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(cfg.light2Color, 2.2, 160);
    pointLight2.position.set(-30, -30, 25);
    scene.add(pointLight2);

    // Mouse & Scroll Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollFactor = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleTouchMove = (event) => {
      if (event.touches.length > 0) {
        mouseX = (event.touches[0].clientX / window.innerWidth - 0.5) * 1.5;
        mouseY = (event.touches[0].clientY / window.innerHeight - 0.5) * 1.5;
      }
    };

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollFactor = docHeight > 0 ? window.scrollY / docHeight : 0;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      // Smooth parallax + subtle scroll drift
      targetX += (mouseX * 11 - targetX) * 0.05;
      targetY += (-mouseY * 10 - scrollFactor * 14 - targetY) * 0.05;
      camera.position.x = targetX;
      camera.position.y = targetY;
      camera.lookAt(0, -scrollFactor * 10, 0);

      // Pulse celestial halo
      const haloPulse = 1 + Math.sin(t * 1.4) * 0.05;
      haloSprite.scale.set(cfg.haloScale * haloPulse, cfg.haloScale * haloPulse, 1);

      // Drift particles
      particles.rotation.y = t * (atmosphere === 'night' ? 0.028 : 0.015);
      particles.rotation.x = t * 0.01;
      if (atmosphere === 'evening') {
        particles.position.y = Math.sin(t * 0.4) * 4;
      }

      // Drift clouds smoothly across the sky
      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        c.position.x += c.userData.speed * dt;
        c.position.y = c.userData.baseY + Math.sin(t * 0.5 + c.userData.phase) * 0.9;
        if (c.position.x > 105) {
          c.position.x = -105;
        }
      }

      // Occasional shooting star at night
      if (shootingStar) {
        shootingTimer += dt;
        if (shootingTimer > 5.5) {
          shootingTimer = 0;
          shootingStar.position.set(-70 + Math.random() * 40, 28 + Math.random() * 20, -28);
          shootingStar.material.opacity = 0.95;
        }
        if (shootingStar.material.opacity > 0) {
          shootingStar.position.x += 95 * dt;
          shootingStar.position.y -= 38 * dt;
          shootingStar.material.opacity = Math.max(0, shootingStar.material.opacity - dt * 1.1);
        }
      }

      // Rotate floating 3D geometries
      torusKnot.rotation.x = t * 0.22;
      torusKnot.rotation.y = t * 0.32;
      torusKnot.position.y = 14 + Math.sin(t * 0.8) * 3;

      icosahedron.rotation.x = t * 0.18;
      icosahedron.rotation.z = t * 0.28;
      icosahedron.position.y = -12 + Math.cos(t * 0.9) * 3.5;

      octahedron.rotation.y = t * 0.36;
      octahedron.rotation.z = t * 0.22;
      octahedron.position.y = -22 + Math.sin(t * 0.7) * 2.5;

      dodecahedron.rotation.x = t * 0.26;
      dodecahedron.rotation.y = t * 0.2;
      dodecahedron.position.y = 24 + Math.cos(t * 0.65) * 2.5;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (currentMount && renderer.domElement && currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      disposables.forEach((d) => {
        if (d && typeof d.dispose === 'function') d.dispose();
      });
      renderer.dispose();
    };
  }, [atmosphere]);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-700"
      aria-hidden="true"
    />
  );
}
