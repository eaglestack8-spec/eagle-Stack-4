import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreeCanvasProps {
  darkMode: boolean;
}

export default function ThreeCanvas({ darkMode }: ThreeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [initError, setInitError] = useState<string | null>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    // Dimensions
    let width = container.clientWidth || 800;
    let height = container.clientHeight || 600;

    // Create Scene, Camera, Renderer
    const scene = new THREE.Scene();
    
    // Add atmospheric fog for distance blending and spiritual depth
    scene.fog = new THREE.FogExp2(darkMode ? 0x09090b : 0xf4f4f5, 0.04);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    // Materials helper
    const getThemeColors = () => {
      if (darkMode) {
        return {
          crossEmissive: 0x06b6d4, // Cyan
          crossColor: 0x8b5cf6,    // Purple
          ringColor: 0x4f46e5,     // Indigo
          particleColor: 0x0ea5e9  // Sky Blue
        };
      } else {
        return {
          crossEmissive: 0x0284c7, // Deep Sky
          crossColor: 0x6d28d9,    // Indigo/Purple
          ringColor: 0x0369a1,     // Blue
          particleColor: 0x0891b2  // Teal
        };
      }
    };

    let colors = getThemeColors();

    // -------------------------------------------------------------
    // CREATE GEOMETRIES (ABSTRACT DIGITAL CHURCH AND GLOWING CROSS)
    // -------------------------------------------------------------
    
    const churchGroup = new THREE.Group();
    scene.add(churchGroup);

    // 1. Crystal/Glass Cross (Combine vertical and horizontal bars)
    const crossGroup = new THREE.Group();
    
    const verticalGeo = new THREE.BoxGeometry(0.5, 3.2, 0.4);
    const horizontalGeo = new THREE.BoxGeometry(2.0, 0.5, 0.4);
    
    // High-refraction glowing crystal glass shader setup
    const crossMat = new THREE.MeshPhysicalMaterial({
      color: colors.crossColor,
      emissive: colors.crossEmissive,
      emissiveIntensity: 1.8,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.85, // Glass transparency
      thickness: 1.5,
      ior: 1.5, // Index of refraction
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide
    });

    const crossVertical = new THREE.Mesh(verticalGeo, crossMat);
    crossVertical.position.y = 0.4;
    const crossHorizontal = new THREE.Mesh(horizontalGeo, crossMat);
    crossHorizontal.position.y = 1.0;

    crossGroup.add(crossVertical);
    crossGroup.add(crossHorizontal);
    churchGroup.add(crossGroup);

    // 2. Sacred Cosmic Halo / Celestial Rings
    const ringGeo1 = new THREE.TorusGeometry(2.2, 0.03, 16, 100);
    const ringMat1 = new THREE.MeshPhysicalMaterial({
      color: colors.ringColor,
      emissive: colors.ringColor,
      emissiveIntensity: 1.2,
      roughness: 0.2,
      transparent: true,
      opacity: 0.6
    });
    const haloRing1 = new THREE.Mesh(ringGeo1, ringMat1);
    haloRing1.rotation.x = Math.PI / 2.2;
    churchGroup.add(haloRing1);

    const ringGeo2 = new THREE.TorusGeometry(1.5, 0.015, 8, 80);
    const haloRing2 = new THREE.Mesh(ringGeo2, ringMat1);
    haloRing2.rotation.y = Math.PI / 4;
    churchGroup.add(haloRing2);

    // 3. Abstract Modern Sanctuary Gothic Vault Pillars
    // Setup modern structural organ-pipe-like curved lines behind the cross
    const archesGroup = new THREE.Group();
    const pillarCount = 10;
    const pillarMat = new THREE.MeshPhysicalMaterial({
      color: darkMode ? 0x1e1b4b : 0xe0e7ff,
      roughness: 0.3,
      metalness: 0.8,
      transparent: true,
      opacity: 0.25
    });

    for (let i = 0; i < pillarCount; i++) {
      const heightFactor = 4.0 - Math.abs(i - (pillarCount - 1) / 2) * 0.6;
      const pillarGeo = new THREE.CylinderGeometry(0.04, 0.04, heightFactor, 12);
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      
      // Arc positions in a curve behind the cross (parabolic)
      const angle = ((i - (pillarCount - 1) / 2) / (pillarCount / 2)) * (Math.PI / 3);
      const radius = 3.5;
      pillar.position.set(Math.sin(angle) * radius, heightFactor / 2 - 1.5, -Math.cos(angle) * radius);
      archesGroup.add(pillar);
    }
    churchGroup.add(archesGroup);

    // 4. Luminous Aurora Particle Field
    const particleCount = 2000;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scaleFactors = new Float32Array(particleCount);
    const speeds = new Float32Array(particleCount);
    
    for (let i = 0; i < particleCount; i++) {
      // Swirling cylinder-like distribution starting from below and rising
      const theta = Math.random() * Math.PI * 2;
      const radius = 1.2 + Math.random() * 5.0;
      const x = Math.cos(theta) * radius;
      const y = (Math.random() - 0.3) * 8.0;
      const z = Math.sin(theta) * radius;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      scaleFactors[i] = 1.0 + Math.random() * 2.5;
      speeds[i] = 0.01 + Math.random() * 0.015;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Custom Particle Canvas Texturing for beautiful soft glow stars
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 16;
    pCanvas.height = 16;
    const ctx = pCanvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.3, 'rgba(255, 255, 255, 0.8)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    const particleTex = new THREE.CanvasTexture(pCanvas);

    const particleMat = new THREE.PointsMaterial({
      color: colors.particleColor,
      size: 0.06,
      map: particleTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.75
    });

    const particleField = new THREE.Points(particleGeo, particleMat);
    scene.add(particleField);

    // -------------------------------------------------------------
    // LIGHTS
    // -------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight(darkMode ? 0x0f172a : 0xf1f5f9, 0.6);
    scene.add(ambientLight);

    const mainSpotLight = new THREE.SpotLight(0x06b6d4, 12, 25, Math.PI / 4, 0.5, 1);
    mainSpotLight.position.set(0, 5, 8);
    mainSpotLight.target = crossGroup;
    scene.add(mainSpotLight);

    const violetBackLight = new THREE.PointLight(0x8b5cf6, 10, 15);
    violetBackLight.position.set(2, -1, -3);
    scene.add(violetBackLight);

    const cyanSideLight = new THREE.PointLight(0x06b6d4, 8, 15);
    cyanSideLight.position.set(-3, 2, -2);
    scene.add(cyanSideLight);

    // -------------------------------------------------------------
    // INTERMOTION, MOUSE TRACKING & ANIMATION LOOP
    // -------------------------------------------------------------
    let mouse = { x: 0, y: 0 };
    let targetMouse = { x: 0, y: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      // Standardized normalized mouse coordinates (-1 to 1)
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation (Damping / Lerp)
      mouse.x += (targetMouse.x - mouse.x) * 0.05;
      mouse.y += (targetMouse.y - mouse.y) * 0.05;

      // Rotate primary church elements slowly
      churchGroup.rotation.y = elapsedTime * 0.12 + mouse.x * 0.25;
      churchGroup.rotation.x = mouse.y * 0.15;

      // Distinct counter-rotation for Halo rings to create complex orbital motion
      haloRing1.rotation.z = -elapsedTime * 0.2;
      haloRing2.rotation.x = elapsedTime * 0.15;
      haloRing2.rotation.z = elapsedTime * 0.08;

      // Soft breathing effect on Cross Material emissive intensity
      if (crossMat) {
        crossMat.emissiveIntensity = 1.3 + Math.sin(elapsedTime * 2.5) * 0.55;
      }

      // Animate and float Luminous particles upwards
      const positionsArr = particleField.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        // Increment height
        positionsArr[i * 3 + 1] += speeds[i];

        // Soft horizontal waves using Trig Math
        positionsArr[i * 3] += Math.sin(elapsedTime + i) * 0.002;
        positionsArr[i * 3 + 2] += Math.cos(elapsedTime * 0.8 + i) * 0.001;

        // Reset particles once they float beyond threshold high limits
        if (positionsArr[i * 3 + 1] > 5.0) {
          positionsArr[i * 3 + 1] = -4.0;
        }
      }
      particleField.geometry.attributes.position.needsUpdate = true;

      // Camera floating breathing effect
      camera.position.y = Math.sin(elapsedTime * 0.8) * 0.18;
      camera.lookAt(new THREE.Vector3(0, 0.4, 0));

      renderer.render(scene, camera);
    };

    // Begin Loop
    animate();

    // -------------------------------------------------------------
    // RESPONSIVE RESIZE OBSERVATION
    // -------------------------------------------------------------
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const entry = entries[0];
      const { width: newW, height: newH } = entry.contentRect;

      width = newW || 100;
      height = newH || 100;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    resizeObserver.observe(container);

    // Watch Theme Changes
    const updateThemeColors = () => {
      const liveColors = getThemeColors();
      crossMat.color.setHex(liveColors.crossColor);
      crossMat.emissive.setHex(liveColors.crossEmissive);
      ringMat1.color.setHex(liveColors.ringColor);
      ringMat1.emissive.setHex(liveColors.ringColor);
      particleMat.color.setHex(liveColors.particleColor);
      scene.fog = new THREE.FogExp2(darkMode ? 0x09090b : 0xf4f4f5, 0.045);
      ambientLight.color.setHex(darkMode ? 0x0f172a : 0xf1f5f9);
    };

    updateThemeColors();

    // Cleanup logic
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      
      // Dispose meshes and materials to save RAM
      verticalGeo.dispose();
      horizontalGeo.dispose();
      crossMat.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      ringMat1.dispose();
      archesGroup.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
        }
      });
      pillarMat.dispose();
      particleGeo.dispose();
      particleTex.dispose();
      particleMat.dispose();
      renderer.dispose();
    };

  }, [darkMode]);

  return (
    <div 
      className="relative w-full h-[320px] md:h-[500px] lg:h-[620px] rounded-3xl overflow-hidden flex items-center justify-center cursor-move"
      ref={containerRef}
      id="three-canvas-container"
    >
      <canvas 
        ref={canvasRef} 
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        id="church-3d-canvas"
      />
      {initError && (
        <div className="absolute inset-0 bg-zinc-950/90 text-white flex items-center justify-center p-6 text-center z-20">
          <p className="text-sm font-sans">{initError}</p>
        </div>
      )}
      {/* Visual Ambient Halo Indicator on interactive canvas */}
      <div className="absolute bottom-4 left-4 flex items-center gap-2 glass-panel py-1 px-3 rounded-full text-[10px] font-mono select-none tracking-wider text-aurora-cyan uppercase font-semibold">
        <span className="w-1.5 h-1.5 bg-aurora-cyan rounded-full animate-ping" />
        Interactive 3D Space (Drag Mouse)
      </div>
    </div>
  );
}
