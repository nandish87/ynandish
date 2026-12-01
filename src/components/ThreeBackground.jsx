import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBackground({ atmosphere = 'day' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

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

    const createRadialTexture = (stops) => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createRadialGradient(128, 128, 4, 128, 128, 128);
      stops.forEach(([offset, color]) => grad.addColorStop(offset, color));
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
      return track(new THREE.CanvasTexture(canvas));
    };

    const createCloudTexture = (baseColor, highlightColor) => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createRadialGradient(128, 118, 16, 128, 128, 128);
      grad.addColorStop(0, highlightColor);
      grad.addColorStop(0.45, baseColor);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
      return track(new THREE.CanvasTexture(canvas));
    };

    const createMoonTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(0, 0, 256, 256);

      // Subtle moon craters
      const craters = [
        [75, 85, 22, 'rgba(148,163,184,0.38)'],
        [155, 70, 16, 'rgba(148,163,184,0.32)'],
        [120, 145, 28, 'rgba(148,163,184,0.35)'],
        [185, 160, 14, 'rgba(148,163,184,0.30)'],
        [65, 170, 12, 'rgba(148,163,184,0.28)'],
        [135, 95, 10, 'rgba(203,213,225,0.45)'],
      ];
      craters.forEach(([x, y, r, color]) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      });
      return track(new THREE.CanvasTexture(canvas));
    };

    // Scene element references for animation
    let haloSprite = null;
    let haloBaseScale = 40;
    let outerGlowSprite = null;
    let outerGlowBaseScale = 70;
    const clouds = [];
    let starSystem = null;
    let starOpacityBase = null;
    let starPhase = null;
    let moonMesh = null;

    if (atmosphere === 'day') {
      // =====================================================
      // MORNING / DAY: Radiant Sun + Fluffy 3D Drifting Clouds
      // =====================================================
      const sunGroup = new THREE.Group();
      sunGroup.position.set(isMobile ? 22 : 38, 26, -50);
      scene.add(sunGroup);

      const sunGeo = track(new THREE.SphereGeometry(6.2, 36, 36));
      const sunMat = track(
        new THREE.MeshBasicMaterial({
          color: 0xfffbe6,
          transparent: true,
          opacity: 0.98,
        })
      );
      sunGroup.add(new THREE.Mesh(sunGeo, sunMat));

      const innerHaloTex = createRadialTexture([
        [0, 'rgba(255, 252, 220, 0.95)'],
        [0.35, 'rgba(253, 224, 71, 0.55)'],
        [1, 'rgba(253, 224, 71, 0)'],
      ]);
      haloBaseScale = 36;
      haloSprite = new THREE.Sprite(
        track(
          new THREE.SpriteMaterial({
            map: innerHaloTex,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        )
      );
      haloSprite.scale.set(haloBaseScale, haloBaseScale, 1);
      sunGroup.add(haloSprite);

      const outerHaloTex = createRadialTexture([
        [0, 'rgba(254, 240, 138, 0.45)'],
        [0.5, 'rgba(254, 249, 195, 0.16)'],
        [1, 'rgba(255, 255, 255, 0)'],
      ]);
      outerGlowBaseScale = 72;
      outerGlowSprite = new THREE.Sprite(
        track(
          new THREE.SpriteMaterial({
            map: outerHaloTex,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        )
      );
      outerGlowSprite.scale.set(outerGlowBaseScale, outerGlowBaseScale, 1);
      sunGroup.add(outerGlowSprite);

      // Soft White Clouds (puff sprites + gentle 3D volume)
      const cloudTex = createCloudTexture(
        'rgba(241, 245, 249, 0.85)',
        'rgba(255, 255, 255, 0.98)'
      );
      const cloudCount = isMobile ? 8 : 14;

      for (let i = 0; i < cloudCount; i++) {
        const cloud = new THREE.Group();
        const puffs = 4 + Math.floor(Math.random() * 4);
        for (let p = 0; p < puffs; p++) {
          const mat = track(
            new THREE.SpriteMaterial({
              map: cloudTex,
              transparent: true,
              opacity: 0.72 + Math.random() * 0.22,
              depthWrite: false,
            })
          );
          const puff = new THREE.Sprite(mat);
          const w = 12 + Math.random() * 10;
          const h = w * (0.62 + Math.random() * 0.18);
          puff.scale.set(w, h, 1);
          puff.position.set(
            (p - puffs / 2) * 5.2 + (Math.random() - 0.5) * 2.5,
            (Math.random() - 0.3) * 2.4,
            (Math.random() - 0.5) * 2.5
          );
          cloud.add(puff);
        }

        const startX = (Math.random() - 0.5) * 190;
        const startY = -18 + Math.random() * 58;
        const startZ = -18 - Math.random() * 44;
        cloud.position.set(startX, startY, startZ);
        cloud.userData = {
          speed: 0.9 + Math.random() * 1.3,
          baseY: startY,
          phase: Math.random() * Math.PI * 2,
        };
        scene.add(cloud);
        clouds.push(cloud);
      }
    } else if (atmosphere === 'evening') {
      // =====================================================
      // EVENING: Warm Sunset + Sunset-Tinted Related Clouds
      // =====================================================
      const sunsetGroup = new THREE.Group();
      sunsetGroup.position.set(isMobile ? 18 : 30, -2, -52);
      scene.add(sunsetGroup);

      const sunGeo = track(new THREE.SphereGeometry(8.0, 36, 36));
      const sunMat = track(
        new THREE.MeshBasicMaterial({
          color: 0xffedd5,
          transparent: true,
          opacity: 0.98,
        })
      );
      sunsetGroup.add(new THREE.Mesh(sunGeo, sunMat));

      const sunsetHaloTex = createRadialTexture([
        [0, 'rgba(255, 237, 213, 0.95)'],
        [0.32, 'rgba(251, 146, 60, 0.62)'],
        [0.65, 'rgba(244, 63, 94, 0.25)'],
        [1, 'rgba(244, 63, 94, 0)'],
      ]);
      haloBaseScale = 46;
      haloSprite = new THREE.Sprite(
        track(
          new THREE.SpriteMaterial({
            map: sunsetHaloTex,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        )
      );
      haloSprite.scale.set(haloBaseScale, haloBaseScale, 1);
      sunsetGroup.add(haloSprite);

      const horizonGlowTex = createRadialTexture([
        [0, 'rgba(251, 113, 133, 0.42)'],
        [0.5, 'rgba(251, 191, 36, 0.2)'],
        [1, 'rgba(192, 132, 252, 0)'],
      ]);
      outerGlowBaseScale = 95;
      outerGlowSprite = new THREE.Sprite(
        track(
          new THREE.SpriteMaterial({
            map: horizonGlowTex,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        )
      );
      outerGlowSprite.scale.set(outerGlowBaseScale, outerGlowBaseScale * 0.72, 1);
      sunsetGroup.add(outerGlowSprite);

      // Sunset-lit Clouds (warm peach, coral, rose, violet shades)
      const warmCloudTex = createCloudTexture(
        'rgba(253, 186, 116, 0.72)',
        'rgba(255, 237, 213, 0.92)'
      );
      const roseCloudTex = createCloudTexture(
        'rgba(244, 114, 182, 0.58)',
        'rgba(254, 205, 211, 0.85)'
      );
      const cloudCount = isMobile ? 8 : 14;

      for (let i = 0; i < cloudCount; i++) {
        const cloud = new THREE.Group();
        const puffs = 4 + Math.floor(Math.random() * 4);
        const tex = i % 2 === 0 ? warmCloudTex : roseCloudTex;
        for (let p = 0; p < puffs; p++) {
          const mat = track(
            new THREE.SpriteMaterial({
              map: tex,
              transparent: true,
              opacity: 0.65 + Math.random() * 0.25,
              depthWrite: false,
            })
          );
          const puff = new THREE.Sprite(mat);
          const w = 13 + Math.random() * 11;
          const h = w * (0.55 + Math.random() * 0.16);
          puff.scale.set(w, h, 1);
          puff.position.set(
            (p - puffs / 2) * 5.6 + (Math.random() - 0.5) * 2.5,
            (Math.random() - 0.35) * 2.1,
            (Math.random() - 0.5) * 2.2
          );
          cloud.add(puff);
        }

        const startX = (Math.random() - 0.5) * 195;
        const startY = -16 + Math.random() * 54;
        const startZ = -18 - Math.random() * 45;
        cloud.position.set(startX, startY, startZ);
        cloud.userData = {
          speed: 0.75 + Math.random() * 1.1,
          baseY: startY,
          phase: Math.random() * Math.PI * 2,
        };
        scene.add(cloud);
        clouds.push(cloud);
      }
    } else {
      // =====================================================
      // NIGHT: Luminous Moon + Twinkling Starfield
      // =====================================================
      const moonGroup = new THREE.Group();
      moonGroup.position.set(isMobile ? 22 : 36, 25, -48);
      scene.add(moonGroup);

      const moonTex = createMoonTexture();
      const moonGeo = track(new THREE.SphereGeometry(5.6, 36, 36));
      const moonMat = track(
        new THREE.MeshStandardMaterial({
          map: moonTex,
          color: 0xf8fafc,
          emissive: 0xcbd5e1,
          emissiveIntensity: 0.55,
          roughness: 0.85,
        })
      );
      moonMesh = new THREE.Mesh(moonGeo, moonMat);
      moonGroup.add(moonMesh);

      const moonHaloTex = createRadialTexture([
        [0, 'rgba(241, 245, 249, 0.75)'],
        [0.38, 'rgba(147, 197, 253, 0.28)'],
        [1, 'rgba(56, 189, 248, 0)'],
      ]);
      haloBaseScale = 34;
      haloSprite = new THREE.Sprite(
        track(
          new THREE.SpriteMaterial({
            map: moonHaloTex,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        )
      );
      haloSprite.scale.set(haloBaseScale, haloBaseScale, 1);
      moonGroup.add(haloSprite);

      // Night Light for Moon sphere shading
      scene.add(new THREE.AmbientLight(0x94a3b8, 0.7));
      const moonLight = new THREE.DirectionalLight(0xffffff, 1.1);
      moonLight.position.set(-20, 20, 30);
      scene.add(moonLight);

      // Clean Twinkling Stars
      const starCount = isMobile ? 700 : 1600;
      const starGeo = track(new THREE.BufferGeometry());
      const starPositions = new Float32Array(starCount * 3);
      const starColors = new Float32Array(starCount * 3);
      starOpacityBase = new Float32Array(starCount);
      starPhase = new Float32Array(starCount);

      const starPalette = [
        new THREE.Color('#ffffff'),
        new THREE.Color('#e0f2fe'),
        new THREE.Color('#fef9c3'),
        new THREE.Color('#ddd6fe'),
      ];

      for (let i = 0; i < starCount; i++) {
        const i3 = i * 3;
        starPositions[i3] = (Math.random() - 0.5) * 280;
        starPositions[i3 + 1] = (Math.random() - 0.5) * 210;
        starPositions[i3 + 2] = -20 - Math.random() * 140;

        const c = starPalette[Math.floor(Math.random() * starPalette.length)];
        const b = 0.5 + Math.random() * 0.5;
        starColors[i3] = c.r * b;
        starColors[i3 + 1] = c.g * b;
        starColors[i3 + 2] = c.b * b;
        starOpacityBase[i] = b;
        starPhase[i] = Math.random() * Math.PI * 2;
      }

      starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
      starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

      const starTex = createRadialTexture([
        [0, 'rgba(255,255,255,1)'],
        [0.25, 'rgba(224,242,254,0.85)'],
        [1, 'rgba(0,0,0,0)'],
      ]);

      const starMat = track(
        new THREE.PointsMaterial({
          size: isMobile ? 1.5 : 1.85,
          vertexColors: true,
          transparent: true,
          opacity: 0.95,
          map: starTex,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );

      starSystem = new THREE.Points(starGeo, starMat);
      scene.add(starSystem);
    }

    // Gentle Mouse & Scroll Parallax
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
        mouseX = (event.touches[0].clientX / window.innerWidth - 0.5) * 1.4;
        mouseY = (event.touches[0].clientY / window.innerHeight - 0.5) * 1.4;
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

    // Animation Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      // Subtle camera parallax
      targetX += (mouseX * 8 - targetX) * 0.04;
      targetY += (-mouseY * 6 - scrollFactor * 10 - targetY) * 0.04;
      camera.position.x = targetX;
      camera.position.y = targetY;
      camera.lookAt(0, -scrollFactor * 8, 0);

      // Pulse sun/moon glow softly
      if (haloSprite) {
        const pulse = 1 + Math.sin(t * 1.2) * 0.04;
        haloSprite.scale.set(haloBaseScale * pulse, haloBaseScale * pulse, 1);
      }
      if (outerGlowSprite) {
        const pulseOuter = 1 + Math.cos(t * 0.9) * 0.03;
        const heightRatio = atmosphere === 'evening' ? 0.72 : 1;
        outerGlowSprite.scale.set(
          outerGlowBaseScale * pulseOuter,
          outerGlowBaseScale * heightRatio * pulseOuter,
          1
        );
      }

      // Drift clouds peacefully across the sky
      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        c.position.x += c.userData.speed * dt;
        c.position.y = c.userData.baseY + Math.sin(t * 0.45 + c.userData.phase) * 0.7;
        if (c.position.x > 115) {
          c.position.x = -115;
        }
      }

      // Rotate moon gently & twinkle stars at night
      if (moonMesh) {
        moonMesh.rotation.y = t * 0.04;
      }
      if (starSystem) {
        starSystem.rotation.y = t * 0.008;
        const colorsAttr = starSystem.geometry.getAttribute('color');
        for (let i = 0; i < starOpacityBase.length; i += 3) {
          const twinkle = 0.65 + 0.35 * Math.sin(t * 2.1 + starPhase[i]);
          const idx = i * 3;
          const base = starOpacityBase[i];
          colorsAttr.array[idx] = base * twinkle;
          colorsAttr.array[idx + 1] = base * twinkle;
          colorsAttr.array[idx + 2] = Math.min(1, base * twinkle * 1.05);
        }
        colorsAttr.needsUpdate = true;
      }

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
