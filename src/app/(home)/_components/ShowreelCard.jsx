"use client";

import { useEffect, useRef, useState } from "react";
import { XMarkIcon, ArrowsPointingOutIcon } from "@heroicons/react/24/solid";

const SCROLL_DISTANCE = 500; // longer scroll = slower minimize
const SMOOTHING = 0.1; // lower = slower, softer (try 0.04 to 0.1)

const MOBILE_BREAKPOINT = 640; // below this width, no video is shown

// FULL (big) state: centered card
const FULL_WIDTH_RATIO = 0.9; // 90% of screen width
const FULL_MAX_WIDTH = 1500; // never wider than this (px)
const FULL_MAX_HEIGHT_RATIO = 0.8; // never taller than 80% of screen height
const FULL_ASPECT = 16 / 10; // width / height of the big card

// MINIMIZED (small corner) state
const MIN_WIDTH = 450;

// No slow start: moves immediately, softens only at the end
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export default function ShowreelCard({ introvideo: video = "/videos/home/intro_video.mp4" }) {
  const [progress, setProgress] = useState(0);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [closed, setClosed] = useState(false);

  const targetRef = useRef(0); // where scroll says we should be
  const currentRef = useRef(0); // where the animation currently is
  const lockedRef = useRef(false); // true once fully minimized
  const rafRef = useRef(null);
  const tickRef = useRef(() => {});

  const startLoop = () => {
    if (!rafRef.current) rafRef.current = requestAnimationFrame(tickRef.current);
  };

  useEffect(() => {
    tickRef.current = () => {
      const diff = targetRef.current - currentRef.current;

      if (Math.abs(diff) < 0.001) {
        currentRef.current = targetRef.current;
        setProgress(currentRef.current);
        rafRef.current = null; // settled, stop the loop
        return;
      }

      currentRef.current += diff * SMOOTHING;
      setProgress(currentRef.current);
      rafRef.current = requestAnimationFrame(tickRef.current);
    };

    const onScroll = () => {
      const raw = Math.min(window.scrollY / SCROLL_DISTANCE, 1);

      // Once fully minimized, stay minimized even when scrolling back up
      if (raw >= 1) lockedRef.current = true;

      targetRef.current = lockedRef.current ? 1 : raw;
      startLoop();
    };

    const onResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };

    onResize();
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null; // lets the loop restart after Strict Mode
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Expand button: go back to the big state and scroll to the top
  const handleExpand = () => {
    lockedRef.current = false;
    targetRef.current = 0;
    window.scrollTo({ top: 0, behavior: "instant" });
    startLoop();
  };

  if (closed) return null;
  if (!viewport.width) return null; // wait until the screen size is known
  if (viewport.width < MOBILE_BREAKPOINT) return null; // no video on mobile

  const eased = easeOutCubic(progress);

  // Big state (centered)
  let fullWidth = Math.min(viewport.width * FULL_WIDTH_RATIO, FULL_MAX_WIDTH);
  let fullHeight = fullWidth / FULL_ASPECT;
  if (fullHeight > viewport.height * FULL_MAX_HEIGHT_RATIO) {
    fullHeight = viewport.height * FULL_MAX_HEIGHT_RATIO;
    fullWidth = fullHeight * FULL_ASPECT;
  }
  const fullLeft = (viewport.width - fullWidth) / 2;
  const fullBottom = (viewport.height - fullHeight) / 2;

  // Small state (16:9, bottom-left corner)
  const minWidth = MIN_WIDTH;
  const minHeight = minWidth * (9 / 16);
  const minLeft = 20;
  const minBottom = 20;

  // Blend between the two states
  const mix = (a, b) => a + (b - a) * eased;

  const isMinimized = eased >= 0.15;

  return (
    <div
      className="fixed z-[100] overflow-hidden bg-black shadow-2xl"
      style={{
        width: `${mix(fullWidth, minWidth)}px`,
        height: `${mix(fullHeight, minHeight)}px`,
        left: `${mix(fullLeft, minLeft)}px`,
        bottom: `${mix(fullBottom, minBottom)}px`,
        borderRadius: `${mix(24, 16)}px`,
        willChange: "width, height, left, bottom",
        pointerEvents: "auto",
      }}
    >
      <video src={video} autoPlay muted loop playsInline className="h-full w-full object-cover" />

      <div className="absolute right-2 top-2 z-10 flex gap-1.5">
        {/* Expand button: only on the minimized card */}
        {isMinimized && (
          <button
            type="button"
            onClick={handleExpand}
            aria-label="Enlarge video"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
          >
            <ArrowsPointingOutIcon className="h-4 w-4" />
          </button>
        )}

        {/* Close button: always visible */}
        <button
          type="button"
          onClick={() => setClosed(true)}
          aria-label="Close video"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
        >
          <XMarkIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
