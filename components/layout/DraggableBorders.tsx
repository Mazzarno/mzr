"use client";

import type { DragControls } from "framer-motion";

export default function DraggableBorders({
  dragControls,
}: {
  dragControls: DragControls;
}) {
  const handlePointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    dragControls.start(e);
  };

  return (
    <>
      <div
        className="absolute w-full h-3 bottom-0 bg-neutral z-[999] link touch-none"
        onPointerDown={handlePointerDown}
      />
      <div
        className="absolute h-full w-3 right-0 bg-neutral z-[999] link touch-none"
        onPointerDown={handlePointerDown}
      />
      <div
        className="absolute h-full w-3 left-0 bg-neutral z-[999] link touch-none"
        onPointerDown={handlePointerDown}
      />
      <div
        className="absolute w-full h-3 top-0 bg-neutral z-[999] link touch-none"
        onPointerDown={handlePointerDown}
      />
    </>
  );
}
