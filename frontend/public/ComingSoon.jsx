import React from "react";
import { Link, useLocation } from "react-router-dom";

const ComingSoon = () => {
  const location = useLocation();

  return (
    <section className="section section-light">
      <div className="container" style={{ textAlign: "center" }}>

        <h1>Page Under Development</h1>

        <p className="text-secondary">
          We are working on this Sernite page.
        </p>

        <p>
          Requested route: {location.pathname}
        </p>

        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>

      </div>
    </section>
  );
};

export default ComingSoon;