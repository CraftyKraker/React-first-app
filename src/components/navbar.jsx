import "./navbar.css";
import { useState, useEffect } from "react";

export default function Navbar({ setOpen , setPage }) {
  const [width, setWidth] = useState(window.innerWidth < 900);

  const handleResize = () => {
    setWidth(window.innerWidth < 900);
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-title">Blank Space</div>
      <div
        className="navbar-links"
        style={{
          display: width ? "none" : "flex",
          visibility: width ? "hidden" : "visible",
        }}
      >
        <a href="#" className="navbar-link" onClick={() => {setOpen(false) ; setPage("home")}}>
          Home
        </a>
        <a href="#" className="navbar-link" onClick={() => {setOpen(false) ; setPage("about")}}>
          About
        </a>
        <a href="#" className="navbar-link" onClick={() => {setOpen(false) ; setPage("contact")}}>
          Contact
        </a>
        <a href="#" className="navbar-link" onClick={() => {setOpen(false) ; setPage("blog")}}>
          Blog
        </a>
        <a href="#" className="navbar-link" onClick={() => {setOpen(false) ; setPage("careers")}}>
          Careers
        </a>
      </div>
      <i
        className="fas fa-bars"
        id="navbar-icon"
        style={{
          opacity: width ? 1 : 0,
          pointerEvents: width ? "auto" : "none",
        }}
        onClick={() => setOpen(true)}
      ></i>
    </header>
  );
}
