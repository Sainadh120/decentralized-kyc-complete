import React, { useState } from 'react';

const StatusMessage = ({ message }) => {
    if (!message) return null;
    return <div className={`status-message status-${message.type}`}>{message.text}</div>;
};

const BankPanel = ({ contract, account }) => {
    const [custName, setCustName] = useState('');
    const [custData, setCustData] = useState('');
    const [kycCustName, setKycCustName] = useState('');
    const [status, setStatus] = useState(null);

    const handleTransaction = async (method, args, successMessage) => {
        setStatus({ type: 'pending', text: 'Processing transaction...' });
        try {
            await contract.methods[method](...args).send({ from: account });
            setStatus({ type: 'success', text: successMessage });
        } catch (error) {
            let errorMessage = "An error occurred.";
            try {
                const errorJson = JSON.parse(error.message.substring(error.message.indexOf('{')));
                errorMessage = errorJson.message || error.message;
            } catch (e) {
                errorMessage = error.message;
            }
            setStatus({ type: 'error', text: `Transaction Failed: ${errorMessage}` });
        }
    };

    const handleAddCustomer = (e) => {
        e.preventDefault();
        // Trim whitespace from inputs to ensure consistency
        const trimmedName = custName.trim();
        const trimmedData = custData.trim();
        handleTransaction('addNewCustomerToBank', [trimmedName, trimmedData], `Customer "${trimmedName}" added successfully.`);
    };

    const handleVerifyKyc = (e) => {
        e.preventDefault();
        // Trim whitespace from input
        const trimmedKycName = kycCustName.trim();
        handleTransaction('addNewCustomerRequestForKYC', [trimmedKycName], `KYC for "${trimmedKycName}" verified.`);
    };

    return (
        <div className="panel">
            <h2 className="panel-title">Bank Portal</h2>
            <p className="panel-subtitle">Onboard new customers and manage their KYC status.</p>

            <div className="form-section">
                <form onSubmit={handleAddCustomer} className="input-group">
                    <input type="text" placeholder="Customer Name" value={custName} onChange={e => setCustName(e.target.value)} required />
                    <input type="text" placeholder="Customer Data (e.g., Data Hash)" value={custData} onChange={e => setCustData(e.target.value)} required />
                    <button type="submit" className="btn btn-primary">Add New Customer</button>
                </form>
            </div>

            <div className="form-section">
                <form onSubmit={handleVerifyKyc} className="input-group">
                    <input type="text" placeholder="Customer Name to Verify" value={kycCustName} onChange={e => setKycCustName(e.target.value)} required />
                    <button type="submit" className="btn btn-success">Verify Customer KYC</button>
                </form>
            </div>

            <StatusMessage message={status} />
        </div>
    );
};

export default BankPanel;
