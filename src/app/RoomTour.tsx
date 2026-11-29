
"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { X } from "lucide-react";

declare global {
  interface Window {
    pannellum?: {
      viewer: (id: string, config: object) => {
        destroy: () => void;
      };
    };
  }
}

export default function RoomTour({
  property,
  onClose,
}: {
  property: string;
  onClose: () => void;
}) {
  const viewerRef = useRef<{ destroy: () => void } | null>(null);

  const initializeTour = () => {
    if (!window.pannellum || viewerRef.current) return;

    viewerRef.current = window.pannellum.viewer("aasha-panorama", {
      type: "equirectangular",
      panorama:
        "https://pannellum.org/images/alma.jpg",
      autoLoad: true,
      showControls: true,
      compass: false,
      hfov: 100,
    });
  };

  useEffect(() => {
    return () => {
      viewerRef.current?.destroy();
      viewerRef.current = null;
    };
  }, []);

  return (
    <div className="tour-backdrop">
      <Script
        src="https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js"
        strategy="afterInteractive"
        onLoad={initializeTour}
      />

      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css"
      />

      <div className="tour-modal">
        <div className="tour-header">
          <div>
            <p>360° VIRTUAL EXPERIENCE</p>
            <h2>{property}</h2>
          </div>

          <button onClick={onClose} aria-label="Close tour">
            <X />
          </button>
        </div>

        <div id="aasha-panorama" className="tour-viewer" />

        <div className="tour-footer">
          <span>Drag to explore · Scroll to zoom</span>
          <button onClick={onClose}>CLOSE TOUR</button>
        </div>
      </div>
    </div>
  );
}
