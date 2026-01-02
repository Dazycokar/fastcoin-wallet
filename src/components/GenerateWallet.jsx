import { useState } from "react";
import { Keypair } from "stellar-sdk";
import CryptoJS from "crypto-js";
import { useNavigate } from "react-router-dom";
import "./GenerateWallet.css";

function GenerateWallet() {
  const navigate = useNavigate();

  // Form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Wallet state
  const [wallet, setWallet] = useState(null);

  // Error handling
  const [error, setError] = useState("");

  // Password / secret toggles
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordForDecryption, setPasswordForDecryption] = useState("");
  const [showSecret, setShowSecret] = useState(false);
  const [decryptedSecret, setDecryptedSecret] = useState("");

  // Evaluate password strength
  const evaluatePasswordStrength = (pwd) => {
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[a-z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
    setPasswordStrength(score);
  };

  const getStrengthLabel = () => {
    switch (passwordStrength) {
      case 0:
      case 1:
        return "Very Weak";
      case 2:
        return "Weak";
      case 3:
        return "Moderate";
      case 4:
        return "Strong";
      case 5:
        return "Very Strong";
      default:
        return "";
    }
  };

  const generateWallet = () => {
    // Basic validation
    if (!email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (passwordStrength < 3) {
      setError("Password is too weak");
      return;
    }

    // Check existing wallets
    const users = JSON.parse(localStorage.getItem("walletUsers")) || [];
    if (users.find((u) => u.email === email)) {
      setError("Email already registered. Please login.");
      return;
    }

    setError("");

    // Generate Stellar wallet
    const keypair = Keypair.random();
    const publicKey = keypair.publicKey();
    const secretKey = keypair.secret();

    // Encrypt secret key with password
    const encryptedSecret = CryptoJS.AES.encrypt(secretKey, password.trim()).toString();

    // Save wallet to localStorage
    const newUser = { email, publicKey, encryptedSecret };
    users.push(newUser);
    localStorage.setItem("walletUsers", JSON.stringify(users));

    setWallet(newUser);
  };

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  const toggleSecretKey = () => {
    if (!showSecret) {
      if (!passwordForDecryption) {
        alert("Enter your password to view secret key");
        return;
      }
      try {
        const bytes = CryptoJS.AES.decrypt(wallet.encryptedSecret, passwordForDecryption.trim());
        const secret = bytes.toString(CryptoJS.enc.Utf8);
        if (!secret) throw new Error();
        setDecryptedSecret(secret);
        setShowSecret(true);
      } catch {
        alert("Failed to decrypt secret key. Wrong password.");
      }
    } else {
      setShowSecret(false);
      setDecryptedSecret("");
    }
  };

  return (
    <div className="generate-wallet">
      <div className="wallet-card">
        <h2>Create Wallet</h2>
        <p>Sign up with email & password to generate your wallet</p>

        {!wallet ? (
          <>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  evaluatePasswordStrength(e.target.value);
                }}
              />
              <span className="toggle" onClick={togglePasswordVisibility}>
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>

            {password && (
              <p className={`strength strength-${passwordStrength}`}>
                Strength: {getStrengthLabel()}
              </p>
            )}

            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <span className="toggle" onClick={togglePasswordVisibility}>
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>

            {error && <p className="error">{error}</p>}

            <button className="btn-primary" onClick={generateWallet}>
              Create Wallet
            </button>

            <p className="login-hint">
              Already have a wallet?{" "}
              <span className="login-link" onClick={() => navigate("/wallet")}>
                Login instead
              </span>
            </p>
          </>
        ) : (
          <div className="wallet-result">
            <p className="success">✅ Wallet created successfully</p>

            <div className="field">
              <label>Email</label>
              <div className="key-box">{wallet.email}</div>
            </div>

            <div className="field">
              <label>Public Key</label>
              <div className="key-box">{wallet.publicKey}</div>
            </div>

            <div className="field">
              <label>Enter Password to View Secret Key</label>
              <input
                type="password"
                placeholder="Password"
                value={passwordForDecryption}
                onChange={(e) => setPasswordForDecryption(e.target.value)}
              />
            </div>

            <div className="field warning">
              <label>Secret Key</label>
              <div className="key-box small">
                {showSecret ? decryptedSecret : "••••••••••••••••••••••••••••••"}
              </div>

              <button className="btn-secondary" onClick={toggleSecretKey}>
                {showSecret ? "Hide Secret Key" : "Unhide Secret Key"}
              </button>
            </div>

            <p className="note">
              ⚠️ Never share your secret key. Anyone with it controls your wallet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default GenerateWallet;

