"use client";

import { useState } from "react";
import { ProjectHero } from "@/components/ProjectHero";

// TODO: swap these in for your real photos once you upload them.
// Just drop the files into /public/images/projects/beacon-house/
// and update the src + caption below. Order = carousel order.
const GALLERY_IMAGES = [
  {
    src: "/images/homes/beacon-house.jpg",
    alt: "Completed BEACON Home exterior in Rantoul, Illinois",
    caption: "BEACON Home",
  },
  {
    src: "/images/vision-carousel/beacon-team.jpg",
    alt: "ISD team and partners in front of the BEACON Home sign and the finished house",
    caption: "BEACON Home",
  },
  {
    src: "/images/projects/beacon-house/beacon-solar-roof.jpg",
    alt: "Solar panels on the BEACON Home's black metal roof",
    caption: "BEACON Home",
  },
  {
    src: "/images/projects/beacon-house/beacon-family-welcome.jpg",
    alt: "ISD team member welcoming a family into the BEACON Home",
    caption: "BEACON Home",
  },
  {
    src: "/images/projects/beacon-house/beacon-kitchen-tour.jpg",
    alt: "Students touring the BEACON Home kitchen",
    caption: "BEACON Home",
  },
  {
    src: "/images/projects/beacon-house/beacon-heat-pump-tour.jpg",
    alt: "Team members by the BEACON Home's heat pump and electrical equipment",
    caption: "BEACON Home",
  },
  {
    src: "/images/projects/beacon-house/beacon-sign-in.jpg",
    alt: "Visitor signing in at the BEACON Home event",
    caption: "BEACON Home",
  },
  {
    src: "/images/projects/beacon-house/ISD%20Beacon%20Home%20Event%20-%20821.jpg",
    alt: "BEACON Home team in hard hats in front of the project sign",
    caption: "BEACON Home",
  },
  {
    src: "/images/projects/beacon-house/ISD%20Beacon%20Home%20Event%20-%20764.jpg",
    alt: "BEACON Home event photo",
    caption: "BEACON Home",
  },
  {
    src: "/images/projects/beacon-house/ISD%20Beacon%20Home%20Event%20-%20773.jpg",
    alt: "BEACON Home event photo",
    caption: "BEACON Home",
  },
  {
    src: "/images/projects/beacon-house/ISD%20Beacon%20Home%20Event%20-%20776.jpg",
    alt: "BEACON Home event photo",
    caption: "BEACON Home",
  },
  {
    src: "/images/projects/beacon-house/ISD%20Beacon%20Home%20Event%20-%20784.jpg",
    alt: "BEACON Home event photo",
    caption: "BEACON Home",
  },
  {
    src: "/images/projects/beacon-house/ISD%20Beacon%20Home%20Event%20-%20790.jpg",
    alt: "BEACON Home event photo",
    caption: "BEACON Home",
  },
  {
    src: "/images/projects/beacon-house/ISD%20Beacon%20Home%20Event%20-%20805.jpg",
    alt: "BEACON Home event photo",
    caption: "BEACON Home",
  },
  {
    src: "/images/projects/beacon-house/ISD%20Beacon%20Home%20Event%20-%20837.jpg",
    alt: "BEACON Home event photo",
    caption: "BEACON Home",
  },
];

