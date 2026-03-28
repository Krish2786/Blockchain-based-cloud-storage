import { useState } from "react";
import "./Display.css";

const Display = ({ contract, account }) => {
  const [activeTab, setActiveTab] = useState("myFiles");
  const [myFiles, setMyFiles] = useState([]);
  const [sharedGroups, setSharedGroups] = useState([]);
  const [otherFiles, setOtherFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const parseFileData = (str, index, fileId) => {
    let fileName = `File ${index + 1}`;
    let ipfsRef = str;

    if (str.includes("::")) {
      const parts = str.split("::");
      fileName = parts[0];
      ipfsRef = parts.slice(1).join("::");
    }

    const ipfsHash = ipfsRef.startsWith("ipfs://")
      ? ipfsRef.substring(7)
      : ipfsRef.includes("/ipfs/")
      ? ipfsRef.split("/ipfs/")[1]
      : ipfsRef;
    const gatewayUrl = `https://gateway.pinata.cloud/ipfs/${ipfsHash}`;

    return {
      id: index + 1,
      name: fileName,
      hash: ipfsHash.substring(0, 12) + "..." + ipfsHash.slice(-6),
      url: gatewayUrl,
      fullHash: ipfsHash,
      fileId: fileId,
    };
  };

  const fetchMyFiles = async () => {
    setLoading(true);
    try {
      const [ids, data] = await contract.getMyFilesWithIds();
      if (ids.length === 0) {
        alert("No files to display");
        setMyFiles([]);
      } else {
        const files = ids.map((id, i) =>
          parseFileData(data[i], i, id.toNumber())
        );
        setMyFiles(files);
      }
    } catch (e) {
      console.error("Error fetching files:", e);
      alert("Error fetching files");
    }
    setLoading(false);
  };

  const fetchSharedWithMe = async () => {
    setLoading(true);
    try {
      const sharers = await contract.getSharersWithMe();
      const groups = [];
      for (const owner of sharers) {
        const [ids, data] = await contract.getSharedWithMe(owner);
        if (ids.length > 0) {
          const files = ids.map((id, i) =>
            parseFileData(data[i], i, id.toNumber())
          );
          groups.push({ owner, files });
        }
      }
      if (groups.length === 0) {
        alert("No files have been shared with you");
      }
      setSharedGroups(groups);
    } catch (e) {
      console.error("Error fetching shared files:", e);
      alert("Error fetching shared files");
    }
    setLoading(false);
  };

  const fetchOtherFiles = async () => {
    const otherAddress = document.querySelector(".address").value;
    if (!otherAddress) {
      alert("Enter an address to look up files");
      return;
    }
    setLoading(true);
    try {
      const dataArray = await contract.display(otherAddress);
      if (dataArray.length === 0) {
        alert("No files to display");
        setOtherFiles([]);
      } else {
        const files = dataArray.map((item, i) => parseFileData(item, i, i));
        setOtherFiles(files);
      }
    } catch (e) {
      const reason =
        e?.reason || e?.error?.message || e?.data?.message || e?.message || "Unknown error";
      if (reason.includes("You don't have access")) {
        alert("You don't have access");
      } else {
        alert("Error fetching files: " + reason);
      }
    }
    setLoading(false);
  };

  const deleteFile = async (fileId) => {
    try {
      const tx = await contract.remove(fileId);
      await tx.wait();
      fetchMyFiles();
    } catch (e) {
      alert("Failed to delete file");
      console.error(e);
    }
  };

  const renderFileTable = (files, showDelete) => (
    <div className="file-list-card">
      <div className="file-list-header">
        <span className="fh-num">#</span>
        <span className="fh-name">Name</span>
        <span className="fh-hash">IPFS Hash</span>
        <span className="fh-action">Actions</span>
      </div>
      {files.map((file) => (
        <div className="file-list-row" key={`${file.fileId}-${file.id}`}>
          <span className="fl-num">{file.id}</span>
          <span className="fl-name">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            {file.name}
          </span>
          <span className="fl-hash">{file.hash}</span>
          <span className="fl-actions">
            <a href={file.url} target="_blank" rel="noreferrer" className="fl-view-btn">
              View
            </a>
            {showDelete && (
              <button
                className="fl-delete-btn"
                onClick={() => {
                  if (window.confirm(`Delete "${file.name}"?`)) {
                    deleteFile(file.fileId);
                  }
                }}
              >
                Delete
              </button>
            )}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="display-section">
      <div className="display-tabs">
        <button
          className={activeTab === "myFiles" ? "display-tab active" : "display-tab"}
          onClick={() => setActiveTab("myFiles")}
        >
          My Files
        </button>
        <button
          className={activeTab === "sharedWithMe" ? "display-tab active" : "display-tab"}
          onClick={() => setActiveTab("sharedWithMe")}
        >
          Shared With Me
        </button>
        <button
          className={activeTab === "lookup" ? "display-tab active" : "display-tab"}
          onClick={() => setActiveTab("lookup")}
        >
          Lookup
        </button>
      </div>

      {activeTab === "myFiles" && (
        <>
          <div className="tab-action-row">
            <button className="get-btn" onClick={fetchMyFiles} disabled={loading}>
              {loading ? "Loading..." : "Get My Files"}
            </button>
          </div>
          {myFiles.length > 0 && renderFileTable(myFiles, true)}
        </>
      )}

      {activeTab === "sharedWithMe" && (
        <>
          <div className="tab-action-row">
            <button className="get-btn" onClick={fetchSharedWithMe} disabled={loading}>
              {loading ? "Loading..." : "Load Shared Files"}
            </button>
          </div>
          {sharedGroups.map((group) => (
            <div key={group.owner} className="shared-group">
              <div className="shared-group-header">
                Shared by: {group.owner.substring(0, 6)}...{group.owner.slice(-4)}
              </div>
              {renderFileTable(group.files, false)}
            </div>
          ))}
        </>
      )}

      {activeTab === "lookup" && (
        <>
          <div className="search-row">
            <input
              type="text"
              placeholder="Enter address to view their files"
              className="address"
            />
            <button className="get-btn" onClick={fetchOtherFiles} disabled={loading}>
              {loading ? "Loading..." : "Get Files"}
            </button>
          </div>
          {otherFiles.length > 0 && renderFileTable(otherFiles, false)}
        </>
      )}
    </div>
  );
};

export default Display;
