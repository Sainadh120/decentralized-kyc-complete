import React from 'react';
import '../styles/App.css';

const Sidebar = ({ account, onConnect }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span role="img" aria-label="bank" className="icon">🏛️</span>
        dKYC Platform
      </div>
      
      <div className="connection-status">
        {account ? (
          <div className="wallet-info">
            <strong>CONNECTED WALLET</strong>
            <span>{`${account.substring(0, 8)}...${account.substring(account.length - 6)}`}</span>
          </div>
        ) : (
          <button onClick={onConnect} className="connect-btn">Connect Wallet</button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
