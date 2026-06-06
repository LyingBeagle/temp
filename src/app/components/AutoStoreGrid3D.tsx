import { useEffect, useRef } from "react";
import * as THREE from "three";

interface AutoStoreGrid3DProps {
  gridSize: number;
  robotCount: number;
  occupancy: number;
  shift: string;
}

export function AutoStoreGrid3D({ gridSize, robotCount, occupancy, shift }: AutoStoreGrid3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const robotsRef = useRef<THREE.Mesh[]>([]);
  const animationFrameRef = useRef<number>(0);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5f5f5);
    sceneRef.current = scene;

    // Camera setup - isometric-like perspective
    const camera = new THREE.PerspectiveCamera(
      45,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(gridSize * 1.2, gridSize * 1.5, gridSize * 1.2);
    camera.lookAt(gridSize / 2, 0, gridSize / 2);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(gridSize, gridSize * 2, gridSize);
    directionalLight.castShadow = true;
    directionalLight.shadow.camera.left = -gridSize;
    directionalLight.shadow.camera.right = gridSize * 2;
    directionalLight.shadow.camera.top = gridSize * 2;
    directionalLight.shadow.camera.bottom = -gridSize;
    scene.add(directionalLight);

    // Grid base
    const baseGeometry = new THREE.BoxGeometry(gridSize, 0.1, gridSize);
    const baseMaterial = new THREE.MeshPhongMaterial({ color: 0x212121 });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.position.set(gridSize / 2, -0.05, gridSize / 2);
    base.receiveShadow = true;
    scene.add(base);

    // Grid cells with bin stacks
    const cellSize = 0.9;
    const binHeight = 0.15;
    const cells: THREE.Mesh[] = [];

    for (let x = 0; x < gridSize; x++) {
      for (let z = 0; z < gridSize; z++) {
        // Calculate stack height based on occupancy
        const random = Math.random();
        let stackHeight = 0;
        if (random < occupancy / 100) {
          stackHeight = Math.floor(Math.random() * 5) + 1;
        }

        // Create cell base
        const cellGeometry = new THREE.BoxGeometry(cellSize, 0.05, cellSize);
        const cellMaterial = new THREE.MeshPhongMaterial({ color: 0x424242 });
        const cell = new THREE.Mesh(cellGeometry, cellMaterial);
        cell.position.set(x + 0.5, 0.025, z + 0.5);
        cell.castShadow = true;
        cell.receiveShadow = true;
        scene.add(cell);
        cells.push(cell);

        // Create bin stack
        if (stackHeight > 0) {
          for (let h = 0; h < stackHeight; h++) {
            const binGeometry = new THREE.BoxGeometry(0.7, binHeight, 0.7);
            const hue = 0.05 + (h / 10) * 0.1; // Gradient from amber to orange
            const binMaterial = new THREE.MeshPhongMaterial({
              color: new THREE.Color().setHSL(hue, 0.8, 0.5),
            });
            const bin = new THREE.Mesh(binGeometry, binMaterial);
            bin.position.set(x + 0.5, 0.05 + h * binHeight + binHeight / 2, z + 0.5);
            bin.castShadow = true;
            bin.receiveShadow = true;
            scene.add(bin);
          }
        }
      }
    }

    // Create robots
    const robots: THREE.Mesh[] = [];
    const robotColor = shift === "picking" ? 0x1e88e5 : 0xf9a825;

    for (let i = 0; i < robotCount; i++) {
      const robotGeometry = new THREE.CylinderGeometry(0.3, 0.3, 0.2, 16);
      const robotMaterial = new THREE.MeshPhongMaterial({
        color: robotColor,
        emissive: robotColor,
        emissiveIntensity: 0.3,
      });
      const robot = new THREE.Mesh(robotGeometry, robotMaterial);

      // Random starting position (snapped to grid)
      const startX = Math.floor(Math.random() * gridSize);
      const startZ = Math.floor(Math.random() * gridSize);
      // Robots move on top of the grid (above all bins)
      const topOfGrid = 5 * binHeight + 0.4; // Max bin stack height + clearance
      robot.position.set(startX + 0.5, topOfGrid, startZ + 0.5);
      robot.castShadow = true;

      // Add robot number label
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "white";
      ctx.font = "bold 48px Inter";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText((i + 1).toString(), 32, 32);

      const texture = new THREE.CanvasTexture(canvas);
      const labelGeometry = new THREE.PlaneGeometry(0.4, 0.4);
      const labelMaterial = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
      });
      const label = new THREE.Mesh(labelGeometry, labelMaterial);
      label.position.y = 0.15;
      label.rotation.x = -Math.PI / 2;
      robot.add(label);

      // Grid-based movement state
      (robot as any).gridX = startX;
      (robot as any).gridZ = startZ;
      (robot as any).targetGridX = startX;
      (robot as any).targetGridZ = startZ;
      (robot as any).isMoving = false;
      (robot as any).speed = 0.02;

      scene.add(robot);
      robots.push(robot);
    }
    robotsRef.current = robots;

    // Grid lines
    const gridHelper = new THREE.GridHelper(gridSize, gridSize, 0x666666, 0x444444);
    gridHelper.position.set(gridSize / 2, 0.01, gridSize / 2);
    scene.add(gridHelper);

    // Animation loop
    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);

      // Animate robots - orthogonal grid movement
      robots.forEach((robot) => {
        if (!(robot as any).isMoving) {
          // Pick new target - only orthogonal moves
          const currentX = (robot as any).gridX;
          const currentZ = (robot as any).gridZ;

          // Decide whether to move in X or Z direction (never both)
          if (Math.random() > 0.5 && currentX !== (robot as any).targetGridX) {
            // Move in X direction
            if (currentX < (robot as any).targetGridX) {
              (robot as any).gridX++;
            } else if (currentX > (robot as any).targetGridX) {
              (robot as any).gridX--;
            }
          } else if (currentZ !== (robot as any).targetGridZ) {
            // Move in Z direction
            if (currentZ < (robot as any).targetGridZ) {
              (robot as any).gridZ++;
            } else if (currentZ > (robot as any).targetGridZ) {
              (robot as any).gridZ--;
            }
          }

          // Check if reached final target
          if ((robot as any).gridX === (robot as any).targetGridX &&
              (robot as any).gridZ === (robot as any).targetGridZ) {
            // Set new random target
            (robot as any).targetGridX = Math.floor(Math.random() * gridSize);
            (robot as any).targetGridZ = Math.floor(Math.random() * gridSize);
          }

          (robot as any).isMoving = true;
        }

        // Smooth movement to grid position
        const targetX = (robot as any).gridX + 0.5;
        const targetZ = (robot as any).gridZ + 0.5;
        const dx = targetX - robot.position.x;
        const dz = targetZ - robot.position.z;
        const distance = Math.sqrt(dx * dx + dz * dz);

        if (distance < 0.01) {
          // Snap to position
          robot.position.x = targetX;
          robot.position.z = targetZ;
          (robot as any).isMoving = false;
        } else {
          // Move smoothly
          robot.position.x += (dx / distance) * (robot as any).speed;
          robot.position.z += (dz / distance) * (robot as any).speed;

          // Rotate to face direction (only 4 directions)
          if (Math.abs(dx) > Math.abs(dz)) {
            robot.rotation.y = dx > 0 ? Math.PI / 2 : -Math.PI / 2;
          } else {
            robot.rotation.y = dz > 0 ? 0 : Math.PI;
          }
        }

        // Keep robots on top of grid with subtle movement
        const topOfGrid = 5 * 0.15 + 0.4;
        robot.position.y = topOfGrid + Math.sin(Date.now() * 0.003 + robot.position.x) * 0.02;
      });

      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current || !camera || !renderer) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameRef.current);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [gridSize, robotCount, occupancy, shift]);

  return <div ref={containerRef} className="w-full h-full" />;
}
