import { ethers } from "ethers";
import KYC_ABI from "./KYC.json";

const CONTRACT_ADDRESS = "0xE084f1EcE377CECd80915855d89B5C2036481393"; // Replace this after deployment

const provider = new ethers.BrowserProvider(window.ethereum);
const signer = await provider.getSigner();
export const kycContract = new ethers.Contract(CONTRACT_ADDRESS, KYC_ABI, signer);
