import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Nav from "./Nav.jsx";
import Home from "../page/Home.jsx";
import Wallet from "../page/Wallet.jsx";
import Roadmap from "../page/Roadmap.jsx";
import About from "../page/About.jsx";
import Tokenomics from "../page/Tokenomics.jsx";
import Contact from "../page/Contact.jsx";
import GenerateWallet from "./components/GenerateWallet.jsx";
import Dashboard from "../page/Dashboard.jsx";
import "./App.css";

function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <BrowserRouter>
      {/* Navigation */}
      <Nav isMobile={isMobile} />
      
      {/* Pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/about" element= {<About />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/tokenomics" element={<Tokenomics />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/generate-wallet" element={<GenerateWallet />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


