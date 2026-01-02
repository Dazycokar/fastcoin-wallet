import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Keypair } from "stellar-sdk";
import CryptoJS from "crypto-js";
import "./Wallet.css";

function Wallet() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false); // 🔹 toggle password visibility
  const navigate = useNavigate();

  const togglePassword = () => setShowPassword((prev) => !prev);

  const handleLogin = () => {
    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    const users = JSON.parse(localStorage.getItem("walletUsers")) || [];
    const user = users.find((u) => u.email === email);

    if (!user) {
      setError("Wallet not found. Please create one.");
      return;
    }

    try {
      // Decrypt the secret key
      const bytes = CryptoJS.AES.decrypt(user.encryptedSecret, password.trim());
      const decryptedSecret = bytes.toString(CryptoJS.enc.Utf8);

      if (!decryptedSecret) throw new Error();

      // Validate that decrypted secret matches stored public key
      const keypair = Keypair.fromSecret(decryptedSecret);
      if (keypair.publicKey() !== user.publicKey) {
        setError("Password incorrect or wallet mismatch");
        return;
      }

      // Save active wallet session
      localStorage.setItem(
        "activeWallet",
        JSON.stringify({ email: user.email, publicKey: user.publicKey })
      );

      navigate("/dashboard"); // redirect after login
    } catch {
      setError("Password incorrect ");
    }
  };

  return (
    <div className="wallet-login">
      <div className="wallet-card">
        <h2>Sign In</h2>
        <p>Login using your email & password</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span className="toggle" onClick={togglePassword}>
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        {error && <p className="error">{error}</p>}

        <button className="btn-primary" onClick={handleLogin}>
          Sign In
        </button>

        <p className="login-hint">
          Don’t have a wallet?{" "}
          <span onClick={() => navigate("/generate-wallet")}>
            Create one
          </span>
        </p>
      </div>
    </div>
  );
}

export default Wallet;

