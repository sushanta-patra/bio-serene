"use client";

export default function TiltFrame({ children, className }) {
  const trackPointer = (event) => {
    if (event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const x = Math.max(-0.5, Math.min(0.5, (event.clientX - bounds.left) / bounds.width - 0.5));
    const y = Math.max(-0.5, Math.min(0.5, (event.clientY - bounds.top) / bounds.height - 0.5));
    event.currentTarget.style.setProperty("--frame-tilt-x", `${-y * 7}deg`);
    event.currentTarget.style.setProperty("--frame-tilt-y", `${x * 7}deg`);
  };

  const resetTilt = (event) => {
    event.currentTarget.style.setProperty("--frame-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--frame-tilt-y", "0deg");
  };

  return (
    <div
      className={className}
      onPointerMove={trackPointer}
      onPointerLeave={resetTilt}
    >
      {children}
    </div>
  );
}
