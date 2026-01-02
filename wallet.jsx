import { useState } from "react";
import * as StellarSdk from "stellar-sdk";

function Wallet() {
  const [publicKey, setPublicKey] = useState("");
  const [secretKey, setSecretKey] = useState("");

  const generateWallet = () => {
    const pair = StellarSdk.Keypair.random();
    setPublicKey(pair.publicKey());
    setSecretKey(pair.secret());
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>Generate FastCoin Wallet</h2>
      <button
        onClick={generateWallet}
        style={{ padding: "10px 20px", marginBottom: "20px" }}
      >
        Generate Wallet
      </button>

      {publicKey && secretKey && (
        <div>
          <p>
            <strong>Public Key:</strong> {publicKey}{" "}
            <button onClick={() => copyToClipboard(publicKey)}>Copy</button>
          </p>
          <p>
            <strong>Secret Key:</strong> {secretKey}{" "}
            <button onClick={() => copyToClipboard(secretKey)}>Copy</button>
          </p>
        </div>
      )}

      <p style={{ fontSize: "12px", color: "gray", marginTop: "20px" }}>
        ⚠️ Keep your secret key safe! Anyone with it can access your funds.
      </p>
    </div>
  );
}

export default Wallet;
