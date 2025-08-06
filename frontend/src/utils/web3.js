import Web3 from 'web3';
import KYC from '../contracts/KYC.json';

export const loadWeb3 = async () => {
  if (window.ethereum) {
    const web3 = new Web3(window.ethereum);
    await window.ethereum.request({ method: 'eth_requestAccounts' });
    return web3;
  } else {
    throw new Error('MetaMask is not installed. Please install it to use this DApp.');
  }
};

export const loadBlockchainData = async (web3) => {
  try {
    const accounts = await web3.eth.getAccounts();
    const account = accounts[0];

    const networkId = await web3.eth.net.getId();
    const deployedNetwork = KYC.networks[networkId];
    if (!deployedNetwork) {
      throw new Error("Smart contract not deployed to the detected network. Please check your configuration.");
    }
    
    const contract = new web3.eth.Contract(KYC.abi, deployedNetwork.address);

    const adminAddress = await contract.methods.kycadmin().call();
    const bankDetails = await contract.methods.banks(account).call();

    const role = {
      isAdmin: adminAddress.toLowerCase() === account.toLowerCase(),
      isBank: bankDetails.Address !== '0x0000000000000000000000000000000000000000',
    };

    return { account, contract, role };
  } catch (error) {
    console.error("Error loading blockchain data: ", error);
    throw error;
  }
};
