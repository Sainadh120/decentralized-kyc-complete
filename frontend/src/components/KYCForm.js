import React, { useState } from 'react';
import Web3 from 'web3';
import KYC from '../contracts/KYC.json'; // ABI JSON file path (update if needed)

const KYCForm = () => {
  const [custName, setCustName] = useState('');
  const [custData, setCustData] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Use direct HTTP provider to Ganache (best practice)
      const web3 = new Web3(new Web3.providers.HttpProvider("http://127.0.0.1:7545"));
      const accounts = await web3.eth.getAccounts();
      if (!accounts || accounts.length === 0) {
        throw new Error('No Ethereum accounts found. Make sure Ganache is running.');
      }
      const account = accounts[0];

      const networkId = await web3.eth.net.getId();
      console.log("Network ID:", networkId);
      console.log("Deployed Networks:", KYC.networks);

      let deployedNetwork = KYC.networks[networkId];
      let contractAddress;
      if (!deployedNetwork) {
        contractAddress = "0xA563532e1f5Da5f8B8322aA4633559E95b418127"; // fallback
        console.warn('Network not found in KYC.networks. Using hardcoded address:', contractAddress);
      } else {
        contractAddress = deployedNetwork.address;
      }

      console.log("Using contract address:", contractAddress); // Moved here

      const contract = new web3.eth.Contract(KYC.abi, contractAddress);

      await contract.methods
        .addNewCustomerToBank(custName, custData)
        .send({ from: account });

      setStatus('✅ Customer added successfully to the bank.');
    } catch (err) {
      setStatus('❌ Error: ' + err.message);
    }
  };

  return (
    <div>
      <h2>Add New Customer</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Customer Name"
          value={custName}
          onChange={(e) => setCustName(e.target.value)}
        />
        <input
          placeholder="Customer Data (Hash)"
          value={custData}
          onChange={(e) => setCustData(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
      <p>{status}</p>
    </div>
  );
};

export default KYCForm;
