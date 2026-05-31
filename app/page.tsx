"use client";

import { Great_Vibes } from "next/font/google";
import Link from "next/link";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});



export default function Home() {
  return (
    <main
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative overflow-hidden"
      style={{ backgroundImage: "url('/hero.PNG')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/45"></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">

        {/* Logo Circle */}
        <div
          className="w-40 h-40 md:w-52 md:h-52 rounded-full mb-12 mt-10 flex items-center justify-center"
          style={{
            background: "white",
            boxShadow:
              "0 0 18px rgba(255,215,120,0.35), 0 0 40px rgba(255,215,120,0.2)",
          }}
        >
          <img
            src="/logo.png"
            alt="D&J Events Logo"
            className="w-[82%] h-[82%] object-contain rounded-full"
          />
        </div>

        {/* Luxury Text */}
        <h1 className={`${greatVibes.className} typewriter text-white text-2xl md:text-5xl mb-10`}>
          Luxury event styling for unforgettable celebrations
        </h1>

        {/* Button */}
        <button className="script-btn bg-black/60 border border-yellow-400 text-white px-12 py-4 rounded-full text-2xl">
          View Packages
        </button>
        <Link href="/gallery">
  <button className="script-btn bg-black/60 border border-yellow-400 text-white px-12 py-4 rounded-full text-2xl mt-4">
    View Gallery
  </button>
</Link>
      </div>

      <style jsx global>{`
       

        .typewriter {
          font-family: 'Great Vibes', cursive;

          overflow: hidden;
          white-space: nowrap;

          border-right: 2px solid rgba(255,255,255,0.8);

          width: 0;

          text-shadow:
            0 0 8px rgba(255,215,120,0.45),
            0 0 18px rgba(255,215,120,0.25);

          animation:
            typing 4s steps(55, end) forwards,
            blink 0.8s infinite;
        }

        .script-btn {
          font-family: 'Great Vibes', cursive;

          background: rgba(0,0,0,0.35);
          backdrop-filter: blur(6px);

          box-shadow:
            0 0 10px rgba(255,215,120,0.35),
            0 0 20px rgba(255,215,120,0.2);

          transition: all 0.3s ease;
        }

        .script-btn:hover {
          transform: scale(1.05);

          box-shadow:
            0 0 20px rgba(255,215,120,0.55),
            0 0 35px rgba(255,215,120,0.35);
        }

        @keyframes typing {
          from {
            width: 0;
          }

          to {
            width: 100%;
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