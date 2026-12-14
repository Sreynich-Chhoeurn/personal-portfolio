import { useEffect, useRef } from "react";

const interactiveSelector = [
  "a",
  "button",
  "[role='button']",
  "[role='tab']",
  "input[type='checkbox']",
  "input[type='radio']",
  "select",
].join(",");

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    let frameId: number | undefined;
    let position = { x: -100, y: -100 };

    const renderPosition = () => {
      dot.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
      ring.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
      frameId = undefined;
    };

    const moveCursor = (event: PointerEvent) => {
      position = { x: event.clientX, y: event.clientY };
      if (frameId === undefined) {
        frameId = window.requestAnimationFrame(renderPosition);
      }
    };

    const setInteractiveState = (event: PointerEvent) => {
      const target = event.target as Element | null;
      ring.classList.toggle(
        "is-interactive",
        Boolean(target?.closest(interactiveSelector)),
      );
    };

    const setPressedState = () => ring.classList.add("is-pressed");
    const clearPressedState = () => ring.classList.remove("is-pressed");

    document.documentElement.classList.add("has-custom-cursor");
    window.addEventListener("pointermove", moveCursor, { passive: true });
    document.addEventListener("pointerover", setInteractiveState);
    window.addEventListener("pointerdown", setPressedState, { passive: true });
    window.addEventListener("pointerup", clearPressedState, { passive: true });

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("pointerover", setInteractiveState);
      window.removeEventListener("pointerdown", setPressedState);
      window.removeEventListener("pointerup", clearPressedState);
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="portfolio-custom-cursor" aria-hidden="true">
      <div className="portfolio-cursor-ring" ref={ringRef} />
      <div className="portfolio-cursor-dot" ref={dotRef} />
    </div>
  );
}
