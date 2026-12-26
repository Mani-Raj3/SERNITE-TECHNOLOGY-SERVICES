import { Code2 } from "lucide-react";
import React from "react";
import { FiCode } from "react-icons/fi";
import "./Logo.css";

const Logo = () => {
  return (
    <div className="logo">
      <div className="logo-icon">
        <Code2 />
      </div>

      <span>
        SERNITE
        <small>TECHNOLOGY SERVICES</small>
      </span>
    </div>
  );
};

export default Logo;
