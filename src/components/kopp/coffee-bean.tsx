import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function CoffeeBean() {
  const mount = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = mount.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    const style = getComputedStyle(document.documentElement);
    const resolveColor = (token: string) => {
      const probe = document.createElement("span");
      probe.style.color = style.getPropertyValue(token);
      document.body.append(probe);
      const color = getComputedStyle(probe).color;
      probe.remove();
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext("2d");
      if (!ctx) return new THREE.Color();
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      const pixels = ctx.getImageData(0, 0, 1, 1).data;
      return new THREE.Color(
        (pixels[0] ?? 0) / 255,
        (pixels[1] ?? 0) / 255,
        (pixels[2] ?? 0) / 255,
      ).convertSRGBToLinear();
    };
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 30);
    camera.position.z = 6.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    element.appendChild(renderer.domElement);
    const group = new THREE.Group();
    scene.add(group);
    const geometry = new THREE.SphereGeometry(1, 64, 48);
    const positions = geometry.attributes["position"];
    if (positions) {
      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i),
          y = positions.getY(i),
          z = positions.getZ(i);
        const groove =
          z > 0 ? Math.exp(-Math.pow((x - 0.12 * Math.sin(y * 2.5)) / 0.13, 2)) * 0.23 : 0;
        positions.setXYZ(i, x * 0.82, y * 1.3, z * 0.56 - groove);
      }
      geometry.computeVertexNormals();
    }
    const material = new THREE.MeshStandardMaterial({
      color: resolveColor("--bean"),
      roughness: 0.42,
      metalness: 0.08,
    });
    group.add(new THREE.Mesh(geometry, material));
    const curve = new THREE.CatmullRomCurve3(
      Array.from({ length: 30 }, (_, i) => {
        const y = -1.18 + (i / 29) * 2.36;
        return new THREE.Vector3(
          0.12 * Math.sin((y / 1.3) * 2.5) * 0.82,
          y,
          Math.sqrt(Math.max(0, 1 - (y / 1.3) ** 2)) * 0.56 - 0.2,
        );
      }),
    );
    const seamGeometry = new THREE.TubeGeometry(curve, 48, 0.017, 8, false);
    const seamMaterial = new THREE.MeshStandardMaterial({
      color: resolveColor("--bean-groove"),
      roughness: 0.8,
    });
    group.add(new THREE.Mesh(seamGeometry, seamMaterial));
    group.rotation.set(0.2, -0.3, -0.6);
    scene.add(new THREE.AmbientLight(0xffffff, 2.4));
    const light = new THREE.DirectionalLight(0xffffff, 4);
    light.position.set(-3, 4, 5);
    scene.add(light);
    const resize = () => {
      const width = element.clientWidth,
        height = element.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    let pointerX = 0,
      pointerY = 0,
      visible = true,
      frame = 0;
    const pointer = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
      pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;
    };
    const reset = () => {
      pointerX = 0;
      pointerY = 0;
    };
    element.addEventListener("pointermove", pointer);
    element.addEventListener("pointerleave", reset);
    const visibility = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
    });
    visibility.observe(element);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = (time: number) => {
      if (visible) {
        if (!reduced) {
          group.rotation.y = -0.3 + Math.sin(time * 0.0003) * 0.35 + pointerX * 0.7;
          group.rotation.x = 0.2 + pointerY * 0.4;
          group.position.y = Math.sin(time * 0.0007) * 0.08;
        }
        renderer.render(scene, camera);
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      element.removeEventListener("pointermove", pointer);
      element.removeEventListener("pointerleave", reset);
      geometry.dispose();
      material.dispose();
      seamGeometry.dispose();
      seamMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return (
    <div
      ref={mount}
      className="h-full w-full"
      role="img"
      aria-label="Interactive sculptural coffee bean"
    />
  );
}
