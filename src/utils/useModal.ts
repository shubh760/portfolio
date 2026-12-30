import { useEffect, useRef } from 'react';
import type { PointerEvent } from 'react';

const isOutside = (event: PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
  const box = dialog.getBoundingClientRect();
  return (
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom
  );
};

/**
 * Keeps a native modal <dialog> in step with React state. Focus containment,
 * Escape and focus restoration all come from the browser. Pointer handlers
 * provide a light-dismiss fallback for browsers without `closedby`, requiring
 * both press and release outside so text-selection drags never dismiss.
 */
export function useModal(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedOutside = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const onPointerDown = (event: PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    pressedOutside.current = isOutside(event, event.currentTarget);
  };

  const onPointerUp = (event: PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    if (pressedOutside.current && isOutside(event, event.currentTarget)) {
      event.currentTarget.close();
    }
    pressedOutside.current = false;
  };

  return { ref, onPointerDown, onPointerUp };
}
