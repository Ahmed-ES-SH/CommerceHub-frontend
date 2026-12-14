"use client";

import { useState, type DragEvent } from "react";

/** A type of our own, so a photo dropped on a text field types nothing into it. */
const DRAG_TYPE = "application/x-product-photo";

/*
  Dragging a photo to a new place with the browser's own drag and drop. A
  photo takes the place of the one it is dropped on.
*/
export function useProductPhotoDrag(onMove: (key: string, place: number) => void) {
  const [draggedKey, setDraggedKey] = useState<string | null>(null);
  const [targetKey, setTargetKey] = useState<string | null>(null);

  function end() {
    setDraggedKey(null);
    setTargetKey(null);
  }

  function tile(key: string, index: number) {
    return {
      dragged: draggedKey === key,
      target: targetKey === key && draggedKey !== key,
      handlers: {
        draggable: true,
        onDragStart: (event: DragEvent<HTMLElement>) => {
          event.dataTransfer.setData(DRAG_TYPE, key);
          event.dataTransfer.effectAllowed = "move";
          setDraggedKey(key);
        },
        onDragOver: (event: DragEvent<HTMLElement>) => {
          if (draggedKey === null) return;
          event.preventDefault();
          event.dataTransfer.dropEffect = "move";
          setTargetKey(key);
        },
        onDragLeave: (event: DragEvent<HTMLElement>) => {
          const into = event.relatedTarget;
          if (into instanceof Node && event.currentTarget.contains(into)) return;
          setTargetKey((current) => (current === key ? null : current));
        },
        onDrop: (event: DragEvent<HTMLElement>) => {
          if (draggedKey === null) return;
          event.preventDefault();
          onMove(draggedKey, index);
          end();
        },
        onDragEnd: end,
      },
    };
  }

  return { tile };
}

export type PhotoTileDrag = ReturnType<ReturnType<typeof useProductPhotoDrag>["tile"]>;
