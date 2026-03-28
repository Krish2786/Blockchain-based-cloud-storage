import Upload from "./artifacts/contracts/Upload.sol/Upload.json";
import { useState, useEffect } from "react";
import { ethers } from "ethers";
import FileUpload from "./components/FileUpload";
import Display from "./components/Display";
import Modal from "./components/Modal";
import Auth from "./components/Auth";
import Profile from "./components/Profile";
import { useAuth } from "./contexts/AuthContext";
import "./App.css";

function App() {
  const { user, loading } = useAuth();
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [provider, setProvider] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      // User logged out — clear wallet state
      setAccount("");
      setContract(null);
      setProvider(null);
      return;
    }
    const provider = new ethers.providers.Web3Provider(window.ethereum);

    const handleChainChanged = () => window.location.reload();
    const handleAccountsChanged = () => window.location.reload();

    const loadProvider = async () => {
      if (provider) {
        window.ethereum.on("chainChanged", handleChainChanged);
        window.ethereum.on("accountsChanged", handleAccountsChanged);
        await provider.send("eth_requestAccounts", []);
        const signer = provider.getSigner();
        const address = await signer.getAddress();
        setAccount(address);
        let contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

        const contract = new ethers.Contract(
          contractAddress,
          Upload.abi,
          signer
        );
        setContract(contract);
        setProvider(provider);
      } else {
        console.error("Metamask is not installed");
      }
    };
    provider && loadProvider();

    return () => {
      // Clean up listeners when user changes or component unmounts
      if (window.ethereum) {
        window.ethereum.removeListener("chainChanged", handleChainChanged);
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
      }
    };
  }, [user]);

  // Show loading spinner while checking auth
  if (loading) return <div className="auth-loading">Loading...</div>;

  // Not logged in → show Auth screen
  if (!user) return <Auth />;

  return (
    <>
      <Profile walletAddress={account} />
      {!modalOpen && (
        <button className="share" onClick={() => setModalOpen(true)}>
          Share
        </button>
      )}
      {modalOpen && (
        <Modal setModalOpen={setModalOpen} contract={contract} account={account}></Modal>
      )}

      <div className="App">
        <div className="bg"></div>
        <h1><span>Block-Box</span></h1>
        <p className="app-subtitle">Decentralized file storage on the blockchain</p>
        <p className="account-text">
          Signed in as <strong>{user.username}</strong> &mdash; {account ? account : "Wallet not connected"}
        </p>
        <FileUpload
          account={account}
          provider={provider}
          contract={contract}
        ></FileUpload>
        <Display contract={contract} account={account}></Display>
      </div>
    </>
  );
}

export default App;
