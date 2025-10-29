import React from "react";

export default function Footer() {
  return (
    <footer
      className="text-center text-white py-3 mt-auto"
      style={{ background: "linear-gradient(90deg,#6610f2 0%, #007bff 100%)" }}
    >
      <div className="container">
        <small>© {new Date().getFullYear()} INFORMAX — Built with  RAZIB HASAN ❤️</small>
      </div>
    </footer>
  );
}
