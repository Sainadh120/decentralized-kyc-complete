import React, { useState, useEffect } from 'react';
import { loadWeb3, loadBlockchainData } from './utils/web3';
import Sidebar from './components/Sidebar';
import AdminPanel from './components/AdminPanel';
import BankPanel from './components/BankPanel';
import PublicView from './components/PublicView';
import './styles/App.css';

function App() {
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);
  const [role, setRole] = useState({ isAdmin: false, isBank: false });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const init = async () => {
    setLoading(true);
    try {
      setError('');
      const web3Instance = await loadWeb3();
      const { account, contract, role } = await loadBlockchainData(web3Instance);
      setAccount(account);
      setContract(contract);
      setRole(role);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleAccountsChanged = (accounts) => {
      if (accounts.length > 0) {
        init();
      } else {
        setAccount(null);
        setContract(null);
        setRole({ isAdmin: false, isBank: false });
      }
    };

    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
    }
    
    init();

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, []);

  const renderContent = () => {
    if (loading) return <p>Loading application...</p>;
    if (error) return <p className="status-message status-error">{error}</p>;
    if (!account) return <p>Please connect your wallet to use the dKYC Platform.</p>;
    
    return (
      <>
        {role.isAdmin && <AdminPanel contract={contract} account={account} />}
        {role.isBank && !role.isAdmin && <BankPanel contract={contract} account={account} />}
        <PublicView contract={contract} />
      </>
    );
  };

  return (
    <div className="app-layout">
      <Sidebar account={account} onConnect={init} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
