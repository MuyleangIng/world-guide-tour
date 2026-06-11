"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type RotatingEarthProps = {
  size?: number;
  autoRotate?: boolean;
  showControlsHint?: boolean;
  className?: string;
};

export default function RotatingEarth({
  size = 420,
  autoRotate = true,
  showControlsHint = false,
  className = ""
}: RotatingEarthProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 3.65);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    globeGroup.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(1, 64, 64),
        new THREE.MeshBasicMaterial({
          color: 0x050505,
          transparent: true,
          opacity: 0.82
        })
      )
    );

    globeGroup.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(1.01, 48, 48),
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          wireframe: true,
          transparent: true,
          opacity: 0.16
        })
      )
    );

    const dotGeometry = new THREE.BufferGeometry();
    const vertices: number[] = [];
    for (let lat = -72; lat <= 72; lat += 8) {
      const radius = Math.cos((lat * Math.PI) / 180);
      const y = Math.sin((lat * Math.PI) / 180);
      const lngStep = Math.max(8, Math.round(8 / Math.max(radius, 0.35)));
      for (let lng = 0; lng < 360; lng += lngStep) {
        const longitude = (lng * Math.PI) / 180;
        vertices.push(
          Math.cos(longitude) * radius * 1.025,
          y * 1.025,
          Math.sin(longitude) * radius * 1.025
        );
      }
    }
    dotGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3)
    );

    const dots = new THREE.Points(
      dotGeometry,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.014,
        transparent: true,
        opacity: 0.82,
        sizeAttenuation: true
      })
    );
    globeGroup.add(dots);

    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(1.28, 0.003, 8, 128),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.34
      })
    );
    orbit.rotation.x = Math.PI / 2.8;
    orbit.rotation.y = -0.35;
    scene.add(orbit);

    scene.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(1.16, 64, 64),
        new THREE.MeshBasicMaterial({
          color: 0x60a5fa,
          transparent: true,
          opacity: 0.08
        })
      )
    );

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    let frame = 0;
    const animate = () => {
      if (autoRotate) {
        globeGroup.rotation.y += 0.003;
        dots.rotation.y += 0.0008;
        orbit.rotation.z += 0.0015;
      }
      frame = window.requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      renderer.dispose();
      dotGeometry.dispose();
      host.removeChild(renderer.domElement);
    };
  }, [autoRotate]);

  return (
    <div
      className={`relative h-full w-full ${className}`}
      style={{ maxWidth: size, maxHeight: size }}
    >
      <div
        ref={hostRef}
        className="h-full w-full"
        aria-label="Rotating dotted wireframe globe"
      />
      {showControlsHint ? (
        <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-white/60">
          Drag or scroll to explore
        </p>
      ) : null}
    </div>
  );
}

