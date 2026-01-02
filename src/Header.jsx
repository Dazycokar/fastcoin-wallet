import React from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";
import bgVideo from "./assets/bg.mp4";

function Header() {
  const navigate = useNavigate();

  const handleGenerateWallet = () => {
    navigate("/generate-wallet");
  };

  return (
    <div className="header">
      {/* Background Video */}
      <video
        className="bg-video"
        src={bgVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="header-content">
        <div className="content-bg">
          <h1>CheetCoin Wallet</h1>
          <p>Secure • Fast • Decentralized</p>

          <button className="button" onClick={handleGenerateWallet}>
            Generate Wallet
          </button>
        </div>
      </div>
    </div>
  );
}

export default Header;

