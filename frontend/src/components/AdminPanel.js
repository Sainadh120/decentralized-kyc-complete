import React, { useState } from 'react';

const StatusMessage = ({ message }) => {
    if (!message) return null;
    return <div className={`status-message status-${message.type}`}>{message.text}</div>;
};

const AdminPanel = ({ contract, account }) => {
    const [bankName, setBankName] = useState('');
    const [bankAddress, setBankAddress] = useState('');
    const [targetBank, setTargetBank] = useState('');
    const [status, setStatus] = useState(null);

    const handleTransaction = async (method, args, successMessage) => {
        setStatus({ type: 'pending', text: 'Waiting for transaction confirmation...' });
        try {
            await contract.methods[method](...args).send({ from: account });
            setStatus({ type: 'success', text: successMessage });
        } catch (error) {
            setStatus({ type: 'error', text: `Error: ${error.message}` });
        }
    };

    const handleAddNewBank = (e) => {
        e.preventDefault();
        handleTransaction('addNewBank', [bankName, bankAddress], `Bank "${bankName}" added successfully!`);
    };

    const handlePrivilege = (action, method) => {
        handleTransaction(method, [targetBank], `Action "${action}" on ${targetBank} was successful.`);
    };

    return (
        <div className="panel">
            <h2 className="panel-title">Admin Dashboard</h2>
            <p className="panel-subtitle">Manage banks and their network permissions.</p>
            
            <div className="form-section">
                <form onSubmit={handleAddNewBank} className="input-group">
                    <input type="text" placeholder="New Bank Name" value={bankName} onChange={e => setBankName(e.target.value)} required />
                    <input type="text" placeholder="New Bank Ethereum Address" value={bankAddress} onChange={e => setBankAddress(e.target.value)} required />
                    <button type="submit" className="btn btn-primary">Register Bank</button>
                </form>
            </div>
            
            <div className="form-section">
                <div className="input-group">
                    <input type="text" placeholder="Target Bank Address to Manage" value={targetBank} onChange={e => setTargetBank(e.target.value)} required />
                    <div className="button-group">
                        <button onClick={() => handlePrivilege('Allow KYC', 'allowBankFromKYC')} className="btn btn-success">Allow KYC</button>
                        <button onClick={() => handlePrivilege('Block KYC', 'blockBankFromKYC')} className="btn btn-danger">Block KYC</button>
                        <button onClick={() => handlePrivilege('Allow Adding Customers', 'allowBankFromAddingNewCustomers')} className="btn btn-success">Allow Customers</button>
                        <button onClick={() => handlePrivilege('Block Adding Customers', 'blockBankFromAddingNewCustomers')} className="btn btn-danger">Block Customers</button>
                    </div>
                </div>
            </div>

            <StatusMessage message={status} />
        </div>
    );
};

export default AdminPanel;
