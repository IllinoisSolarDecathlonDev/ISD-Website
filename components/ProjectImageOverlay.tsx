"use client";

import { useId, useState, type ReactNode } from "react";

type ProjectImageOverlayProps = {
  imageSrc: string;
  imageAlt: string;
  /** Content of the glass card laid over the image (usually a .project-glass-content block). */
  children: ReactNode;
  /** Which side of the image the card overlaps on wide screens. The toggle sits on the other side. */
  cardSide?: "left" | "right";
  /**
   * CSS object-position for the image while the card is showing. It only matters when the
   * card is taller than the image (narrow screens or zoomed in) and the image has to be cropped.
   */
  imagePosition?: string;
  className?: string;
};

/**
 * Full-width image with a glass text card overlapping it at every screen width.
 * A toggle fades the card away so the whole image can be seen uncropped.
 */
export function ProjectImageOverlay({
  imageSrc,
  imageAlt,
  children,
  cardSide = "right",
  imagePosition = "center",
  className = "",
}: ProjectImageOverlayProps) {
  const [revealed, setRevealed] = useState(false);
  const cardId = useId();

  return (
    <div
      className={`project-image-overlay project-image-overlay-card-${cardSide}${revealed ? " is-revealed" : ""} ${className}`.trim()}
    >
      <img
        src={imageSrc}
        alt={imageAlt}
        className="project-image-overlay-img"
        style={{ objectPosition: imagePosition }}
      />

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
