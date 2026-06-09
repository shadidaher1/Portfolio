"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Scroll drives the camera across the system; pointer adds a small parallax.
// On-demand: we invalidate while powering on, while the camera is settling, and
// briefly after each scroll/pointer event — then the loop goes quiet.
export function CameraRig({ reduced }: { reduced: boolean }) {
  const { camera, invalidate, clock } = useThree();
  const scroll = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const lastActivity = useRef(0);
  const target = useRef(new THREE.Vector3());

  useEffect(() => {
    if (reduced) {
      camera.position.set(2.4, 1.2, 16);
      camera.lookAt(0, 0, 0);
      invalidate();
      return;
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scroll.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      lastActivity.current = clock.elapsedTime;
      invalidate();
    };
    const onPointer = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
      lastActivity.current = clock.elapsedTime;
      invalidate();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [reduced, camera, invalidate, clock]);

  useFrame(({ clock }) => {
    if (reduced) return;
    const p = scroll.current;
    const camX = (p - 0.5) * 9 + pointer.current.x * 1.1;
    const camY = 1.2 - pointer.current.y * 0.7 + Math.sin(p * Math.PI) * 0.5;
    const camZ = 17.5 - p * 3.5;
    target.current.set(camX, camY, camZ);
    camera.position.lerp(target.current, 0.08);
    camera.lookAt((p - 0.5) * 9, 0, 0);

    const settled = camera.position.distanceToSquared(target.current) < 1e-4;
    const recentlyActive = clock.elapsedTime - lastActivity.current < 0.4;
    const poweringOn = clock.elapsedTime < 2.2;
    if (!settled || recentlyActive || poweringOn) invalidate();
  });

  return null;
}
