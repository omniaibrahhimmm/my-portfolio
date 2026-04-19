import React from "react";

export default function TitleSection({ title, highlight }) {
  return (
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
      {title} <span className="text-primary">{highlight}</span>
    </h2>
  );
}
