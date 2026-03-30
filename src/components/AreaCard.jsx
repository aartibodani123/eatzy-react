import React from "react";

export default function AreaCard({
  area,
  image,
  onClick,
}) {
  return (
    <div className="card" onClick={onClick}>
      <div
        className="card-image"
        style={{
          backgroundImage: `url(${image})`,
        }}
      />

      <div className="card-content">
        <h3>{area}</h3>
        <span className="restaurant-count">
          Explore Restaurants
        </span>
      </div>
    </div>
  );
}