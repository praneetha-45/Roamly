import React from "react";

function DestinationPreview({ previewImage }) {
  return (
    <div
      className="visual-preview-panel"
      style={{
        position: "relative",
        backgroundImage: `url(${previewImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRight: "1px solid var(--border-color)",
        overflow: "hidden"
      }}
    />
  );
}

export default DestinationPreview;
