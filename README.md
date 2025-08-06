# 🏛️ Decentralized KYC (dKYC) Platform

A fully decentralized application (DApp) built on the Ethereum blockchain for managing Know Your Customer (KYC) processes. This platform allows a central admin to register trusted banks, who can then onboard and verify customers in a secure, transparent, and immutable manner.

## ✨ Features

- **Role-Based Access Control**: Distinct interfaces for **Admin**, **Banks**, and the **Public**.
- **Admin Dashboard**: Manage which banks are part of the network and control their permissions (e.g., ability to add customers or perform KYC).
- **Bank Portal**: Registered banks can add new customers and update their KYC status.
- **Public Verification**: Anyone can instantly and permissionlessly check the KYC status of a customer by name.
- **MetaMask Integration**: Securely connects to the user's Ethereum wallet.
- **Real-time Feedback**: Provides instant notifications for transaction submissions, confirmations, and errors.

## 🛠️ Tech Stack

- **Blockchain**: Solidity, Ethereum
- **Frontend**: React.js
- **Web3 Library**: Web3.js
- **Development Environment**: Ganache, Truffle/Hardhat (for deployment)
- **Wallet**: MetaMask

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or later)
- [Ganache](https://trufflesuite.com/ganache/) for a local blockchain.
- [MetaMask](https://metamask.io/) browser extension.

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd kyc-dapp
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Deploy the Smart Contract:**
    -   Compile and deploy the `KYC.sol` contract to your local Ganache network using Truffle or Hardhat.
    -   After deployment, copy the generated ABI JSON (`KYC.json`) into the `src/contracts/` directory, ensuring it contains the correct network ID and contract address.

4.  **Configure MetaMask:**
    -   Add a custom network in MetaMask to connect to your local Ganache RPC server (e.g., `http://127.0.0.1:7545`).
    -   Import accounts from Ganache into MetaMask, including the contract deployer (admin) and at least one account designated as a bank.

5.  **Run the DApp:**
    ```bash
    npm start
    ```
    The application will open in your browser at `http://localhost:3000`.

### How to Use

1.  **Connect Wallet**: Click the "Connect Wallet" button.
2.  **Admin View**: If you connect with the account that deployed the contract, the Admin Panel will appear. Use it to add a bank's Ethereum address.
3.  **Bank View**: Switch accounts in MetaMask to the registered bank's address and refresh. The Bank Panel will appear, allowing you to add and verify customers.
4.  **Public View**: The public search bar is always visible. Use it to check the KYC status of any customer added to the system.
