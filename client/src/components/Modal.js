import { useState, useEffect } from "react";
import "./Modal.css";

const Modal = ({ setModalOpen, contract, account }) => {
  const [activeView, setActiveView] = useState("share");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [myFiles, setMyFiles] = useState([]);
  const [selectedFileIds, setSelectedFileIds] = useState(new Set());
  const [recipients, setRecipients] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!contract) return;
    loadFiles();
    loadRecipients();
  }, [contract]);

  const loadFiles = async () => {
    try {
      const [ids, data] = await contract.getMyFilesWithIds();
      const files = ids.map((id, i) => {
        const idNum = id.toNumber();
        let name = `File ${idNum}`;
        const str = data[i];
        if (str.includes("::")) {
          name = str.split("::")[0];
        }
        return { fileId: idNum, name };
      });
      setMyFiles(files);
    } catch (e) {
      console.error("Failed to load files:", e);
    }
  };

  const loadRecipients = async () => {
    try {
      const recs = await contract.getMyShareRecipients();
      const result = [];
      for (const addr of recs) {
        const sharedIds = await contract.getSharedFileIdsForRecipient(addr);
        if (sharedIds.length > 0) {
          result.push({
            address: addr,
            sharedFileIds: sharedIds.map((id) => id.toNumber()),
          });
        }
      }
      setRecipients(result);
    } catch (e) {
      console.error("Failed to load recipients:", e);
    }
  };

  const toggleFile = (fileId) => {
    setSelectedFileIds((prev) => {
      const next = new Set(prev);
      if (next.has(fileId)) next.delete(fileId);
      else next.add(fileId);
      return next;
    });
  };

  const handleShare = async () => {
    if (!recipientAddress.trim()) {
      alert("Please enter a recipient address");
      return;
    }
    if (selectedFileIds.size === 0) {
      alert("Please select at least one file to share");
      return;
    }
    setLoading(true);
    try {
      const ids = Array.from(selectedFileIds);
      const tx = await contract.shareFiles(recipientAddress.trim(), ids);
      await tx.wait();
      alert("Files shared successfully!");
      setRecipientAddress("");
      setSelectedFileIds(new Set());
      loadRecipients();
    } catch (e) {
      const reason = e?.reason || e?.error?.message || e?.message || "Unknown error";
      alert("Share failed: " + reason);
    }
    setLoading(false);
  };

  const handleRevokeFile = async (recipient, fileId) => {
    try {
      const tx = await contract.revokeFiles(recipient, [fileId]);
      await tx.wait();
      loadRecipients();
    } catch (e) {
      alert("Revoke failed");
    }
  };

  const handleRevokeAll = async (recipient) => {
    if (!window.confirm("Revoke all shared files from this address?")) return;
    try {
      const tx = await contract.revokeAllFromRecipient(recipient);
      await tx.wait();
      loadRecipients();
    } catch (e) {
      alert("Revoke failed");
    }
  };

  return (
    <div className="modalBackground">
      <div className="modalContainer modal-wide">
        <div className="modal-tabs">
          <button
            className={activeView === "share" ? "modal-tab active" : "modal-tab"}
            onClick={() => setActiveView("share")}
          >
            Share Files
          </button>
          <button
            className={activeView === "manage" ? "modal-tab active" : "modal-tab"}
            onClick={() => setActiveView("manage")}
          >
            Manage Shares
          </button>
        </div>

        {activeView === "share" && (
          <>
            <div className="body">
              <input
                type="text"
                className="address"
                placeholder="Enter recipient wallet address"
                value={recipientAddress}
                onChange={(e) => setRecipientAddress(e.target.value)}
              />
            </div>

            <div className="file-select-list">
              {myFiles.length === 0 && (
                <p className="no-files-msg">No files to share. Upload some files first.</p>
              )}
              {myFiles.map((f) => (
                <label key={f.fileId} className="file-checkbox-row">
                  <input
                    type="checkbox"
                    checked={selectedFileIds.has(f.fileId)}
                    onChange={() => toggleFile(f.fileId)}
                  />
                  <span className="file-checkbox-name">{f.name}</span>
                </label>
              ))}
            </div>

            <div className="footer">
              <button id="cancelBtn" onClick={() => setModalOpen(false)}>
                Cancel
              </button>
              <button onClick={handleShare} disabled={loading}>
                {loading
                  ? "Sharing..."
                  : `Share ${selectedFileIds.size} file(s)`}
              </button>
            </div>
          </>
        )}

        {activeView === "manage" && (
          <>
            <div className="manage-content">
              {recipients.length === 0 && (
                <p className="no-files-msg">No active shares.</p>
              )}
              {recipients.map((rec) => (
                <div key={rec.address} className="recipient-card">
                  <div className="recipient-header">
                    <span className="recipient-addr" title={rec.address}>
                      {rec.address.substring(0, 6)}...{rec.address.slice(-4)}
                    </span>
                    <button
                      className="revoke-all-btn"
                      onClick={() => handleRevokeAll(rec.address)}
                    >
                      Revoke All
                    </button>
                  </div>
                  <div className="shared-files-list">
                    {rec.sharedFileIds.map((fid) => {
                      const file = myFiles.find((f) => f.fileId === fid);
                      return (
                        <div key={fid} className="shared-file-row">
                          <span className="shared-file-name">
                            {file ? file.name : `File #${fid}`}
                          </span>
                          <button
                            className="revoke-btn"
                            onClick={() => handleRevokeFile(rec.address, fid)}
                          >
                            Revoke
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="footer">
              <button id="cancelBtn" onClick={() => setModalOpen(false)}>
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Modal;
