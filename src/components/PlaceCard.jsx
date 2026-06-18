function PlaceCard({ image }) {
  return (
    <div
      style={{
        width: "260px",
        height: "170px",
        borderRadius: "20px",
        overflow: "hidden",
        background: "rgba(255,255,255,0.15)",
        backdropFilter: "blur(15px)",
        border: "1px solid rgba(255,255,255,0.2)",
      }}
    >
      <img
        src={image}
        alt=""
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: "0.85",
        }}
      />
    </div>
  );
}

export default PlaceCard;