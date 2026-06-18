import React, { useState, useEffect } from "react";

function DestinationPreview({ previewImage }) {
  const [displayImage, setDisplayImage] = useState(previewImage);
  const [prevImage, setPrevImage] = useState(previewImage);

  useEffect(() => {
    if (previewImage !== displayImage) {
      setPrevImage(displayImage);
      setDisplayImage(previewImage);
    }
  }, [previewImage, displayImage]);

  return (
    <div
      className="visual-preview-panel"
      style={{
        position: "relative",
        borderRight: "1px solid var(--border-color)",
        overflow: "hidden",
        backgroundColor: "#0b0f19", // Curated dark theme background to avoid any white flash
        minHeight: "100%",
        width: "100%"
      }}
    >
      {/* Background Layer: displays the previous image statically */}
      {prevImage && (
        <div
          key={`prev_${prevImage}`}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${prevImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 1
          }}
        />
      )}

      {/* Foreground Layer: crossfades the active image smoothly */}
      {displayImage && (
        <div
          key={`curr_${displayImage}`}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${displayImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            animation: "imageCrossFade 0.8s ease-in-out forwards"
          }}
        />
      )}

      <style>{`
        @keyframes imageCrossFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default DestinationPreview;
