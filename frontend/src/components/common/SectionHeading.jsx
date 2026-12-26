import React from "react";
import "./SectionHeading.css";

const SectionHeading = ({
  subtitle,
  title,
  description,
  centered = true
}) => {
  return (
    <div
      className={`section-heading ${
        centered ? "centered" : ""
      }`}
    >
      {subtitle && (
        <span className="section-subtitle">
          {subtitle}
        </span>
      )}

      <h2>{title}</h2>

      {description && (
        <p>{description}</p>
      )}
    </div>
  );
};

export default SectionHeading;