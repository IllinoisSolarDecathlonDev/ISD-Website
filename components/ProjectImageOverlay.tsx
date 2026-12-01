"use client";

import { useId, useState, type ReactNode } from "react";

type ProjectImageOverlayProps = {
  imageSrc: string;
  imageAlt: string;
  /** Content of the glass card laid over the image (usually a .project-glass-content block). */
  children: ReactNode;
  /** Which side of the image the card overlaps on wide screens. The toggle sits on the other side. */
  cardSide?: "left" | "right";
  className?: string;
};

/**
 * Full-width image with a glass text card overlapping it on wide screens.
 * A toggle fades the card away so the whole image can be seen.
 * Below 1200px the card stacks under the image and the toggle is hidden.
 */
export function ProjectImageOverlay({
  imageSrc,
  imageAlt,
  children,
  cardSide = "right",
  className = "",
}: ProjectImageOverlayProps) {
  const [revealed, setRevealed] = useState(false);
  const cardId = useId();

  return (
    <div
      className={`project-image-overlay project-image-overlay-card-${cardSide}${revealed ? " is-revealed" : ""} ${className}`.trim()}
    >
      <img src={imageSrc} alt={imageAlt} className="project-image-overlay-img" />

      <button
        type="button"
        className="project-image-overlay-toggle"
        aria-pressed={revealed}
        aria-controls={cardId}
        onClick={() => setRevealed((prev) => !prev)}
      >
        {revealed ? "Show text" : "Show full image"}
      </button>

      <div id={cardId} className="project-glass-card project-image-overlay-card">
        {children}
      </div>
    </div>
  );
}
