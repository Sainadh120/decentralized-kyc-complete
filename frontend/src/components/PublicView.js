import React, { useState } from 'react';

const PublicView = ({ contract }) => {
    const [custName, setCustName] = useState('');
    const [kycStatus, setKycStatus] = useState(null);
    const [searchStatus, setSearchStatus] = useState('');

    const handleSearch = async (e) => {
        e.preventDefault();
        const trimmedName = custName.trim(); // Trim whitespace from search input
        setSearchStatus('Searching...');
        setKycStatus(null);
        try {
            const status = await contract.methods.getCustomerKycStatus(trimmedName).call();
            setKycStatus(status);
            setSearchStatus('');
        } catch (error) {
            setSearchStatus(`Customer "${trimmedName}" not found or an error occurred.`);
            setKycStatus(null);
        }
    };

    return (
        <div className="panel">
            <h2 className="panel-title">🔎 Public KYC Verification</h2>
            <p className="panel-subtitle">Anyone can check a customer's KYC status here.</p>
            <form onSubmit={handleSearch} className="input-group">
                <input type="text" placeholder="Enter Customer Name" value={custName} onChange={e => setCustName(e.target.value)} required />
                <button type="submit" className="btn btn-primary">Check Status</button>
            </form>
            
            {searchStatus && <p className="status-message status-pending">{searchStatus}</p>}
            
            {kycStatus !== null && (
                <div className="result-box">
                    <strong>KYC Status for {custName.trim()}:</strong> 
                    {kycStatus ? <span className="verified"> ✅ VERIFIED</span> : <span className="not-verified"> ❌ NOT VERIFIED</span>}
                </div>
            )}
        </div>
    );
};

export default PublicView;