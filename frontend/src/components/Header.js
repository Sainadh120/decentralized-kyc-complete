import React from 'react';
import '../styles/App.css';

const Header = ({ account, onConnect }) => {
  return (
    <header className="app-header">
      <h1 className="header-title">
        <span role="img" aria-label="bank" className="icon">🏛️</span>
        dKYC Platform
      </h1>
      <div>
        {account ? (
          <div className="wallet-info">
            Connected: {`${account.substring(0, 6)}...${account.substring(account.length - 4)}`}
          </div>
        ) : (
          <button onClick={onConnect} className="connect-btn">Connect Wallet</button>
        )}
      </div>
    </header>
  );
};

export default Header;