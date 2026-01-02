import React from "react";
import { Link } from "react-router-dom";
import "./Nav.css";
import logo from "./assets/logo.png";

function Nav() {
  return (
    <nav className="nav">
       <div className="nav-left">
        <img src={logo} alt="cheetcoin Logo" className="nav-logo" />
        <span className="nav-title">CheetCoin</span>
      </div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/tokenomics">Tokenomics</Link></li>
        <li><Link to="/roadmap">Roadmap</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <Link to="/wallet" className="button">
        Wallet
      </Link>
    </nav>
  );
}

export default Nav;