function BeaconGallery() {
  const [index, setIndex] = useState(0);

  const goTo = (i: number) => {
    const next = (i + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    setIndex(next);
  };

  const current = GALLERY_IMAGES[index];

  return (
    <div className="project-carousel">
      <div className="project-carousel-frame">
        <button
          type="button"
          className="project-carousel-arrow project-carousel-arrow-left"
          onClick={() => goTo(index - 1)}
          aria-label="Previous photo"
        >
          &#8249;
        </button>

        <div className="project-carousel-image-wrapper">
          <img
            key={current.src}
            src={current.src}
            alt={current.alt}
            className="project-carousel-image"
          />
        </div>

        <button
          type="button"
          className="project-carousel-arrow project-carousel-arrow-right"
          onClick={() => goTo(index + 1)}
          aria-label="Next photo"
        >
          &#8250;
        </button>
      </div>

      <span className="project-glass-image-caption">{current.caption}</span>

      <div className="project-carousel-dots">
        {GALLERY_IMAGES.map((img, i) => (
          <button
            key={img.src}
            type="button"
            className={
              "project-carousel-dot" +
              (i === index ? " project-carousel-dot-active" : "")
            }
            onClick={() => goTo(i)}
            aria-label={`Go to photo ${i + 1}`}
          />
        ))}
      </div>

      <style jsx>{`
        .project-carousel {
          width: 100%;
          max-width: 900px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .project-carousel-frame {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }
        .project-carousel-image-wrapper {
          flex: 1;
          border-radius: 1.25rem;
          overflow: hidden;
          box-shadow: 0 12px 40px rgba(15, 23, 42, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.6);
          aspect-ratio: 3 / 2;
        }
        .project-carousel-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: project-carousel-fade 0.3s ease;
        }
        @keyframes project-carousel-fade {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .project-carousel-arrow {
          flex-shrink: 0;
          width: 3rem;
          height: 3rem;
          border-radius: 999px;
          border: none;
          background: rgba(15, 23, 42, 0.06);
          color: var(--text-primary, #0f172a);
          font-size: 1.5rem;
          line-height: 1;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .project-carousel-arrow:hover {
          background: rgba(15, 23, 42, 0.12);
          transform: translateY(-1px);
        }
        .project-carousel-dots {
          display: flex;
          gap: 0.5rem;
          margin-top: 1rem;
        }
        .project-carousel-dot {
          width: 0.55rem;
          height: 0.55rem;
          border-radius: 999px;
          border: none;
          background: rgba(0, 0, 0, 0.15);
          cursor: pointer;
          padding: 0;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .project-carousel-dot-active {
          background: #059669;
          transform: scale(1.2);
        }

        @media (max-width: 640px) {
          .project-carousel-frame {
            gap: 0.5rem;
          }
          .project-carousel-arrow {
            width: 2.25rem;
            height: 2.25rem;
            font-size: 1.15rem;
          }
        }
      `}</style>
    </div>
  );
}

// YouTube Short: youtube.com/shorts/CAVsTQdOq7Y
const VIDEO_ID = "CAVsTQdOq7Y";
// Cover shown before the video is played. Swap the src to change it;
// a vertical photo fits best. position picks which part stays in frame.
const VIDEO_COVER = {
  src: "/images/projects/beacon-house/beacon-video-cover.jpg",
  position: "center",
};

/**
 * Vertical (9:16) video with our own cover image. YouTube's player only loads
 * once the visitor presses play, then starts right away.
 */
function BeaconVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="beacon-video-frame">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0&autoplay=1&playsinline=1`}
          title="BEACON Home video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="beacon-video-cover"
          onClick={() => setPlaying(true)}
          aria-label="Play the BEACON Home video"
        >
          <img
            src={VIDEO_COVER.src}
            alt=""
            style={{ objectPosition: VIDEO_COVER.position }}
          />
          <span className="beacon-video-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </span>
          <span className="beacon-video-label">Watch the video</span>
        </button>
      )}

      <style jsx>{`
        .beacon-video-frame {
          position: sticky;
          top: 6rem;
          aspect-ratio: 9 / 16;
          border-radius: 1.25rem;
          overflow: hidden;
          background: #000;
          box-shadow: 0 12px 40px rgba(15, 23, 42, 0.12);
        }
        .beacon-video-frame iframe,
        .beacon-video-cover {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: 0;
        }
        .beacon-video-cover {
          padding: 0;
          cursor: pointer;
          background: #000;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          gap: 0.75rem;
          padding-bottom: 2rem;
        }
        .beacon-video-cover img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .beacon-video-cover::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0) 55%,
            rgba(0, 0, 0, 0.65) 100%
          );
        }
        .beacon-video-play,
        .beacon-video-label {
          position: relative;
          z-index: 1;
        }
        .beacon-video-play {
          width: 4.25rem;
          height: 4.25rem;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.92);
          color: var(--accent-orange, #e84a27);
          display: grid;
          place-items: center;
          padding-left: 0.2rem;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
          transition: transform 0.2s ease;
        }
        .beacon-video-label {
          color: #fff;
          font-weight: 600;
          font-size: 0.95rem;
          text-shadow: 0 1px 6px rgba(0, 0, 0, 0.6);
        }
        .beacon-video-cover:hover img {
          transform: scale(1.03);
        }
        .beacon-video-cover:hover .beacon-video-play,
        .beacon-video-cover:focus-visible .beacon-video-play {
          transform: scale(1.08);
        }
        .beacon-video-cover:focus-visible {
          outline: 3px solid var(--accent-orange, #e84a27);
          outline-offset: -3px;
        }
        @media (max-width: 899px) {
          .beacon-video-frame {
            position: relative;
            top: auto;
            width: 100%;
            max-width: 340px;
            margin: 0 auto;
          }
        }
      `}</style>
    </div>
  );
}

export default function BeaconHousePage() {
  return (
    <div className="project-futuristic-page">
      {/* Hero Section */}
      <ProjectHero
        title="BEACON Home"
        lead="Building Energy-Efficient Affordable Community-Oriented Neighborhoods. A completed initiative bringing direct community implementation to Rantoul, Illinois."
        imageSrc="/images/homes/beacon-house.jpg"
        imageAlt="Completed BEACON Home exterior in Rantoul, Illinois"
        status={{ label: "Completed 2026", variant: "completed" }}
        stats={["1,700+ sq ft", "All-Electric"]}
      />

      {/* Main Content */}
      <div className="project-futuristic-main">
        {/* Community & Mission + Development & Construction, with the vertical video beside them */}
        <section className="project-glass-section">
          <div className="beacon-intro-grid">
            <div className="beacon-intro-text">
              <div className="project-glass-card project-glass-card-large">
                <div className="project-glass-content">
                  <h2 className="project-glass-title">A New Direction for Community Impact</h2>
                  <p className="project-glass-body">
                    BEACON Home (Building Energy-Efficient Affordable Community-Oriented Neighborhoods) represents the latest housing initiative by Illinois Solar Decathlon following the indefinite cancellation of the Solar Decathlon Build Challenge.
                  </p>
                  <p className="project-glass-body">
                    In response, ISD redirected its focus toward direct community implementation in partnership with the Village of Rantoul and Habitat for Humanity, marking a transition toward sustained, place-based housing development beyond national competition cycles.
                  </p>
                </div>
              </div>

              <div className="project-glass-card project-glass-card-large">
                <div className="project-glass-content">
                  <h2 className="project-glass-title">Development & Construction</h2>
                  <p className="project-glass-body">
                    The 1,700+ square-foot, three-bedroom, two-bath, all-electric residence has been completed in Rantoul, Illinois.
                  </p>
                  <p className="project-glass-body">
                    Construction began in early 2026 in coordination with Broeren-Russo Builders serving as the general contractor. The project was organized across specialized subteams responsible for architecture, photovoltaic and electrical systems, HVAC, water systems, site development, construction management, and lighting/appliances/home automation.
                  </p>
                </div>
              </div>
            </div>

            <BeaconVideo />
          </div>
        </section>

        {/* Photo Gallery */}
        <section className="project-glass-section">
          <div className="beacon-gallery-section">
            <h2 className="project-glass-title beacon-gallery-title">Photo Gallery</h2>
            <BeaconGallery />
          </div>
        </section>

        {/* Performance & Impact */}
        <section className="project-glass-section">
          <div className="project-glass-card project-glass-card-large">
            <div className="project-glass-content">
              <h2 className="project-glass-title">Performance & Livability</h2>
              <p className="project-glass-body">
                The design prioritizes durability, resilience, integrated building performance, indoor environmental quality, and occupant comfort. A specialized performance dashboard enables residents to monitor their energy production and consumption in real time.
              </p>
            </div>
          </div>
          <div className="beacon-dashboard-figure">
            <img
              src="/images/projects/beacon-house/beacon6.png"
              alt="Performance Dashboard Preview for BEACON Home"
              className="beacon-dashboard-image"
            />
            <span className="project-glass-image-caption">Performance Dashboard</span>
          </div>
        </section>

        {/* Future Legacy */}
        <section className="project-glass-section">
          <div className="project-glass-card project-glass-card-accent">
            <div className="project-glass-content">
              <h2 className="project-glass-title">Habitat for Humanity Donation</h2>
              <p className="project-glass-body">
                BEACON Home has been donated to a local family through Habitat for Humanity. This reinforces our ongoing commitment to ensuring that cutting-edge, sustainable housing models remain accessible to the broader community.
              </p>
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        .beacon-intro-grid {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 2rem;
          align-items: start;
        }
        .beacon-intro-text {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        @media (max-width: 899px) {
          .beacon-intro-grid {
            grid-template-columns: 1fr;
          }
        }
        .beacon-gallery-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          width: 100%;
        }
        .beacon-gallery-title {
          text-align: center;
        }
        .beacon-dashboard-figure {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-top: 1.5rem;
        }
        .beacon-dashboard-image {
          width: 100%;
          max-width: 540px;
          height: auto;
          border-radius: 1rem;
          box-shadow: 0 4px 28px 0 #0001;
          margin-bottom: 0.5rem;
        }
      `}</style>
    </div>
  );
}
