import React from "react";
import { Link } from "react-router-dom";
import "./Account.css";

const Account = ({ user }) => {
  return (
    <div className="account-page">
      <div className="account-card">
        <h1>My Account</h1>
        {user ? (
          <>
            <p>
              Welcome back, <strong>{user.name || user.email}</strong>!
            </p>
            <div className="account-details">
              <div>
                <span>Name</span>
                <p>{user.name || "Guest"}</p>
              </div>
              <div>
                <span>Email</span>
                <p>{user.email}</p>
              </div>
            </div>
            <div className="account-section">
              <h2>Order History</h2>
              <p>No orders yet. Start shopping from the home page.</p>
              <Link to="/" className="account-cta">
                Browse Menu
              </Link>
            </div>
          </>
        ) : (
          <>
            <p>You are not signed in yet.</p>
            <Link to="/" className="account-cta">
              Return home and sign in
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Account;
