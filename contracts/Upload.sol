// SPDX-License-Identifier: GPL-3.0

pragma solidity >=0.7.0 <0.9.0;

contract Upload {

    // ============================================================
    //  LEGACY STRUCTURES (kept for backward compatibility)
    // ============================================================
    struct Access {
        address user;
        bool access;
    }
    mapping(address => mapping(address => bool)) ownership;
    mapping(address => Access[]) accessList;
    mapping(address => mapping(address => bool)) previousData;

    // ============================================================
    //  FILE ID SYSTEM
    // ============================================================
    mapping(address => uint256) private _nextFileId;
    mapping(address => mapping(uint256 => string)) private _fileData;
    mapping(address => mapping(uint256 => bool)) private _fileExists;
    mapping(address => uint256[]) private _activeFileIds;
    mapping(address => mapping(uint256 => uint256)) private _fileIdIndex;

    // ============================================================
    //  SELECTIVE SHARING
    // ============================================================
    mapping(address => mapping(address => uint256[])) private _sharedFileIds;
    mapping(address => mapping(address => mapping(uint256 => bool))) private _isShared;
    mapping(address => mapping(address => mapping(uint256 => uint256))) private _sharedFileIndex;

    mapping(address => address[]) private _recipients;
    mapping(address => mapping(address => bool)) private _isRecipient;

    mapping(address => address[]) private _sharedWithMe;
    mapping(address => mapping(address => bool)) private _hasSharesFrom;

    // ============================================================
    //  CORE FUNCTIONS (backward-compatible signatures)
    // ============================================================

    function add(address _user, string memory url) external {
        uint256 fileId = _nextFileId[_user];
        _nextFileId[_user] = fileId + 1;

        _fileData[_user][fileId] = url;
        _fileExists[_user][fileId] = true;
        _fileIdIndex[_user][fileId] = _activeFileIds[_user].length;
        _activeFileIds[_user].push(fileId);
    }

    function remove(uint256 fileId) external {
        require(_fileExists[msg.sender][fileId], "File does not exist");

        // Swap-and-pop from _activeFileIds
        uint256 pos = _fileIdIndex[msg.sender][fileId];
        uint256 lastPos = _activeFileIds[msg.sender].length - 1;
        if (pos != lastPos) {
            uint256 lastId = _activeFileIds[msg.sender][lastPos];
            _activeFileIds[msg.sender][pos] = lastId;
            _fileIdIndex[msg.sender][lastId] = pos;
        }
        _activeFileIds[msg.sender].pop();

        delete _fileData[msg.sender][fileId];
        delete _fileExists[msg.sender][fileId];
        delete _fileIdIndex[msg.sender][fileId];

        // Cascade: revoke this file from all recipients
        _revokeFileFromAllRecipients(msg.sender, fileId);
    }

    function display(address _user) external view returns (string[] memory) {
        require(
            _user == msg.sender || ownership[_user][msg.sender],
            "You don't have access"
        );
        uint256[] memory ids = _activeFileIds[_user];
        string[] memory result = new string[](ids.length);
        for (uint256 i = 0; i < ids.length; i++) {
            result[i] = _fileData[_user][ids[i]];
        }
        return result;
    }

    // ============================================================
    //  LEGACY SHARING (allow/disallow - unchanged)
    // ============================================================

    function allow(address user) external {
        ownership[msg.sender][user] = true;
        if (previousData[msg.sender][user]) {
            for (uint i = 0; i < accessList[msg.sender].length; i++) {
                if (accessList[msg.sender][i].user == user) {
                    accessList[msg.sender][i].access = true;
                }
            }
        } else {
            accessList[msg.sender].push(Access(user, true));
            previousData[msg.sender][user] = true;
        }
    }

    function disallow(address user) public {
        ownership[msg.sender][user] = false;
        for (uint i = 0; i < accessList[msg.sender].length; i++) {
            if (accessList[msg.sender][i].user == user) {
                accessList[msg.sender][i].access = false;
            }
        }
    }

    function shareAccess() public view returns (Access[] memory) {
        return accessList[msg.sender];
    }

    // ============================================================
    //  FILE QUERY WITH IDs
    // ============================================================

    function getMyFilesWithIds()
        external view
        returns (uint256[] memory ids, string[] memory data)
    {
        ids = _activeFileIds[msg.sender];
        data = new string[](ids.length);
        for (uint256 i = 0; i < ids.length; i++) {
            data[i] = _fileData[msg.sender][ids[i]];
        }
    }

    // ============================================================
    //  SELECTIVE SHARING FUNCTIONS
    // ============================================================

    function shareFiles(address recipient, uint256[] calldata fileIds) external {
        require(recipient != msg.sender, "Cannot share with yourself");
        require(recipient != address(0), "Invalid recipient");

        if (!_isRecipient[msg.sender][recipient]) {
            _isRecipient[msg.sender][recipient] = true;
            _recipients[msg.sender].push(recipient);
        }

        if (!_hasSharesFrom[recipient][msg.sender]) {
            _hasSharesFrom[recipient][msg.sender] = true;
            _sharedWithMe[recipient].push(msg.sender);
        }

        for (uint256 i = 0; i < fileIds.length; i++) {
            uint256 fid = fileIds[i];
            require(_fileExists[msg.sender][fid], "File does not exist");

            if (!_isShared[msg.sender][recipient][fid]) {
                _isShared[msg.sender][recipient][fid] = true;
                _sharedFileIndex[msg.sender][recipient][fid] =
                    _sharedFileIds[msg.sender][recipient].length;
                _sharedFileIds[msg.sender][recipient].push(fid);
            }
        }
    }

    function revokeFiles(address recipient, uint256[] calldata fileIds) external {
        for (uint256 i = 0; i < fileIds.length; i++) {
            _removeShare(msg.sender, recipient, fileIds[i]);
        }
    }

    function revokeAllFromRecipient(address recipient) external {
        uint256[] storage arr = _sharedFileIds[msg.sender][recipient];
        for (uint256 i = 0; i < arr.length; i++) {
            delete _isShared[msg.sender][recipient][arr[i]];
            delete _sharedFileIndex[msg.sender][recipient][arr[i]];
        }
        delete _sharedFileIds[msg.sender][recipient];
    }

    // ============================================================
    //  RECIPIENT QUERIES ("Shared with me")
    // ============================================================

    function getSharersWithMe() external view returns (address[] memory) {
        return _sharedWithMe[msg.sender];
    }

    function getSharedWithMe(address owner)
        external view
        returns (uint256[] memory ids, string[] memory data)
    {
        uint256[] memory sharedIds = _sharedFileIds[owner][msg.sender];

        uint256 count = 0;
        for (uint256 i = 0; i < sharedIds.length; i++) {
            if (_fileExists[owner][sharedIds[i]]) {
                count++;
            }
        }

        ids = new uint256[](count);
        data = new string[](count);
        uint256 j = 0;
        for (uint256 i = 0; i < sharedIds.length; i++) {
            if (_fileExists[owner][sharedIds[i]]) {
                ids[j] = sharedIds[i];
                data[j] = _fileData[owner][sharedIds[i]];
                j++;
            }
        }
    }

    // ============================================================
    //  OWNER MANAGEMENT QUERIES
    // ============================================================

    function getMyShareRecipients() external view returns (address[] memory) {
        return _recipients[msg.sender];
    }

    function getSharedFileIdsForRecipient(address recipient)
        external view
        returns (uint256[] memory)
    {
        return _sharedFileIds[msg.sender][recipient];
    }

    // ============================================================
    //  INTERNAL HELPERS
    // ============================================================

    function _removeShare(address owner, address recipient, uint256 fileId) internal {
        if (!_isShared[owner][recipient][fileId]) return;

        _isShared[owner][recipient][fileId] = false;

        uint256[] storage arr = _sharedFileIds[owner][recipient];
        uint256 pos = _sharedFileIndex[owner][recipient][fileId];
        uint256 lastPos = arr.length - 1;

        if (pos != lastPos) {
            uint256 lastId = arr[lastPos];
            arr[pos] = lastId;
            _sharedFileIndex[owner][recipient][lastId] = pos;
        }
        arr.pop();
        delete _sharedFileIndex[owner][recipient][fileId];
    }

    function _revokeFileFromAllRecipients(address owner, uint256 fileId) internal {
        address[] memory recs = _recipients[owner];
        for (uint256 i = 0; i < recs.length; i++) {
            if (_isShared[owner][recs[i]][fileId]) {
                _removeShare(owner, recs[i], fileId);
            }
        }
    }
}
