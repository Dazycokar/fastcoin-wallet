import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [wallet, setWallet] = useState(null);
  const [balance, setBalance] = useState(0);
  const [amount, setAmount] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");

  // Load active wallet and its data
  useEffect(() => {
    const activeWallet = JSON.parse(localStorage.getItem("activeWallet"));
    if (!activeWallet) {
      navigate("/wallet"); // redirect if no wallet
      return;
    }

    setWallet(activeWallet);

    // Load user info
    const users = JSON.parse(localStorage.getItem("walletUsers")) || [];
    const user = users.find((u) => u.email === activeWallet.email);

    if (user) {
      setBalance(user.balance || 0);
      setTransactions(user.transactions || []);
    }
  }, [navigate]);

  // Save balance and transaction updates
  const saveWalletData = (newBalance, updatedTransactions) => {
    const users = JSON.parse(localStorage.getItem("walletUsers")) || [];
    const updatedUsers = users.map((u) =>
      u.email === wallet.email
        ? { ...u, balance: newBalance, transactions: updatedTransactions }
        : u
    );
    localStorage.setItem("walletUsers", JSON.stringify(updatedUsers));
  };

  const handleDeposit = () => {
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) {
      setError("Enter a valid deposit amount");
      return;
    }

    const newBalance = balance + amt;
    const newTransaction = {
      type: "Deposit",
      amount: amt,
      date: new Date().toLocaleString(),
    };

    const updatedTransactions = [newTransaction, ...transactions];
    setBalance(newBalance);
    setTransactions(updatedTransactions);
    saveWalletData(newBalance, updatedTransactions);
    setAmount("");
    setError("");
  };

  const handleWithdraw = () => {
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) {
      setError("Enter a valid withdraw amount");
      return;
    }
    if (amt > balance) {
      setError("Insufficient balance");
      return;
    }

    const newBalance = balance - amt;
    const newTransaction = {
      type: "Withdraw",
      amount: amt,
      date: new Date().toLocaleString(),
    };

    const updatedTransactions = [newTransaction, ...transactions];
    setBalance(newBalance);
    setTransactions(updatedTransactions);
    saveWalletData(newBalance, updatedTransactions);
    setAmount("");
    setError("");
  };

  const handleLogout = () => {
    localStorage.removeItem("activeWallet");
    navigate("/wallet");
  };

  if (!wallet) return null;

  return (
    <div className="dashboard">
      <h2>CheetCoin Dashboard</h2>

      <div className="wallet-info">
        <p>
          <strong>Email:</strong> {wallet.email}
        </p>
        <p>
          <strong>Public Key:</strong> {wallet.publicKey}
        </p>
        <p>
          <strong>Balance:</strong> {balance.toFixed(2)} CheetCoin
        </p>
      </div>

      <div className="wallet-actions">
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={handleDeposit}>Deposit</button>
        <button onClick={handleWithdraw}>Withdraw</button>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="transaction-history">
        <h3>Transaction History</h3>
        {transactions.length === 0 ? (
          <p>No transactions yet</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, idx) => (
                <tr key={idx}>
                  <td>{tx.type}</td>
                  <td>{tx.amount.toFixed(2)}</td>
                  <td>{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <button className="btn-logout" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
