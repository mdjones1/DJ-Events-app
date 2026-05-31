"use client";

import Image from "next/image";
import { Great_Vibes } from "next/font/google";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

export default function GalleryPage() {
  const images = [
    "/baby-shower.jpeg",
    "/wife-of-the-party.jpeg",
    "/birthday-13.jpeg",
    "/pink-ring.jpeg",
  ];

  return (
    <main className="gallery-page">
      <h1 className={`${greatVibes.className} gallery-title`}>
        D&J Events Gallery
      </h1>

      <h2 className={`${greatVibes.className} gallery-subtitle`}>
        Browse some of our recent event styling
      </h2>

      <div className="gallery-grid">
        {images.map((image, index) => (
          <div
            className="gallery-card relative aspect-square overflow-hidden rounded-[22px]"
            key={index}
          >
            <Image
              src={image}
              alt="D&J Events setup"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <style jsx>{`
        .gallery-page {
          min-height: 100vh;
          background: linear-gradient(to bottom, #111, #222);
          color: white;
          padding: 40px;
        }

        .gallery-title {
          text-align: center;
          font-size: 3rem;
          margin-bottom: 8px;
          text-shadow:
            0 0 8px rgba(255, 215, 120, 0.45),
            0 0 18px rgba(255, 215, 120, 0.25);
        }

        .gallery-subtitle {
          text-align: center;
          font-size: 2rem;
          margin: 0 auto 40px auto;
          width: fit-content;
          overflow: hidden;
          white-space: nowrap;
          border-right: 2px solid rgba(255,255,255,0.8);
          text-shadow:
            0 0 8px rgba(255, 215, 120, 0.45),
            0 0 18px rgba(255, 215, 120, 0.25);
          animation:
            typing 3.5s steps(45, end) forwards,
            blink 0.8s infinite;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 18px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .gallery-card {
          border: 1px solid rgb(250, 204, 21);
          box-shadow:
            0 0 10px rgba(255, 215, 120, 0.35),
            0 0 20px rgba(255, 215, 120, 0.2);
          transition: all 0.3s ease;
        }

        .gallery-card:hover {
          transform: scale(1.05);
          box-shadow:
            0 0 20px rgba(255, 215, 120, 0.55),
            0 0 35px rgba(255, 215, 120, 0.35);
        }

        @keyframes typing {
          from {
            max-width: 0;
          }

          to {
            max-width: 100%;
          }
        }

        @keyframes blink {
          50% {
            border-color: transparent;
          }
        }
      `}</style>
    </main>
  );
}