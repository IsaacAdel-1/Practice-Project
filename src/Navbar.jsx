import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { FaBars } from "react-icons/fa";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
const Navbar = () => {
  const [hover, setHover] = useState(false);

  const setHoverFunction = () => {
    setHover(true);
    console.log(hover);
  };
  const setHoverFunctionOut = () => {
    setHover(false);
    console.log(hover);
  };

  // useEffect(() => {
  //   document.querySelector(".DropdowN").classList.toggle("show");
  // }, [hover]);

  const handleList = () => {
    document.querySelector(".Navbar_links").classList.toggle("show");
  };
  return (
    <nav className="d-block">
    <div className="Navbar_i ">
      <div className="nav-header">

            <Link className="Navbar_logo ">SHOP<span className="halflogo">PAKK</span></Link>
            <button className="nav-toggle" onClick={handleList}>
            <FaBars />
            </button>
            
      </div>

      <ul className="Navbar_links ">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li
          className="item-down"
          onMouseEnter={setHoverFunction}
          onMouseLeave={setHoverFunctionOut}
        >
          <a href="#services">Services</a>
          <ul className={hover ? "DropdowN show":"DropdowN" }>
            <li className="D-item">
              <Link to="/books">Books</Link>
            </li>
            <li className="D-item">
              <Link to="/Avaris">Video Editing</Link>
            </li>
            <li className="D-item">
              <Link href="#services">Desktop Apps</Link>
            </li>
            <li className="D-item">
              <Link href="#services">Embedded System</Link>
            </li>
            <li className="D-item">
              <Link href="#services">Cyper Secuirity</Link>
            </li>
          </ul>
        </li>
        <li>
          <Link href="#contact">Contact</Link>
        </li>
        <li>
          <Link href="#blog">Blog</Link>
        </li>
      </ul>
    </div>
    </nav>
  );
};

export default Navbar;
