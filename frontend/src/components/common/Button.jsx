
import React from "react";
import { Link } from "react-router-dom";
import "./Button.css";

const Button = ({
  children,
  variant = "primary",
  type = "button",
  to,
  onClick,
  className = "",
  disabled = false
}) => {

  const classes = `btn btn-${variant} ${className}`;

  // If a route is provided, render a Link
  if (to) {
    return (
      <Link
        to={to}
        className={classes}
        onClick={onClick}
        aria-disabled={disabled}
      >
        {children}
      </Link>
    );
  }

  // Otherwise render a normal button
  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
