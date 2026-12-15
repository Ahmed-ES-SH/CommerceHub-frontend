"use client";

import { useState, type DragEvent } from "react";

/*
  Moving things with the browser's own drag and drop: product photos and the
  sections of the landing page. The caller names its own drag type, so a
  photo dropped on a text field types nothing into it, and a section never
  drops onto a photo. Two shapes come out:
  - handle(key): an element you drag, such as the grip of a row.
  - dropZone(key, place): where it may land; a thing takes the place it is
    dropped on.
  - tile(key, place): both at once, for an element dragged and dropped on,
    like a photo.
*/

export type DragHandle = {
  draggable: true;
  onDragStart: (event: DragEvent<HTMLElement>) => void;
  onDragEnd: () => void;
};

export type DragDropZone = {
  onDragOver: (event: DragEvent<HTMLElement>) => void;
  onDragLeave: (event: DragEvent<HTMLElement>) => void;
  onDrop: (event: DragEvent<HTMLElement>) => void;
};

/** An element that is dragged and receives drops, with what it must show. */
export type DragTile = {
  handlers: DragHandle & DragDropZone;
  dragged: boolean;
  target: boolean;
};

export function useDragReorder<Key extends string>(
  dragType: string,
  onMove: (key: Key, place: number) => void,
) {
  const [dragged, setDragged] = useState<Key | null>(null);
  const [target, setTarget] = useState<Key | null>(null);

  function clear() {
    setDragged(null);
    setTarget(null);
  }

  function handle(key: Key): DragHandle {
    return {
      draggable: true,
      onDragStart: (event) => {
        event.dataTransfer.setData(dragType, key);
        event.dataTransfer.effectAllowed = "move";
        setDragged(key);
      },
      onDragEnd: clear,
    };
  }

  function dropZone(key: Key, place: number): DragDropZone {
    return {
      onDragOver: (event) => {
        if (dragged === null) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        setTarget(key);
      },
      onDragLeave: (event) => {
        const into = event.relatedTarget;
        if (into instanceof Node && event.currentTarget.contains(into)) return;
        setTarget((current) => (current === key ? null : current));
      },
      onDrop: (event) => {
        if (dragged === null) return;
        event.preventDefault();
        onMove(dragged, place);
        clear();
      },
    };
  }

  function tile(key: Key, place: number): DragTile {
    return {
      handlers: { ...handle(key), ...dropZone(key, place) },
      dragged: dragged === key,
      target: target === key && dragged !== key,
    };
  }

  return {
    handle,
    dropZone,
    tile,
    isDragged: (key: Key) => dragged === key,
    isTarget: (key: Key) => target === key && dragged !== key,
  };
}
