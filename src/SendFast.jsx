import { useState, useEffect } from "react";
import "./sendFast.css"


function SendFast() {
  const [destination, setDestination] = useState("");
  const [amount, setAmount] = useState("");
  const [transactionHash, setTransactionHash] = useState("");
  const [error, setError] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [toast, setToast] = useState({ message: "", type: "" }); // success | error

  const SendFast = async () => {
    setError("");
    setTransactionHash("");

    if (!secretKey || !destination || !amount) {
      setToast({ message: "Please fill in all fields", type: "error" });
      return;
    }

    try {
      const res = await fetch("http://localhost:4000/api/transfer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          senderSecret: secretKey,
          destination,
          amount,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setToast({ message: data.error || "Transfer failed", type: "error" });
        return;
      }

      setTransactionHash(data.hash);
      setToast({
        message: `Fast transfer successful! Tx Hash: ${data.hash}`,
        type: "success",
      });
    } catch (err) {
      setToast({ message: "Backend not reachable", type: "error" });
    }
  };

  // Auto-hide toast after 3 seconds
  useEffect(() => {
    if (toast.message) {
      const timer = setTimeout(
        () => setToast({ message: "", type: "" }),
        3000
      );
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const toastStyle = {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    padding: "12px 20px",
    borderRadius: "8px",
    color: "white",
    background: toast.type === "success" ? "#4BB543" : "#FF4C4C",
    boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
    fontWeight: "bold",
    zIndex: 1000,
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Send FastCoin</h2>

      <input
        type="password"
        placeholder="Your Secret Key"
        value={secretKey}
        onChange={(e) => setSecretKey(e.target.value)}
        style={{ width: "400px", marginBottom: "8px" }}
      />
      <br />

      <input
        placeholder="Destination Public Key"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        style={{ width: "400px", marginBottom: "8px" }}
      />
      <br />

      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ width: "400px", marginBottom: "8px" }}
      />
      <br />

      <button onClick={SendFast}>Send FAST</button>

      {transactionHash && (
        <p style={{ color: "green" }}>
          ✅ Success Transaction Hash: {transactionHash}
        </p>
      )}

      {error && (
        <p style={{ color: "red" }}>❌ Error: {error}</p>
      )}

      {toast.message && <div style={toastStyle}>{toast.message}</div>}
    </div>
  );
}

export default SendFast;
