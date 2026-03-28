# SOFTWARE ENGINEERING PROJECT REPORT

## BLOCK-BOX: BLOCKCHAIN-BASED DECENTRALIZED CLOUD STORAGE SYSTEM

**Submitted by:**
- **Krish S** - 61782324106057
- **Kesavan S** - 61782324106054

**Department of Computer Science and Engineering**
**Anna University**
**Academic Year: 2025-2026**

---

## ABSTRACT

In contemporary digital ecosystems, centralized cloud storage systems present significant vulnerabilities including single points of failure, data sovereignty concerns, unauthorized access risks, and platform dependency. Traditional cloud storage solutions rely on centralized server architectures where users must implicitly trust third-party service providers with their sensitive data, often without transparent control mechanisms or cryptographic guarantees of data integrity and access management.

This project presents **Block-Box**, a blockchain-based decentralized cloud storage system that addresses the inherent limitations of centralized storage paradigms through the integration of distributed ledger technology and peer-to-peer file storage protocols. The system leverages blockchain's immutability and transparency to establish verifiable ownership, implement granular access control, and maintain tamper-proof audit trails for file operations.

The proposed solution employs a hybrid architecture combining Ethereum blockchain technology for access control and metadata management, InterPlanetary File System (IPFS) for distributed content-addressed storage via Pinata infrastructure, and a traditional web stack (React.js frontend, PHP backend with SQLite) for user authentication and session management. Smart contracts written in Solidity enforce decentralized access policies, enabling selective file sharing with cryptographic wallet addresses while eliminating reliance on centralized authorization servers.

Key functionalities include: secure user registration with MetaMask wallet integration, encrypted file uploads to IPFS with blockchain-recorded references, owner-controlled selective sharing mechanisms, real-time access revocation capabilities, and cross-platform file retrieval through content-addressed storage. The system transitions from manual, trust-based file sharing to an automated, cryptographically-secured framework where file ownership and permissions are transparently managed on-chain.

The implementation demonstrates practical feasibility of decentralizing cloud storage operations while maintaining user-friendly interfaces comparable to traditional platforms. Performance evaluation indicates successful transaction processing on Hardhat local blockchain environment, reliable IPFS pinning through Pinata gateway, and responsive React-based user interactions. This project validates the viability of blockchain technology in achieving secure, transparent, and user-sovereign data storage solutions.

**Keywords:** Blockchain, Decentralized Storage, IPFS, Smart Contracts, Ethereum, Access Control, Web3, Pinata, Solidity

---

## 1. PROBLEM SCOPE

### 1.1 Introduction

The exponential growth of digital data generation has necessitated robust, scalable, and secure storage infrastructure. Organizations and individuals increasingly depend on cloud storage services for preserving critical information, collaborative workflows, and cross-device accessibility. However, the predominant centralized architecture of contemporary cloud storage platforms introduces systemic vulnerabilities that compromise data security, user autonomy, and system reliability.

### 1.2 Problems with Existing Systems

#### 1.2.1 Centralization and Single Point of Failure
Centralized cloud storage providers (e.g., Google Drive, Dropbox, OneDrive) operate monolithic server infrastructures where all user data resides on company-controlled data centers. This architectural paradigm creates critical single points of failure—hardware malfunctions, network outages, or targeted cyberattacks can render entire storage ecosystems inaccessible, resulting in catastrophic data unavailability for millions of concurrent users.

#### 1.2.2 Data Sovereignty and Privacy Concerns
Users relinquish direct control over their data upon upload to centralized platforms. Third-party service providers possess unrestricted backend access to user files, enabling potential unauthorized surveillance, data mining for advertising purposes, or compliance with government data requisition orders without user notification. The absence of client-side encryption in default configurations exposes sensitive information to internal misuse and external breaches.

#### 1.2.3 Trust-Based Security Model
Existing systems compel users to implicitly trust centralized entities with cryptographic key management, access control enforcement, and audit trail integrity. This trust-based model lacks cryptographic verifiability—users cannot independently verify that only authorized recipients accessed shared files or that platform administrators did not modify file metadata. Service providers act as trusted intermediaries, creating information asymmetry between users and operators.

#### 1.2.4 Opaque Access Control Mechanisms
Traditional cloud platforms implement proprietary, server-side access control logic concealed from end users. File sharing permissions are enforced through centralized authentication servers, making it impossible for users to audit who accessed their files, when access occurred, or whether sharing rules were tampered with. Revocation mechanisms depend entirely on provider-controlled databases, which can be altered without user knowledge.

#### 1.2.5 Vendor Lock-In and Platform Dependency
Proprietary APIs, non-standardized data formats, and closed-source architectures create significant switching costs for users attempting to migrate between platforms. Data portability is hampered by incompatible file organization structures and access control schemas. This vendor lock-in reduces market competition and grants disproportionate power to incumbent providers.

#### 1.2.6 Lack of Transparency and Auditability
Centralized systems maintain opaque operational logs accessible only to service administrators. Users cannot verify the integrity of stored files over time, confirm that unauthorized modifications did not occur, or audit the complete history of access events. This opacity undermines accountability and prevents forensic investigation of security incidents.

### 1.3 Motivation for Decentralized Solution

The aforementioned limitations necessitate a paradigm shift from centralized trust models to cryptographically-secured, transparently-operated decentralized architectures. Blockchain technology provides immutable ledgers for recording file ownership and access control rules, while distributed file systems like IPFS eliminate single points of failure through content-addressed, peer-to-peer storage networks.

A decentralized cloud storage system must satisfy the following requirements:
- **User Sovereignty**: Cryptographic keys remain under exclusive user control
- **Transparent Access Control**: All permission grants/revocations recorded on public blockchain
- **Content Integrity**: Cryptographic hashing ensures tamper-proof file verification
- **Censorship Resistance**: No central authority capable of deleting or blocking user data
- **Auditability**: Complete access history publicly verifiable on immutable ledger
- **Interoperability**: Open standards enabling seamless cross-platform migration

### 1.4 Proposed Solution Overview

The Block-Box system addresses the identified problems through a three-tier architecture:

1. **Blockchain Layer (Ethereum/Solidity)**: Smart contracts enforce decentralized access control rules. File metadata (IPFS hashes, filenames, owner addresses) and sharing permissions are recorded on-chain, providing transparent, tamper-proof audit trails. Access grants and revocations are executed as blockchain transactions, ensuring cryptographic verifiability.

2. **Distributed Storage Layer (IPFS/Pinata)**: Files are stored on IPFS—a content-addressed, peer-to-peer file system where data is retrieved by cryptographic hash rather than location-based URLs. Pinata infrastructure ensures reliable file pinning and high availability without centralized control over content accessibility.

3. **Application Layer (React/PHP/SQLite)**: User-friendly web interface for authentication, wallet connection (MetaMask), file upload workflows, and access management. PHP backend handles user registration and session tokens, while blockchain interactions are mediated through Ethers.js library.

This hybrid architecture balances decentralization benefits (transparency, censorship resistance, user sovereignty) with practical usability considerations (familiar authentication flows, responsive UI, efficient metadata queries).

### 1.5 Scope and Limitations

**Scope:**
- User registration and authentication with email/password + wallet integration
- File upload to IPFS with custom naming and blockchain metadata recording
- Owner-controlled selective sharing by recipient wallet address
- Real-time access revocation capabilities
- View files shared by others (received files dashboard)
- User profile management (username, password, wallet linking)

**Limitations:**
- Local Hardhat blockchain deployment (not production Ethereum mainnet)
- Dependency on Pinata centralized IPFS gateway (trade-off for reliability)
- SQLite-based user authentication (centralized component for practical UX)
- No end-to-end file encryption (files visible to IPFS gateway operators)
- Limited scalability testing (designed for proof-of-concept validation)

---

## 2. SOFTWARE REQUIREMENT SPECIFICATION

### 2.1 Overall Description

#### 2.1.1 Product Perspective
Block-Box operates as a hybrid decentralized application (dApp) integrating three architectural tiers:

**System Context:**
- **Frontend Layer**: React 18-based single-page application providing intuitive user interfaces for file management operations
- **Blockchain Layer**: Ethereum smart contract (Solidity 0.8.9) deployed on Hardhat local network (Chain ID: 1337) managing file metadata and access control
- **Storage Layer**: IPFS (InterPlanetary File System) via Pinata cloud gateway ensuring distributed, content-addressed file persistence
- **Authentication Layer**: PHP 8.x REST API with SQLite database managing user credentials and session tokens

**System Interfaces:**
- **Web3 Provider**: MetaMask browser extension for Ethereum wallet connectivity and transaction signing
- **HTTP REST API**: Axios-based communication between React frontend and PHP backend (port 80/443)
- **JSON-RPC Interface**: Ethers.js library facilitating smart contract interaction via local Hardhat node (port 8545)
- **IPFS Gateway**: Pinata API for file upload/retrieval using HTTPS endpoints

**User Interfaces:**
- Responsive web application accessible via modern browsers (Chrome, Firefox, Brave)
- Material Design-inspired UI components with accessibility compliance
- Real-time transaction status indicators and loading states
- Profile management dashboard with wallet integration controls

#### 2.1.2 Product Functions

**Core Functional Capabilities:**

| Function ID | Function Name | Description |
|------------|---------------|-------------|
| F1 | User Registration | Account creation with email, username, password validation |
| F2 | User Authentication | Secure login with bcrypt-hashed credentials and session token generation |
| F3 | Wallet Integration | MetaMask connection with wallet address linking to user profile |
| F4 | File Upload | Multi-file selection with custom naming, IPFS upload via Pinata, blockchain metadata recording |
| F5 | File Listing | Display user's owned files with IDs, names, IPFS hashes, and upload timestamps |
| F6 | File Deletion | Permanent removal of file metadata from blockchain with automatic share revocation |
| F7 | Selective File Sharing | Grant access to specific files by recipient wallet address |
| F8 | Share Management | View all recipients and shared file status per recipient |
| F9 | Access Revocation | Revoke shared file access from specific recipients |
| F10 | Received Files View | Display files shared by other users with owner identification |
| F11 | Profile Management | Update username, password, and view linked wallet address |
| F12 | File Retrieval | Download files from IPFS using content-addressed URIs |

#### 2.1.3 User Characteristics

**Primary User Personas:**

1. **General Users** (Tech-Savvy Individuals)
   - Educational Background: Undergraduate/Graduate students or working professionals
   - Technical Expertise: Basic understanding of blockchain concepts, comfortable with MetaMask
   - Usage Patterns: Personal file storage, sharing documents with trusted peers
   - Expectations: Simple UX comparable to Google Drive, transparent access control

2. **Privacy-Conscious Users**
   - Motivations: Avoid centralized data surveillance, maintain data sovereignty
   - Technical Expertise: Moderate-to-advanced understanding of cryptography and decentralization
   - Usage Patterns: Store sensitive documents, selectively share with verified recipients
   - Expectations: Verifiable on-chain access logs, censorship-resistant storage

3. **Blockchain Enthusiasts/Developers**
   - Technical Expertise: Advanced knowledge of smart contracts, Web3 development
   - Usage Patterns: Experimental use, code inspection, potential contributions
   - Expectations: Open-source codebase, clear smart contract logic, extensibility

#### 2.1.4 Constraints

**Technical Constraints:**
- **Gas Costs**: Ethereum transaction fees limit frequent file operations (mitigated by local testnet)
- **IPFS Gateway Dependency**: Pinata availability critical for file upload/retrieval
- **Browser Compatibility**: Requires Web3-compatible browsers with MetaMask extension
- **Network Latency**: IPFS pinning and blockchain confirmation introduce delays (3-10 seconds per operation)

**Security Constraints:**
- **Private Key Management**: Users solely responsible for MetaMask wallet security
- **No File Encryption**: Files stored unencrypted on IPFS (visible to gateway operators)
- **Authentication Centralization**: PHP/SQLite authentication introduces trust in backend server

**Operational Constraints:**
- **Testnet Limitation**: Hardhat local blockchain resets on server restart (no production persistence)
- **Pinata Rate Limits**: Free tier API quotas restrict high-volume uploads
- **Storage Costs**: IPFS pinning costs scale with file sizes and pin count

**Regulatory Constraints:**
- **Data Protection Compliance**: User responsibility for GDPR/CCPA compliance when storing personal data
- **Content Liability**: No automated content moderation (users accountable for uploaded material)

#### 2.1.5 Assumptions and Dependencies

**Assumptions:**
- Users possess Ethereum wallet (MetaMask) and basic Web3 knowledge
- Stable internet connectivity for blockchain node and IPFS gateway access
- Modern browser (Chrome 90+, Firefox 88+) with JavaScript enabled
- PHP 8.x and SQLite3 available on deployment server
- Hardhat local node running on localhost:8545

**External Dependencies:**
- **Pinata Cloud Service**: IPFS pinning and gateway availability
- **MetaMask Extension**: Wallet provider functionality and transaction signing
- **Node.js Ecosystem**: Hardhat, Ethers.js, React libraries
- **Web3 Standards**: EIP-1193 (Ethereum Provider JavaScript API)

---

### 2.2 System Features

#### Feature 1: User Registration and Authentication

**Priority:** High
**Description:** Secure account creation and login system with email/password credentials.

**Functional Requirements:**
- **FR1.1**: System shall validate email format using RFC 5322 standard
- **FR1.2**: System shall enforce minimum password length of 6 characters
- **FR1.3**: System shall hash passwords using bcrypt algorithm (cost factor 12)
- **FR1.4**: System shall prevent duplicate email/username registration
- **FR1.5**: System shall generate cryptographically-secure session tokens (256-bit entropy)
- **FR1.6**: System shall auto-verify user accounts upon registration (no email confirmation)

**Input:** Email, username, password
**Processing:** Validation → Duplication check → Password hashing → Database insertion
**Output:** Success message or error with specific validation failure reason

---

#### Feature 2: MetaMask Wallet Integration

**Priority:** High
**Description:** Connect Ethereum wallet to user profile for blockchain interactions.

**Functional Requirements:**
- **FR2.1**: System shall detect MetaMask extension availability
- **FR2.2**: System shall request account access via EIP-1193 eth_requestAccounts
- **FR2.3**: System shall automatically link wallet address to authenticated user profile
- **FR2.4**: System shall persist wallet address in SQLite users table
- **FR2.5**: System shall display wallet address in profile with truncated format (0x1234...5678)
- **FR2.6**: System shall monitor wallet account changes and prompt re-authentication

**Input:** User-initiated wallet connection request
**Processing:** MetaMask API call → Account selection → Profile update → Blockchain network verification
**Output:** Connected wallet address displayed in UI header and profile panel

---

#### Feature 3: File Upload to IPFS and Blockchain

**Priority:** High
**Description:** Upload files to IPFS and record metadata on Ethereum blockchain.

**Functional Requirements:**
- **FR3.1**: System shall accept multiple file uploads (max 10MB per file)
- **FR3.2**: System shall prompt user to assign custom filename to each uploaded file
- **FR3.3**: System shall upload file to Pinata IPFS gateway via multipart/form-data POST
- **FR3.4**: System shall receive IPFS CID (Content Identifier) from Pinata response
- **FR3.5**: System shall construct metadata string: `[name]|||[ipfsCID]|||[timestamp]`
- **FR3.6**: System shall invoke smart contract `add()` function with user address and metadata
- **FR3.7**: System shall assign incremental file ID on-chain (starting from 0 per user)
- **FR3.8**: System shall display transaction confirmation with block explorer link
- **FR3.9**: System shall update UI file list without page refresh

**Input:** File binary data, custom filename
**Processing:** Pinata upload → IPFS CID retrieval → Metadata formatting → Smart contract transaction → Blockchain confirmation
**Output:** Success notification with IPFS gateway link (https://gateway.pinata.cloud/ipfs/[CID])

---

#### Feature 4: File Listing and Display

**Priority:** High
**Description:** Retrieve and display all files owned by authenticated user.

**Functional Requirements:**
- **FR4.1**: System shall call smart contract `getMyFilesWithIds()` view function
- **FR4.2**: System shall return arrays of file IDs and metadata strings
- **FR4.3**: System shall parse metadata format: `[name]|||[ipfsCID]|||[timestamp]`
- **FR4.4**: System shall render tabular view with columns: File ID, Name, IPFS Hash, Actions
- **FR4.5**: System shall provide "Get" button linking to IPFS gateway URL
- **FR4.6**: System shall provide "Delete" button with confirmation dialog
- **FR4.7**: System shall display empty state message when no files exist

**Input:** Connected wallet address
**Processing:** Blockchain query → Metadata parsing → UI rendering
**Output:** Paginated table of user's files with action buttons

---

#### Feature 5: Selective File Sharing

**Priority:** High
**Description:** Share specific files with recipient wallet addresses.

**Functional Requirements:**
- **FR5.1**: System shall display modal dialog with two tabs: "Share Files" and "Manage Shares"
- **FR5.2**: System shall validate recipient Ethereum address format (42-character hex with 0x prefix)
- **FR5.3**: System shall list all user files with checkboxes for selection
- **FR5.4**: System shall prevent self-sharing (recipient != owner)
- **FR5.5**: System shall invoke smart contract `shareFiles(recipient, fileIds[])` function
- **FR5.6**: System shall update smart contract mappings: `_sharedFileIds`, `_isShared`, `_recipients`
- **FR5.7**: System shall emit blockchain transaction with gas estimation preview
- **FR5.8**: System shall display confirmation message upon successful share transaction

**Input:** Recipient wallet address, array of file IDs
**Processing:** Address validation → File ID collection → Smart contract transaction → On-chain state update
**Output:** Success notification, updated shares list visible in "Manage Shares" tab

---

#### Feature 6: Share Management and Revocation

**Priority:** Medium
**Description:** View and revoke shared file access.

**Functional Requirements:**
- **FR6.1**: System shall query `getMyShareRecipients()` to list all recipients
- **FR6.2**: System shall query `getSharedFileIdsForRecipient(addr)` for each recipient
- **FR6.3**: System shall display recipient address with truncated format and shared file count
- **FR6.4**: System shall provide "Revoke All" button per recipient
- **FR6.5**: System shall provide per-file revoke capability
- **FR6.6**: System shall invoke `revokeFiles(recipient, fileIds[])` or `revokeAllFromRecipient(recipient)`
- **FR6.7**: System shall update on-chain mappings and remove revoked file IDs from storage arrays
- **FR6.8**: System shall reflect revocation immediately in recipient's "Received Files" view

**Input:** Recipient address, file IDs to revoke
**Processing:** Smart contract revoke transaction → Swap-and-pop array manipulation → State cleanup
**Output:** Updated shares list with revoked entries removed

---

#### Feature 7: Received Files Dashboard

**Priority:** Medium
**Description:** View files shared by other users.

**Functional Requirements:**
- **FR7.1**: System shall query `getSharersWithMe()` to retrieve list of sharers
- **FR7.2**: System shall iterate through sharers and call `getSharedWithMe(ownerAddr)`
- **FR7.3**: System shall retrieve file IDs and metadata for each sharer
- **FR7.4**: System shall display grouped view: Sharer address → Files shared by them
- **FR7.5**: System shall provide "Get" buttons for IPFS gateway download
- **FR7.6**: System shall display file owner address and file name
- **FR7.7**: System shall handle empty state when no files are shared with user

**Input:** Connected wallet address (as recipient)
**Processing:** Multi-contract query → Metadata parsing → Grouped UI rendering
**Output:** Categorized list of shared files by owner

---

#### Feature 8: File Deletion with Cascading Revocation

**Priority:** Medium
**Description:** Permanently delete file and auto-revoke all shares.

**Functional Requirements:**
- **FR8.1**: System shall invoke smart contract `remove(fileId)` function
- **FR8.2**: System shall verify file ownership (only owner can delete)
- **FR8.3**: System shall perform swap-and-pop removal from `_activeFileIds` array
- **FR8.4**: System shall delete mappings: `_fileData`, `_fileExists`, `_fileIdIndex`
- **FR8.5**: System shall cascade-revoke: call `_revokeFileFromAllRecipients(owner, fileId)`
- **FR8.6**: System shall iterate through all recipients and remove file ID from their `_sharedFileIds`
- **FR8.7**: System shall not delete file from IPFS (content-addressed immutability)
- **FR8.8**: System shall display deletion confirmation in UI

**Input:** File ID to delete
**Processing:** Ownership verification → On-chain deletion → Cascade revocation → State cleanup
**Output:** File removed from owner's list; recipients no longer see file in "Received Files"

---

#### Feature 9: Profile Management

**Priority:** Low
**Description:** View and update user profile information.

**Functional Requirements:**
- **FR9.1**: System shall display profile panel with avatar initials (first 2 characters of username)
- **FR9.2**: System shall show current username, email, wallet address, registration date
- **FR9.3**: System shall provide "Edit Profile" mode for username and password updates
- **FR9.4**: System shall validate new username (3-50 characters)
- **FR9.5**: System shall hash new password before database update
- **FR9.6**: System shall invoke PHP API endpoint `/profile.php` with PATCH method
- **FR9.7**: System shall display success/error messages within profile panel
- **FR9.8**: System shall provide "Sign Out" button clearing auth token and redirecting to login

**Input:** Updated username, new password (optional)
**Processing:** Validation → Database update → Token refresh (if required)
**Output:** Success confirmation, updated profile display

---

### 2.3 Operating Environment

#### 2.3.1 Hardware Requirements

**Client-Side (End User):**
- Processor: Intel Core i3 (3rd Gen) or equivalent (min 1.5 GHz)
- RAM: 4 GB minimum, 8 GB recommended
- Storage: 500 MB available disk space for browser cache
- Network: Broadband internet connection (min 1 Mbps upload/download)

**Server-Side (Deployment):**
- Processor: Intel Xeon / AMD EPYC (2.0 GHz, 2 cores minimum)
- RAM: 8 GB minimum, 16 GB recommended (for Hardhat node and PHP processes)
- Storage: 50 GB SSD (for blockchain data, SQLite database, logs)
- Network: 100 Mbps dedicated bandwidth

#### 2.3.2 Software Requirements

**Development Environment:**
- Operating System: Windows 10/11, macOS 11+, Ubuntu 20.04 LTS
- Node.js: v16.x or v18.x LTS
- npm: v8.x or v9.x
- PHP: v8.0+ with SQLite3 extension
- Hardhat: v2.12.4
- MetaMask: Browser extension v10.0+

**Frontend Dependencies:**
```
- react: 18.2.0
- react-dom: 18.2.0
- axios: 1.2.2
- ethers: 5.7.2
```

**Blockchain Dependencies:**
```
- hardhat: 2.12.4
- @nomicfoundation/hardhat-toolbox: 2.0.0
- solidity: 0.8.9
```

**Backend Dependencies:**
```
- PHP 8.0+ with modules: pdo_sqlite, mbstring, json
- SQLite3: 3.35+
```

**Third-Party Services:**
- Pinata Cloud: IPFS pinning service (API key required)
- MetaMask: Web3 wallet provider
- IPFS Gateway: https://gateway.pinata.cloud

#### 2.3.3 Deployment Configuration

**Hardhat Local Blockchain:**
```javascript
module.exports = {
  solidity: "0.8.9",
  networks: {
    hardhat: {
      chainId: 1337
    }
  }
};
```

**React Development Server:**
- Development Port: 3000 (localhost)
- Production Build: Optimized static assets via `npm run build`

**PHP Backend:**
- Server: Apache 2.4+ or Nginx 1.18+
- Document Root: `/server/` directory
- CORS Headers: Enabled for `http://localhost:3000`
- SQLite Database: `blockbox.db` with `users` table schema

**Environment Variables:**
```
PINATA_API_KEY=<YOUR_PINATA_API_KEY>
PINATA_SECRET_API_KEY=<YOUR_PINATA_SECRET>
CONTRACT_ADDRESS=<DEPLOYED_UPLOAD_CONTRACT_ADDRESS>
```

#### 2.3.4 Browser Compatibility Matrix

| Browser | Minimum Version | Features Required |
|---------|----------------|-------------------|
| Google Chrome | 90+ | Web3Provider, ES2020 |
| Mozilla Firefox | 88+ | Web3Provider, ES2020 |
| Brave | 1.30+ | Built-in wallet support |
| Microsoft Edge | 90+ (Chromium) | Web3Provider, ES2020 |
| Safari | 14+ (macOS) | Limited Web3 support |

---

## 3. SYSTEM ANALYSIS

### 3.1 Quality Attribute Analysis

Quality attributes define non-functional requirements that determine the system's operational characteristics beyond its core functionality. The Block-Box system prioritizes the following quality attributes:

#### 3.1.1 Security
**Importance:** Critical
**Implementation:**
- Password hashing with bcrypt (cost factor 12)
- MetaMask-based cryptographic authentication
- Smart contract access control preventing unauthorized file access
- Input validation on all user inputs (email, Ethereum addresses, file names)
- SQLite parameterized queries preventing SQL injection
- CORS policies restricting API access to authorized origins

**Metrics:**
- Zero critical vulnerabilities in smart contract audit
- 100% of passwords stored as salted hashes
- All blockchain transactions cryptographically signed

#### 3.1.2 Transparency
**Importance:** High
**Implementation:**
- On-chain file metadata publicly verifiable via blockchain explorer
- Open-source smart contract code deployable and inspectable
- Access control logic enforced by immutable smart contract functions
- All sharing/revocation events recorded as blockchain transactions

**Metrics:**
- 100% of access control decisions auditable on-chain
- Average 2-3 seconds for transaction confirmation visibility

#### 3.1.3 Usability
**Importance:** High
**Implementation:**
- Intuitive React UI with familiar file management paradigms
- Real-time loading indicators for async operations (IPFS upload, blockchain transactions)
- Informative error messages with actionable guidance
- Responsive design supporting desktop and tablet viewports
- One-click MetaMask wallet connection

**Metrics:**
- Average 3 clicks to upload and share a file
- System Usability Scale (SUS) target score: 70+
- Maximum 5-second response time for UI state updates

#### 3.1.4 Performance
**Importance:** Medium
**Implementation:**
- React state management minimizing unnecessary re-renders
- Smart contract view functions for read operations (no gas cost)
- IPFS CID-based content retrieval (O(1) lookup)
- Optimized Solidity array operations (swap-and-pop for deletions)
- Lazy loading for large file lists

**Metrics:**
- File upload completion: < 10 seconds for 5MB files
- Blockchain transaction confirmation: 2-3 seconds (Hardhat)
- Page load time: < 2 seconds (initial load)
- Smart contract gas costs: < 100,000 gas per file upload

#### 3.1.5 Reliability
**Importance:** High
**Implementation:**
- IPFS content-addressed storage ensuring file retrievability
- Pinata redundant pinning across multiple IPFS nodes
- Smart contract immutability preventing unauthorized code changes
- Frontend error boundaries catching React component failures
- Backend exception handling with graceful error responses

**Metrics:**
- IPFS file availability: 99.5% uptime (Pinata SLA)
- Zero data loss once pinned to IPFS
- Blockchain finality: 100% (local Hardhat guarantees)

#### 3.1.6 Maintainability
**Importance:** Medium
**Implementation:**
- Modular React component architecture
- Separation of concerns: UI/Logic/Blockchain layers
- Comprehensive inline code comments in smart contract
- Consistent naming conventions (Solidity: camelCase, React: PascalCase for components)
- Version-controlled codebase with Git

**Metrics:**
- Cyclomatic complexity: < 10 per function
- Code duplication: < 3%
- Documentation coverage: 80%+ for smart contract functions

---

### 3.2 Non-Functional Requirements Attribute Matrix

| Attribute | Requirement ID | Description | Priority | Verification Method | Success Criteria |
|-----------|---------------|-------------|----------|---------------------|------------------|
| **Security** | NFR1 | Password Storage | Critical | Code Review | 100% bcrypt hashing |
| | NFR2 | Access Control | Critical | Smart Contract Audit | Zero unauthorized access cases |
| | NFR3 | Input Validation | High | Penetration Testing | All inputs sanitized |
| | NFR4 | SQL Injection Prevention | Critical | Static Analysis | Parameterized queries only |
| **Performance** | NFR5 | File Upload Speed | Medium | Load Testing | < 10s for 5MB files |
| | NFR6 | Blockchain Confirmation | High | Transaction Monitoring | < 3s on Hardhat |
| | NFR7 | Page Load Time | Medium | Browser DevTools | < 2s initial load |
| | NFR8 | Gas Optimization | High | Hardhat Gas Reporter | < 100k gas per upload |
| **Usability** | NFR9 | Error Messages | High | User Testing | Clear, actionable errors |
| | NFR10 | Loading Indicators | Medium | UI Testing | Visible for all async ops |
| | NFR11 | Mobile Responsiveness | Low | Cross-Device Testing | Functional on tablets |
| | NFR12 | Wallet Connection | High | Integration Testing | 1-click MetaMask connect |
| **Reliability** | NFR13 | IPFS Availability | High | Uptime Monitoring | 99.5% availability |
| | NFR14 | Data Persistence | Critical | End-to-End Testing | Zero loss after pinning |
| | NFR15 | Error Recovery | Medium | Chaos Testing | Graceful degradation |
| **Maintainability** | NFR16 | Code Documentation | Medium | Code Review | 80% function comments |
| | NFR17 | Modularity | Medium | Architecture Review | Max 300 LOC per module |
| | NFR18 | Version Control | High | Git Audit | All changes committed |
| **Scalability** | NFR19 | Concurrent Users | Low | Load Testing | 10 simultaneous users |
| | NFR20 | File Storage Limit | Low | Pinata Quota Monitoring | 1GB total storage |
| **Transparency** | NFR21 | On-Chain Auditability | Critical | Blockchain Explorer | All transactions visible |
| | NFR22 | Open Source | Medium | Public Repository | Code publicly accessible |

---

### 3.3 Requirements Traceability Matrix

The Requirements Traceability Matrix (RTM) links functional requirements to their implementation components, ensuring complete system coverage and facilitating impact analysis for changes.

#### 3.3.1 Functional Requirements to Component Mapping

| Requirement ID | Requirement Name | Frontend Component | Backend/API | Smart Contract Function | Database Table | Priority |
|----------------|------------------|-------------------|-------------|------------------------|----------------|----------|
| **FR1.1** | Email Validation | SignUp.js | register.php | N/A | users | High |
| **FR1.2** | Password Length Check | SignUp.js | register.php | N/A | users | High |
| **FR1.3** | Password Hashing | N/A | register.php | N/A | users (password_hash) | Critical |
| **FR1.4** | Duplicate Prevention | SignUp.js (error display) | register.php (query) | N/A | users (unique constraints) | High |
| **FR1.5** | Token Generation | N/A | login.php | N/A | users (auth_token) | High |
| **FR1.6** | Auto-Verification | N/A | register.php | N/A | users (is_verified) | Medium |
| **FR2.1** | MetaMask Detection | App.js (useEffect) | N/A | N/A | N/A | High |
| **FR2.2** | Account Access Request | App.js (connectWallet) | N/A | N/A | N/A | Critical |
| **FR2.3** | Auto Wallet Linking | Profile.js (linkWallet) | profile.php | N/A | users (wallet_address) | High |
| **FR2.4** | Wallet Persistence | N/A | profile.php | N/A | users | High |
| **FR2.5** | Wallet Display | Profile.js, Header | N/A | N/A | N/A | Medium |
| **FR2.6** | Account Change Monitor | App.js (accountsChanged) | N/A | N/A | N/A | Medium |
| **FR3.1** | Multi-File Upload | FileUpload.js (input[multiple]) | N/A | N/A | N/A | High |
| **FR3.2** | Custom Filename Prompt | FileUpload.js (modal) | N/A | N/A | N/A | High |
| **FR3.3** | Pinata Upload | FileUpload.js (axios.post) | N/A | N/A | N/A | Critical |
| **FR3.4** | IPFS CID Retrieval | FileUpload.js (response.data) | N/A | N/A | N/A | Critical |
| **FR3.5** | Metadata Construction | FileUpload.js (template literal) | N/A | N/A | N/A | High |
| **FR3.6** | Smart Contract Invoke | FileUpload.js (contract.add) | N/A | add(address, string) | N/A | Critical |
| **FR3.7** | File ID Assignment | N/A | N/A | add() (_nextFileId) | N/A | High |
| **FR3.8** | Transaction Display | FileUpload.js (alert/toast) | N/A | N/A | N/A | Medium |
| **FR3.9** | UI List Update | FileUpload.js (state update) | N/A | N/A | N/A | Medium |
| **FR4.1** | Contract Query | Display.js (contract.call) | N/A | getMyFilesWithIds() | N/A | High |
| **FR4.2** | Array Return | Display.js | N/A | getMyFilesWithIds() | N/A | High |
| **FR4.3** | Metadata Parsing | Display.js (split('|||')) | N/A | N/A | N/A | High |
| **FR4.4** | Table Rendering | Display.js (map) | N/A | N/A | N/A | High |
| **FR4.5** | Get Button | Display.js (anchor tag) | N/A | N/A | N/A | Medium |
| **FR4.6** | Delete Button | Display.js (handleDelete) | N/A | remove(uint256) | N/A | High |
| **FR4.7** | Empty State | Display.js (conditional render) | N/A | N/A | N/A | Low |
| **FR5.1** | Share Modal | Modal.js (tabs) | N/A | N/A | N/A | Medium |
| **FR5.2** | Address Validation | Modal.js (regex test) | N/A | N/A | N/A | High |
| **FR5.3** | File Checkboxes | Modal.js (state array) | N/A | N/A | N/A | Medium |
| **FR5.4** | Self-Share Prevention | Modal.js (if check) | N/A | shareFiles() (require) | N/A | High |
| **FR5.5** | Share Invocation | Modal.js (contract.shareFiles) | N/A | shareFiles(address, uint256[]) | N/A | Critical |
| **FR5.6** | Mapping Updates | N/A | N/A | shareFiles() (mappings) | N/A | Critical |
| **FR5.7** | Gas Estimation | Modal.js (estimateGas) | N/A | N/A | N/A | Low |
| **FR5.8** | Confirmation Message | Modal.js (success toast) | N/A | N/A | N/A | Medium |
| **FR6.1** | Recipients Query | Modal.js (getMyShareRecipients) | N/A | getMyShareRecipients() | N/A | Medium |
| **FR6.2** | Shared IDs Query | Modal.js (loop) | N/A | getSharedFileIdsForRecipient() | N/A | Medium |
| **FR6.3** | Recipient Display | Modal.js (ManageShares tab) | N/A | N/A | N/A | Medium |
| **FR6.4** | Revoke All Button | Modal.js (handleRevokeAll) | N/A | revokeAllFromRecipient() | N/A | Medium |
| **FR6.5** | Per-File Revoke | Modal.js (handleRevoke) | N/A | revokeFiles(address, uint256[]) | N/A | Medium |
| **FR6.6** | Revoke Functions | Modal.js | N/A | revokeFiles() / revokeAllFromRecipient() | N/A | High |
| **FR6.7** | Array Cleanup | N/A | N/A | _removeShare() (swap-pop) | N/A | High |
| **FR6.8** | Immediate Reflection | SharedWithMe.js (re-query) | N/A | N/A | N/A | Medium |
| **FR7.1** | Sharers Query | SharedWithMe.js | N/A | getSharersWithMe() | N/A | Medium |
| **FR7.2** | Iterate Sharers | SharedWithMe.js (for loop) | N/A | getSharedWithMe(address) | N/A | Medium |
| **FR7.3** | Metadata Retrieval | SharedWithMe.js | N/A | getSharedWithMe() | N/A | High |
| **FR7.4** | Grouped View | SharedWithMe.js (nested render) | N/A | N/A | N/A | Medium |
| **FR7.5** | IPFS Download | SharedWithMe.js (Get button) | N/A | N/A | N/A | High |
| **FR7.6** | Owner Display | SharedWithMe.js (address shown) | N/A | N/A | N/A | Low |
| **FR7.7** | Empty State | SharedWithMe.js (conditional) | N/A | N/A | N/A | Low |
| **FR8.1** | Delete Invocation | Display.js (contract.remove) | N/A | remove(uint256) | N/A | High |
| **FR8.2** | Ownership Verification | N/A | N/A | remove() (msg.sender check) | N/A | Critical |
| **FR8.3** | Swap-Pop Removal | N/A | N/A | remove() (_activeFileIds) | N/A | High |
| **FR8.4** | Mapping Cleanup | N/A | N/A | remove() (delete statements) | N/A | High |
| **FR8.5** | Cascade Revoke Call | N/A | N/A | _revokeFileFromAllRecipients() | N/A | Critical |
| **FR8.6** | Recipient Iteration | N/A | N/A | _revokeFileFromAllRecipients() | N/A | High |
| **FR8.7** | IPFS Immutability | (Documented limitation) | N/A | N/A | N/A | N/A |
| **FR8.8** | Deletion Confirmation | Display.js (alert/toast) | N/A | N/A | N/A | Medium |
| **FR9.1** | Avatar Initials | Profile.js (slice logic) | N/A | N/A | users (username) | Low |
| **FR9.2** | Profile Info Display | Profile.js (render) | N/A | N/A | users (all fields) | Medium |
| **FR9.3** | Edit Mode | Profile.js (editing state) | N/A | N/A | N/A | Medium |
| **FR9.4** | Username Validation | Profile.js (validation) | profile.php | N/A | users | Medium |
| **FR9.5** | Password Hashing | N/A | profile.php (password_hash) | N/A | users (password_hash) | Critical |
| **FR9.6** | PATCH Endpoint | Profile.js (axios.patch) | profile.php | N/A | users | Medium |
| **FR9.7** | Error Messages | Profile.js (error/success state) | N/A | N/A | N/A | Medium |
| **FR9.8** | Sign Out | Profile.js (logout) | logout.php | N/A | users (auth_token clear) | Medium |

#### 3.3.2 Component Dependency Matrix

| Component | Depends On | Purpose | Technology |
|-----------|-----------|---------|------------|
| **App.js** | MetaMask (window.ethereum), AuthContext | Root component, wallet connection orchestration | React 18 |
| **SignUp.js** | register.php, axios | User registration form | React |
| **SignIn.js** | login.php, axios | User authentication form | React |
| **Profile.js** | AuthContext, profile.php, axios | User profile management | React |
| **FileUpload.js** | Upload.sol, ethers.js, Pinata API, axios | File upload workflow | React + Ethers.js |
| **Display.js** | Upload.sol, ethers.js | File listing and deletion | React + Ethers.js |
| **Modal.js** | Upload.sol, ethers.js | File sharing and management | React + Ethers.js |
| **SharedWithMe.js** | Upload.sol, ethers.js | Display received files | React + Ethers.js |
| **Upload.sol** | Hardhat, Solidity compiler | Smart contract for access control | Solidity 0.8.9 |
| **register.php** | PDO, SQLite, config.php | User registration API | PHP 8+ |
| **login.php** | PDO, SQLite, config.php | Authentication API | PHP 8+ |
| **profile.php** | PDO, SQLite, config.php | Profile update API | PHP 8+ |
| **config.php** | SQLite3 driver | Database connection & utility functions | PHP 8+ |
| **blockbox.db** | SQLite3 | User credentials and metadata | SQLite 3.35+ |

#### 3.3.3 Test Case Traceability Matrix

| Test Case ID | Requirement(s) Tested | Test Type | Expected Outcome | Automated |
|--------------|----------------------|-----------|------------------|-----------|
| TC1 | FR1.1, FR1.2, FR1.4 | Unit | Registration validation errors displayed | No |
| TC2 | FR1.3, FR1.5 | Integration | User created with hashed password and token | Yes |
| TC3 | FR2.1, FR2.2 | Integration | MetaMask connection prompt appears | No |
| TC4 | FR2.3, FR2.4 | End-to-End | Wallet address saved to user profile | Yes |
| TC5 | FR3.1, FR3.3, FR3.4 | Integration | File uploaded to IPFS, CID retrieved | Yes |
| TC6 | FR3.6, FR3.7 | Smart Contract | File metadata added to blockchain with ID 0 | Yes |
| TC7 | FR4.1, FR4.3 | Integration | User files retrieved and parsed correctly | Yes |
| TC8 | FR5.2, FR5.4, FR5.5 | Smart Contract | Share transaction succeeds with valid address | Yes |
| TC9 | FR5.4 | Smart Contract | Self-sharing prevented with revert error | Yes |
| TC10 | FR6.6, FR6.7 | Smart Contract | Revoke transaction removes shared file ID | Yes |
| TC11 | FR7.1, FR7.3 | End-to-End | Recipient sees shared files from owner | Yes |
| TC12 | FR8.2, FR8.5 | Smart Contract | Delete cascades to revoke all shares | Yes |
| TC13 | FR9.4, FR9.6 | Integration | Profile update succeeds with valid data | Yes |
| TC14 | NFR2 | Security | Unauthorized user cannot access others' files | Yes |
| TC15 | NFR5 | Performance | 5MB file uploads in < 10 seconds | No |
| TC16 | NFR8 | Performance | File upload gas cost < 100k | Yes |
| TC17 | NFR13 | Reliability | IPFS file retrievable after 24 hours | No |

---

### 3.4 Risk Analysis Matrix

| Risk ID | Risk Description | Probability | Impact | Severity | Mitigation Strategy | Contingency Plan |
|---------|-----------------|-------------|--------|----------|---------------------|------------------|
| R1 | MetaMask not installed by user | High | High | Critical | Clear installation instructions on landing page | Fallback to WalletConnect support |
| R2 | Pinata API rate limit exceeded | Medium | High | High | Implement upload queue and rate limiting | Migrate to private IPFS node |
| R3 | Smart contract gas costs too high | Low | Medium | Medium | Optimize Solidity code (swap-pop, view functions) | Deploy on layer-2 solution (Polygon) |
| R4 | SQLite database corruption | Low | Critical | High | Regular automated backups | Migrate to PostgreSQL |
| R5 | IPFS gateway downtime | Low | High | High | Pinata redundant infrastructure | Multi-gateway failover (Infura, Cloudflare) |
| R6 | User loses wallet private key | Medium | Critical | High | Display warning about key backup | No technical recovery possible (document clearly) |
| R7 | Blockchain node crash | Medium | High | High | Docker containerization for easy restart | Hardhat persistence plugin |
| R8 | File upload > 10MB | Medium | Low | Low | Frontend file size validation | Reject upload with clear error message |
| R9 | Ethereum address typo | Medium | Medium | Medium | Address checksum validation (EIP-55) | Display confirmation dialog |
| R10 | Cross-site scripting (XSS) | Low | Critical | High | React auto-escaping, CSP headers | Regular security audits |

---

## 4. SYSTEM DESIGN

### 4.1 Use Case Diagram

The Use Case Diagram illustrates the interactions between actors (User, MetaMask Wallet, Pinata IPFS, Ethereum Blockchain) and the system functionalities.

#### 4.1.1 Actors

| Actor | Description | Type |
|-------|-------------|------|
| **User** | End user interacting with Block-Box web interface | Primary Actor |
| **MetaMask** | Ethereum wallet provider for transaction signing | External System |
| **Pinata IPFS** | IPFS gateway for file storage and retrieval | External System |
| **Ethereum Blockchain** | Hardhat local blockchain for smart contract execution | External System |
| **PHP Backend** | REST API for user authentication | Internal System |

#### 4.1.2 Use Cases

```
┌─────────────────────────────────────────────────────────────────┐
│                        Block-Box System                          │
│                                                                   │
│  ┌──────────────────────────────────────────────────────┐      │
│  │          Authentication & Profile Management          │      │
│  │  • Register Account                                   │      │
│  │  • Sign In                                            │      │
│  │  • Update Profile                                     │      │
│  │  • Sign Out                                           │      │
│  └──────────────────────────────────────────────────────┘      │
│                                                                   │
│  ┌──────────────────────────────────────────────────────┐      │
│  │          Wallet & Blockchain Integration              │      │
│  │  • Connect MetaMask Wallet                            │      │
│  │  • Link Wallet to Profile                             │      │
│  │  • Monitor Account Changes                            │      │
│  └──────────────────────────────────────────────────────┘      │
│                                                                   │
│  ┌──────────────────────────────────────────────────────┐      │
│  │          File Management                              │      │
│  │  • Upload File to IPFS                                │      │
│  │  • View My Files                                      │      │
│  │  • Delete File                                        │      │
│  │  • Download File from IPFS                            │      │
│  └──────────────────────────────────────────────────────┘      │
│                                                                   │
│  ┌──────────────────────────────────────────────────────┐      │
│  │          File Sharing & Access Control                │      │
│  │  • Share Files with Recipient                         │      │
│  │  • View Shared Files (Received)                       │      │
│  │  • Manage Share Recipients                            │      │
│  │  • Revoke File Access                                 │      │
│  └──────────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────┘

Actors:
  [User] ────────→ All Use Cases
  [MetaMask] ────→ Wallet & Blockchain Integration, File Management, Sharing
  [Pinata IPFS] ─→ Upload File, Download File
  [Blockchain] ───→ All File Operations, Sharing, Access Control
  [PHP Backend] ──→ Authentication & Profile Management
```

#### 4.1.3 Use Case Specifications

**UC1: Upload File to IPFS**
- **Actor**: User, MetaMask, Pinata IPFS, Ethereum Blockchain
- **Precondition**: User authenticated, wallet connected
- **Main Flow**:
  1. User selects file(s) from local system
  2. System prompts for custom filename
  3. System uploads file to Pinata IPFS via API
  4. Pinata returns IPFS CID
  5. System constructs metadata string (name|||CID|||timestamp)
  6. System invokes smart contract `add()` function via MetaMask
  7. User approves transaction in MetaMask
  8. Blockchain confirms transaction
  9. System displays success message with IPFS link
- **Postcondition**: File metadata recorded on blockchain, file accessible via IPFS

**UC2: Share Files with Recipient**
- **Actor**: User, MetaMask, Ethereum Blockchain
- **Precondition**: User owns files, recipient has Ethereum address
- **Main Flow**:
  1. User opens Share modal
  2. User enters recipient wallet address
  3. System validates address format (42-char hex)
  4. User selects files to share (checkboxes)
  5. System invokes `shareFiles(recipient, fileIds[])` via MetaMask
  6. User approves transaction
  7. Blockchain updates access control mappings
  8. System displays confirmation
- **Postcondition**: Recipient can view shared files in "Received Files" dashboard

**UC3: Revoke File Access**
- **Actor**: User, MetaMask, Ethereum Blockchain
- **Precondition**: User has active shares with recipients
- **Main Flow**:
  1. User opens "Manage Shares" tab
  2. System displays list of recipients with shared files
  3. User selects recipient and files to revoke
  4. System invokes `revokeFiles(recipient, fileIds[])` via MetaMask
  5. User approves transaction
  6. Blockchain removes file IDs from recipient's shared list (swap-and-pop)
  7. System updates UI
- **Postcondition**: Recipient no longer sees revoked files

---

### 4.2 Activity Diagram

Activity diagrams model the workflow of key system processes, showing decision points, parallel activities, and control flow.

#### 4.2.1 Activity Diagram: File Upload Process

```
┌─────────────────────────────────────────────────────────────────┐
│                    File Upload Process                           │
└─────────────────────────────────────────────────────────────────┘

(●) Start
  │
  ▼
┌────────────────────┐
│ User Selects File  │
└────────┬───────────┘
         │
         ▼
    ┌─────────┐
    │ File    │    No
    │ Size    ├──────────→ [Display Error: "File too large"]
    │ < 10MB? │                     │
    └────┬────┘                     │
         │ Yes                      │
         ▼                          │
┌────────────────────┐             │
│ Prompt Custom Name │             │
└────────┬───────────┘             │
         │                          │
         ▼                          │
┌────────────────────┐             │
│ Upload to Pinata   │             │
│ IPFS Gateway       │             │
└────────┬───────────┘             │
         │                          │
         ▼                          │
    ┌─────────┐                    │
    │ Upload  │    No               │
    │ Success?├──────────→ [Display Error: "Upload Failed"] ─┘
    └────┬────┘
         │ Yes
         ▼
┌────────────────────┐
│ Retrieve IPFS CID  │
│ from Response      │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│ Construct Metadata │
│ (name|||CID|||ts)  │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│ Invoke Smart       │
│ Contract: add()    │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│ MetaMask Prompt    │
│ for Approval       │
└────────┬───────────┘
         │
         ▼
    ┌─────────┐
    │ User    │    No
    │ Approved├──────────→ [Transaction Rejected] ─┘
    └────┬────┘
         │ Yes
         ▼
┌────────────────────┐
│ Wait for Blockchain│
│ Confirmation       │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│ Display Success    │
│ with IPFS Link     │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│ Update File List   │
│ in UI              │
└────────┬───────────┘
         │
         ▼
       (●) End
```

#### 4.2.2 Activity Diagram: File Sharing Process

```
┌─────────────────────────────────────────────────────────────────┐
│                    File Sharing Process                          │
└─────────────────────────────────────────────────────────────────┘

(●) Start
  │
  ▼
┌────────────────────┐
│ User Opens Share   │
│ Modal              │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│ Enter Recipient    │
│ Wallet Address     │
└────────┬───────────┘
         │
         ▼
    ┌─────────────┐
    │ Valid       │    No
    │ Ethereum    ├──────────→ [Display Error: "Invalid Address"]
    │ Address?    │                     │
    └────┬────────┘                     │
         │ Yes                           │
         ▼                               │
    ┌─────────────┐                     │
    │ Recipient   │    Yes              │
    │ == Self?    ├──────────→ [Display Error: "Cannot Share with Self"] ─┘
    └────┬────────┘
         │ No
         ▼
┌────────────────────┐
│ Display User Files │
│ with Checkboxes    │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│ User Selects Files │
│ to Share           │
└────────┬───────────┘
         │
         ▼
    ┌─────────────┐
    │ Any Files   │    No
    │ Selected?   ├──────────→ [Display Warning: "Select Files"] ─┘
    └────┬────────┘
         │ Yes
         ▼
┌────────────────────┐
│ Collect File IDs   │
│ into Array         │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│ Invoke Smart       │
│ Contract:          │
│ shareFiles()       │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│ MetaMask Gas       │
│ Estimation         │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│ User Approves      │
│ Transaction        │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│ Blockchain Updates │
│ Access Mappings    │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│ Display Success    │
│ Confirmation       │
└────────┬───────────┘
         │
         ▼
       (●) End
```

---

### 4.3 Class Diagram

The Class Diagram represents the static structure of the system, showing classes (components), their attributes, methods, and relationships.

#### 4.3.1 Frontend Classes (React Components)

```
┌──────────────────────────────────────────────────────────────┐
│                        <<Component>>                          │
│                            App                                │
├──────────────────────────────────────────────────────────────┤
│ - account: string                                             │
│ - contract: Contract                                          │
│ - provider: Web3Provider                                      │
├──────────────────────────────────────────────────────────────┤
│ + connectWallet(): Promise<void>                              │
│ + initializeContract(): Promise<void>                         │
│ + handleAccountChange(accounts: string[]): void               │
│ + render(): JSX.Element                                       │
└──────────────────────────────────────────────────────────────┘
                              │
                              │ «uses»
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                        <<Component>>                          │
│                         FileUpload                            │
├──────────────────────────────────────────────────────────────┤
│ - files: File[]                                               │
│ - uploading: boolean                                          │
│ - customNames: Map<string, string>                            │
├──────────────────────────────────────────────────────────────┤
│ + handleFileSelect(event: ChangeEvent): void                  │
│ + uploadToPinata(file: File, name: string): Promise<string>   │
│ + recordOnBlockchain(metadata: string): Promise<void>         │
│ + render(): JSX.Element                                       │
└──────────────────────────────────────────────────────────────┘
                              │
                              │ «depends on»
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                        <<Component>>                          │
│                          Display                              │
├──────────────────────────────────────────────────────────────┤
│ - fileList: FileMetadata[]                                    │
│ - loading: boolean                                            │
├──────────────────────────────────────────────────────────────┤
│ + fetchFiles(): Promise<void>                                 │
│ + parseMetadata(raw: string): FileMetadata                    │
│ + handleDelete(fileId: number): Promise<void>                 │
│ + render(): JSX.Element                                       │
└──────────────────────────────────────────────────────────────┘
                              │
                              │ «sibling»
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                        <<Component>>                          │
│                           Modal                               │
├──────────────────────────────────────────────────────────────┤
│ - activeTab: "share" | "manage"                               │
│ - recipientAddress: string                                    │
│ - selectedFiles: number[]                                     │
│ - recipients: Address[]                                       │
├──────────────────────────────────────────────────────────────┤
│ + validateAddress(address: string): boolean                   │
│ + handleShare(): Promise<void>                                │
│ + fetchRecipients(): Promise<void>                            │
│ + handleRevoke(recipient: string, fileIds: number[]): void    │
│ + render(): JSX.Element                                       │
└──────────────────────────────────────────────────────────────┘
                              │
                              │ «sibling»
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                        <<Component>>                          │
│                       SharedWithMe                            │
├──────────────────────────────────────────────────────────────┤
│ - sharers: Address[]                                          │
│ - sharedFiles: Map<Address, FileMetadata[]>                   │
├──────────────────────────────────────────────────────────────┤
│ + fetchSharers(): Promise<void>                               │
│ + fetchSharedFiles(owner: string): Promise<FileMetadata[]>    │
│ + render(): JSX.Element                                       │
└──────────────────────────────────────────────────────────────┘
                              │
                              │ «sibling»
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                        <<Component>>                          │
│                          Profile                              │
├──────────────────────────────────────────────────────────────┤
│ - user: User                                                  │
│ - editing: boolean                                            │
│ - username: string                                            │
│ - password: string                                            │
├──────────────────────────────────────────────────────────────┤
│ + linkWallet(address: string): Promise<void>                  │
│ + handleSave(): Promise<void>                                 │
│ + logout(): void                                              │
│ + render(): JSX.Element                                       │
└──────────────────────────────────────────────────────────────┘
```

#### 4.3.2 Smart Contract Class (Solidity)

```
┌──────────────────────────────────────────────────────────────┐
│                        <<Contract>>                           │
│                           Upload                              │
├──────────────────────────────────────────────────────────────┤
│ - _nextFileId: mapping(address => uint256)                    │
│ - _fileData: mapping(address => mapping(uint256 => string))   │
│ - _fileExists: mapping(address => mapping(uint256 => bool))   │
│ - _activeFileIds: mapping(address => uint256[])               │
│ - _fileIdIndex: mapping(address => mapping(uint256 => uint))  │
│ - _sharedFileIds: mapping(address => mapping(address =>       │
│                    uint256[]))                                │
│ - _isShared: mapping(address => mapping(address =>            │
│              mapping(uint256 => bool)))                       │
│ - _recipients: mapping(address => address[])                  │
│ - _isRecipient: mapping(address => mapping(address => bool))  │
│ - _sharedWithMe: mapping(address => address[])                │
├──────────────────────────────────────────────────────────────┤
│ + add(address _user, string memory url): external             │
│ + remove(uint256 fileId): external                            │
│ + display(address _user): external view returns (string[])    │
│ + getMyFilesWithIds(): external view returns (uint256[],      │
│                        string[])                              │
│ + shareFiles(address recipient, uint256[] calldata fileIds):  │
│              external                                         │
│ + revokeFiles(address recipient, uint256[] calldata fileIds): │
│               external                                        │
│ + revokeAllFromRecipient(address recipient): external         │
│ + getSharersWithMe(): external view returns (address[])       │
│ + getSharedWithMe(address owner): external view returns       │
│                    (uint256[], string[])                      │
│ + getMyShareRecipients(): external view returns (address[])   │
│ + getSharedFileIdsForRecipient(address recipient): external   │
│                               view returns (uint256[])        │
│ - _removeShare(address owner, address recipient, uint256      │
│                fileId): internal                              │
│ - _revokeFileFromAllRecipients(address owner, uint256         │
│                                fileId): internal              │
└──────────────────────────────────────────────────────────────┘
```

#### 4.3.3 Backend Classes (PHP)

```
┌──────────────────────────────────────────────────────────────┐
│                        <<API Class>>                          │
│                       UserController                          │
├──────────────────────────────────────────────────────────────┤
│ - db: PDO                                                     │
├──────────────────────────────────────────────────────────────┤
│ + register(username: string, email: string, password: string):│
│            Response                                           │
│ + login(email: string, password: string): Response            │
│ + updateProfile(userId: int, updates: array): Response        │
│ + logout(userId: int): Response                               │
│ - validateEmail(email: string): bool                          │
│ - hashPassword(password: string): string                      │
│ - generateToken(): string                                     │
└──────────────────────────────────────────────────────────────┘
                              │
                              │ «uses»
                              ▼
┌──────────────────────────────────────────────────────────────┐
│                        <<Database>>                           │
│                       DatabaseConfig                          │
├──────────────────────────────────────────────────────────────┤
│ - dbPath: string                                              │
│ - pdo: PDO                                                    │
├──────────────────────────────────────────────────────────────┤
│ + getDB(): PDO                                                │
│ + respond(data: array, statusCode: int): void                 │
│ + getBody(): array                                            │
└──────────────────────────────────────────────────────────────┘
```

#### 4.3.4 Data Models

```
┌──────────────────────────────────────────────────────────────┐
│                        <<Interface>>                          │
│                            User                               │
├──────────────────────────────────────────────────────────────┤
│ + id: number                                                  │
│ + username: string                                            │
│ + email: string                                               │
│ + password_hash: string                                       │
│ + wallet_address: string | null                               │
│ + avatar_url: string | null                                   │
│ + is_verified: boolean                                        │
│ + verification_code: string | null                            │
│ + auth_token: string                                          │
│ + created_at: Date                                            │
│ + updated_at: Date                                            │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                        <<Interface>>                          │
│                        FileMetadata                           │
├──────────────────────────────────────────────────────────────┤
│ + fileId: number                                              │
│ + fileName: string                                            │
│ + ipfsHash: string                                            │
│ + timestamp: string                                           │
│ + owner: string                                               │
└──────────────────────────────────────────────────────────────┘
```

---

### 4.4 Sequence Diagram

Sequence diagrams illustrate the temporal ordering of interactions between objects/components for specific use cases.

#### 4.4.1 Sequence Diagram: File Upload Process

```
User          React UI      Pinata API    Ethers.js    MetaMask    Smart Contract    Blockchain
 │               │               │             │            │             │              │
 │ Select File   │               │             │            │             │              │
 ├──────────────>│               │             │            │             │              │
 │               │ Prompt Name   │             │            │             │              │
 │<──────────────┤               │             │            │             │              │
 │ Enter Name    │               │             │            │             │              │
 ├──────────────>│               │             │            │             │              │
 │               │ Upload File   │             │            │             │              │
 │               ├──────────────>│             │            │             │              │
 │               │               │ Store File  │            │             │              │
 │               │               ├────────────>│            │             │              │
 │               │               │ Return CID  │            │             │              │
 │               │<──────────────┤             │            │             │              │
 │               │ Construct     │             │            │             │              │
 │               │ Metadata      │             │            │             │              │
 │               │ (name|||CID)  │             │            │             │              │
 │               ├───────────────────────────> │            │             │              │
 │               │           call add()        │            │             │              │
 │               │               │             ├──────────> │             │              │
 │               │               │             │ Show Popup │             │              │
 │<──────────────┴───────────────┴─────────────┴────────────┤             │              │
 │ Approve TX    │               │             │            │             │              │
 ├──────────────>│               │             │            │             │              │
 │               │               │             │            │ add(user,   │              │
 │               │               │             │            │  metadata)  │              │
 │               │               │             │            ├────────────>│              │
 │               │               │             │            │             │ Execute TX   │
 │               │               │             │            │             ├─────────────>│
 │               │               │             │            │             │              │
 │               │               │             │            │             │ Assign FileID│
 │               │               │             │            │             │ Store Data   │
 │               │               │             │            │             │              │
 │               │               │             │            │             │ TX Confirmed │
 │               │               │             │            │             │<─────────────┤
 │               │               │             │            │ TX Receipt  │              │
 │               │               │             │            │<────────────┤              │
 │               │               │             │ TX Result  │             │              │
 │               │               │             │<───────────┤             │              │
 │               │ Success       │             │            │             │              │
 │               │<──────────────┴─────────────┤            │             │              │
 │ Show Success  │               │             │            │             │              │
 │<──────────────┤               │             │            │             │              │
 │               │ Update UI     │             │            │             │              │
 │               │ File List     │             │            │             │              │
 │               │               │             │            │             │              │
```

#### 4.4.2 Sequence Diagram: File Sharing Process

```
Owner         React UI    Ethers.js    MetaMask    Smart Contract    Blockchain    Recipient UI
 │               │             │            │             │              │              │
 │ Open Share    │             │            │             │              │              │
 ├──────────────>│             │            │             │              │              │
 │               │ Show Modal  │            │             │              │              │
 │<──────────────┤             │            │             │              │              │
 │ Enter Address │             │            │             │              │              │
 │ Select Files  │             │            │             │              │              │
 ├──────────────>│             │            │             │              │              │
 │               │ Validate    │            │             │              │              │
 │               │ Address     │            │             │              │              │
 │               ├────┐        │            │             │              │              │
 │               │<───┘        │            │             │              │              │
 │               │ Call        │            │             │              │              │
 │               │ shareFiles()│            │             │              │              │
 │               ├────────────>│            │             │              │              │
 │               │             ├──────────> │             │              │              │
 │               │             │ Show Popup │             │              │              │
 │<──────────────┴─────────────┴────────────┤             │              │              │
 │ Approve TX    │             │            │             │              │              │
 ├──────────────>│             │            │             │              │              │
 │               │             │            │ shareFiles  │              │              │
 │               │             │            │ (recipient, │              │              │
 │               │             │            │  fileIds[]) │              │              │
 │               │             │            ├────────────>│              │              │
 │               │             │            │             │ Execute TX   │              │
 │               │             │            │             ├─────────────>│              │
 │               │             │            │             │              │              │
 │               │             │            │             │ Update       │              │
 │               │             │            │             │ _sharedFileIds│             │
 │               │             │            │             │ _isShared    │              │
 │               │             │            │             │ _recipients  │              │
 │               │             │            │             │              │              │
 │               │             │            │             │ TX Confirmed │              │
 │               │             │            │             │<─────────────┤              │
 │               │             │            │ TX Receipt  │              │              │
 │               │             │            │<────────────┤              │              │
 │               │             │ TX Result  │             │              │              │
 │               │             │<───────────┤             │              │              │
 │               │ Success     │            │             │              │              │
 │               │<────────────┤            │             │              │              │
 │ Confirmation  │             │            │             │              │              │
 │<──────────────┤             │            │             │              │              │
 │               │             │            │             │              │              │
 │               │             │            │             │              │ Recipient    │
 │               │             │            │             │              │ Refreshes UI │
 │               │             │            │             │              │<─────────────┤
 │               │             │            │             │              │ Query        │
 │               │             │            │             │              │ Shared Files │
 │               │             │            │             │              ├─────────────>│
 │               │             │            │             │ getSharedWith│              │
 │               │             │            │             │ Me(owner)    │              │
 │               │             │            │             │<─────────────┤              │
 │               │             │            │             │ Return       │              │
 │               │             │            │             │ File Data    │              │
 │               │             │            │             ├─────────────>│              │
 │               │             │            │             │              │ Display      │
 │               │             │            │             │              │ Shared Files │
 │               │             │            │             │              │<─────────────┤
```

#### 4.4.3 Sequence Diagram: Authentication Process

```
User         React UI    PHP Backend    SQLite DB    MetaMask
 │               │             │             │            │
 │ Enter Email   │             │             │            │
 │ & Password    │             │             │            │
 ├──────────────>│             │             │            │
 │               │ POST        │             │            │
 │               │ /login.php  │             │            │
 │               ├────────────>│             │            │
 │               │             │ Query User  │            │
 │               │             ├────────────>│            │
 │               │             │             │            │
 │               │             │ User Record │            │
 │               │             │<────────────┤            │
 │               │             │             │            │
 │               │             │ Verify      │            │
 │               │             │ Password    │            │
 │               │             ├────┐        │            │
 │               │             │<───┘        │            │
 │               │             │             │            │
 │               │             │ Generate    │            │
 │               │             │ Auth Token  │            │
 │               │             ├────┐        │            │
 │               │             │<───┘        │            │
 │               │             │             │            │
 │               │             │ Update Token│            │
 │               │             ├────────────>│            │
 │               │             │             │            │
 │               │             │ Success     │            │
 │               │             │<────────────┤            │
 │               │ Return User │             │            │
 │               │ + Token     │             │            │
 │               │<────────────┤             │            │
 │               │             │             │            │
 │               │ Store Token │             │            │
 │               │ in State    │             │            │
 │               ├────┐        │             │            │
 │               │<───┘        │             │            │
 │               │             │             │            │
 │               │ Request     │             │            │
 │               │ Wallet      │             │            │
 │               │ Connection  │             │            │
 │               ├─────────────┴─────────────┴───────────>│
 │               │             │             │ Show Popup │
 │<──────────────┴─────────────┴─────────────┴────────────┤
 │ Approve       │             │             │            │
 ├──────────────>│             │             │            │
 │               │ Store       │             │            │
 │               │ Wallet Addr │             │            │
 │               ├────┐        │             │            │
 │               │<───┘        │             │            │
 │               │             │             │            │
 │               │ PATCH       │             │            │
 │               │ /profile.php│             │            │
 │               │ {wallet}    │             │            │
 │               ├────────────>│             │            │
 │               │             │ Update User │            │
 │               │             ├────────────>│            │
 │               │             │             │            │
 │               │             │ Success     │            │
 │               │             │<────────────┤            │
 │               │ Wallet      │             │            │
 │               │ Linked      │             │            │
 │               │<────────────┤             │            │
 │ Dashboard     │             │             │            │
 │<──────────────┤             │             │            │
```

---

### 4.5 Component Architecture Diagram

This diagram illustrates the layered architecture and component interactions across the system.

```
┌─────────────────────────────────────────────────────────────────────┐
│                        Presentation Layer                            │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │  React 18 Components                                          │ │
│  │  • App.js  • FileUpload.js  • Display.js  • Modal.js          │ │
│  │  • SharedWithMe.js  • Profile.js  • SignIn.js  • SignUp.js    │ │
│  └───────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
                              ▲        │
                              │        │
                    HTTP/REST │        │ Web3/JSON-RPC
                              │        ▼
┌─────────────────────────────┴───────────────────────────────────────┐
│                      Integration Layer                               │
│  ┌─────────────────────┐              ┌──────────────────────────┐  │
│  │  Axios HTTP Client  │              │   Ethers.js Library      │  │
│  │  • API Calls        │              │   • Contract Interface   │  │
│  │  • CORS Handling    │              │   • Transaction Signing  │  │
│  └─────────────────────┘              └──────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
           │                                       │
           │                                       │
           ▼                                       ▼
┌─────────────────────────┐         ┌──────────────────────────────────┐
│   Backend Layer         │         │      Blockchain Layer             │
│  ┌────────────────────┐ │         │  ┌────────────────────────────┐  │
│  │  PHP 8 REST API    │ │         │  │  Upload.sol Smart Contract │  │
│  │  • register.php    │ │         │  │  • File Metadata Storage   │  │
│  │  • login.php       │ │         │  │  • Access Control Logic    │  │
│  │  • profile.php     │ │         │  │  • Sharing Functions       │  │
│  │  • config.php      │ │         │  └────────────────────────────┘  │
│  └────────────────────┘ │         │              │                    │
│           │              │         │              ▼                    │
│           ▼              │         │  ┌────────────────────────────┐  │
│  ┌────────────────────┐ │         │  │  Hardhat Local Network     │  │
│  │  SQLite Database   │ │         │  │  • Chain ID: 1337          │  │
│  │  • users table     │ │         │  │  • Test Accounts           │  │
│  │  • blockbox.db     │ │         │  └────────────────────────────┘  │
│  └────────────────────┘ │         └──────────────────────────────────┘
└─────────────────────────┘                        │
                                                   │
                                                   ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      Storage Layer                                   │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │  IPFS (InterPlanetary File System)                            │ │
│  │  ┌─────────────────────────────────────────────────────────┐  │ │
│  │  │  Pinata Cloud Gateway                                    │  │ │
│  │  │  • File Upload API: /pinning/pinFileToIPFS             │  │ │
│  │  │  • Gateway: gateway.pinata.cloud/ipfs/<CID>            │  │ │
│  │  │  • Redundant Pinning Across Multiple Nodes              │  │ │
│  │  └─────────────────────────────────────────────────────────┘  │ │
│  └───────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
                              ▲
                              │
                              │
                    ┌─────────┴──────────┐
                    │  External Wallet   │
                    │  • MetaMask        │
                    │  • Transaction     │
                    │    Signing         │
                    └────────────────────┘
```

---

## 5. IMPLEMENTATION & SYSTEM PREREQUISITES

### 5.1 System Prerequisites

#### 5.1.1 Software Requirements

**Development Machine:**
- Operating System: Windows 10/11, macOS 11+, or Ubuntu 20.04 LTS
- Node.js: v16.x or v18.x LTS
- npm: v8.x or v9.x (included with Node.js)
- Git: v2.30+ for version control
- Code Editor: Visual Studio Code (recommended) or any IDE with JavaScript support
- PHP: v8.0+ with extensions: pdo_sqlite, mbstring, json, openssl
- Web Server: Apache 2.4+ or Nginx 1.18+ (for PHP backend)
- Web Browser: Chrome 90+, Firefox 88+, or Brave 1.30+ with Developer Tools

**Third-Party Services:**
- Pinata Cloud Account: Free tier provides 1GB pinning capacity
  - Sign up at: https://www.pinata.cloud/
  - Obtain API Key and Secret from dashboard
- MetaMask Browser Extension: v10.0+
  - Install from: https://metamask.io/
  - Create or import Ethereum wallet

#### 5.1.2 Dependencies Overview

**Root Project Dependencies:**
```json
{
  "devDependencies": {
    "@nomicfoundation/hardhat-toolbox": "^2.0.0",
    "hardhat": "^2.12.4"
  }
}
```

**React Frontend Dependencies (client/):**
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "axios": "^1.2.2",
    "ethers": "^5.7.2",
    "react-scripts": "5.0.1"
  }
}
```

---

### 5.2 Installation Guide

#### 5.2.1 Step 1: Clone Repository and Install Root Dependencies

```bash
# Clone the project repository
git clone <repository-url>
cd Blockchain

# Install Hardhat and blockchain development tools
npm install
```

**Expected Output:**
```
added 45 packages, and audited 46 packages in 8s
found 0 vulnerabilities
```

#### 5.2.2 Step 2: Install React Frontend Dependencies

```bash
# Navigate to client directory
cd client

# Install React and related packages
npm install
```

**Expected Output:**
```
added 1432 packages, and audited 1433 packages in 45s
found 0 vulnerabilities
```

#### 5.2.3 Step 3: Configure PHP Backend

**Create SQLite Database:**
```bash
# Navigate to server directory
cd ../server

# Initialize database
php -r "
\$db = new PDO('sqlite:blockbox.db');
\$db->exec('CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    wallet_address TEXT,
    avatar_url TEXT,
    is_verified INTEGER DEFAULT 0,
    verification_code TEXT,
    auth_token TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
)');
echo \"Database created successfully\n\";
"
```

**Verify PHP Extensions:**
```bash
php -m | grep -E 'pdo_sqlite|mbstring|json|openssl'
```

Expected output should show all four extensions enabled.

#### 5.2.4 Step 4: Configure Environment Variables

**Create `.env` file in project root:**
```bash
# Blockchain/
touch .env
```

**Add configuration variables:**
```env
# Pinata API Configuration
PINATA_API_KEY=your_pinata_api_key_here
PINATA_SECRET_API_KEY=your_pinata_secret_here

# Contract Deployment (filled after deployment)
CONTRACT_ADDRESS=

# Network Configuration
HARDHAT_NETWORK=localhost
HARDHAT_CHAIN_ID=1337

# Backend Configuration
DB_PATH=./server/blockbox.db
CORS_ORIGIN=http://localhost:3000
```

**Update React environment variables** (client/.env):
```env
REACT_APP_PINATA_API_KEY=your_pinata_api_key_here
REACT_APP_PINATA_SECRET_API_KEY=your_pinata_secret_here
REACT_APP_CONTRACT_ADDRESS=
REACT_APP_SERVER_URL=http://localhost:80
```

---

### 5.3 Smart Contract Deployment

#### 5.3.1 Compile Smart Contract

```bash
# From project root (Blockchain/)
npx hardhat compile
```

**Expected Output:**
```
Compiled 1 Solidity file successfully
Generated artifacts at: artifacts/contracts/Upload.sol/Upload.json
```

#### 5.3.2 Deploy Upload Contract to Local Hardhat Network

**Create deployment script** (scripts/deploy.js):
```javascript
const hre = require("hardhat");

async function main() {
  const Upload = await hre.ethers.getContractFactory("Upload");
  const upload = await Upload.deploy();

  await upload.deployed();

  console.log(`Upload contract deployed to: ${upload.address}`);
  console.log(`Update CONTRACT_ADDRESS in .env with: ${upload.address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

**Start Hardhat local node** (Terminal 1):
```bash
npx hardhat node
```

**Expected Output:**
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts
========
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
Account #1: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8 (10000 ETH)
...
```

**Deploy contract** (Terminal 2):
```bash
npx hardhat run scripts/deploy.js --network localhost
```

**Expected Output:**
```
Upload contract deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
Update CONTRACT_ADDRESS in .env with: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

**Update environment files with deployed contract address.**

#### 5.3.3 Verify Contract Deployment

```bash
# Test contract interaction
npx hardhat console --network localhost
```

```javascript
const Upload = await ethers.getContractFactory("Upload");
const upload = await Upload.attach("0x5FbDB2315678afecb367f032d93F642f64180aa3");
const [owner] = await ethers.getSigners();

// Test add function
await upload.add(owner.address, "TestFile|||QmTestHash|||2026-01-01");
const files = await upload.getMyFilesWithIds();
console.log("File IDs:", files.ids.toString());
console.log("File Data:", files.data);
```

---

### 5.4 Running the Application

#### 5.4.1 Start PHP Backend Server

**Using PHP Built-in Server:**
```bash
# From project root
cd server
php -S localhost:80
```

**Using Apache/Nginx:**
Configure virtual host pointing document root to `server/` directory with CORS headers:

```apache
# Apache .htaccess
Header set Access-Control-Allow-Origin "http://localhost:3000"
Header set Access-Control-Allow-Methods "GET, POST, PATCH, DELETE, OPTIONS"
Header set Access-Control-Allow-Headers "Content-Type, Authorization"
```

#### 5.4.2 Start React Development Server

```bash
# From project root
cd client
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view the app in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.1.x:3000
```

#### 5.4.3 Configure MetaMask

1. Open MetaMask extension
2. Click network dropdown → Add Network → Add Network Manually
3. Configure Hardhat local network:
   - **Network Name:** Hardhat Local
   - **RPC URL:** http://127.0.0.1:8545
   - **Chain ID:** 1337
   - **Currency Symbol:** ETH
4. Import test account using private key from Hardhat output
5. Confirm network switch to "Hardhat Local"

---

### 5.5 Key Implementation Details

#### 5.5.1 Smart Contract Architecture

**File ID Management System:**
The Upload contract uses per-user incremental file IDs starting from 0, stored in `_nextFileId` mapping:

```solidity
mapping(address => uint256) private _nextFileId;
mapping(address => mapping(uint256 => string)) private _fileData;
mapping(address => mapping(uint256 => bool)) private _fileExists;
```

**Swap-and-Pop Optimization:**
File deletion uses the swap-and-pop pattern to maintain O(1) delete operations:

```solidity
function remove(uint256 fileId) external {
    require(_fileExists[msg.sender][fileId], "File does not exist");

    // Swap target file with last file in array
    uint256 pos = _fileIdIndex[msg.sender][fileId];
    uint256 lastPos = _activeFileIds[msg.sender].length - 1;

    if (pos != lastPos) {
        uint256 lastId = _activeFileIds[msg.sender][lastPos];
        _activeFileIds[msg.sender][pos] = lastId;
        _fileIdIndex[msg.sender][lastId] = pos;
    }

    // Pop last element (now contains deleted file)
    _activeFileIds[msg.sender].pop();

    // Cleanup mappings
    delete _fileData[msg.sender][fileId];
    delete _fileExists[msg.sender][fileId];
    delete _fileIdIndex[msg.sender][fileId];

    // Cascade revoke from all recipients
    _revokeFileFromAllRecipients(msg.sender, fileId);
}
```

**Selective Sharing with Nested Mappings:**
Access control uses three-level nested mappings for efficient per-file permission checks:

```solidity
mapping(address => mapping(address => uint256[])) private _sharedFileIds;
mapping(address => mapping(address => mapping(uint256 => bool))) private _isShared;
```

#### 5.5.2 React Frontend Architecture

**Contract Interaction Hook** (client/src/contexts/ContractContext.js):
```javascript
import { ethers } from "ethers";
import UploadABI from "../artifacts/Upload.json";

export const useContract = (contractAddress, walletProvider) => {
  const [contract, setContract] = useState(null);

  useEffect(() => {
    if (!contractAddress || !walletProvider) return;

    const provider = new ethers.providers.Web3Provider(walletProvider);
    const signer = provider.getSigner();
    const contractInstance = new ethers.Contract(
      contractAddress,
      UploadABI.abi,
      signer
    );

    setContract(contractInstance);
  }, [contractAddress, walletProvider]);

  return contract;
};
```

**IPFS Upload Implementation** (client/src/components/FileUpload.js):
```javascript
const uploadToPinata = async (file, customName) => {
  const formData = new FormData();
  formData.append("file", file);

  const pinataMetadata = JSON.stringify({ name: customName });
  formData.append("pinataMetadata", pinataMetadata);

  try {
    const response = await axios.post(
      "https://api.pinata.cloud/pinning/pinFileToIPFS",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          pinata_api_key: process.env.REACT_APP_PINATA_API_KEY,
          pinata_secret_api_key: process.env.REACT_APP_PINATA_SECRET_API_KEY,
        },
      }
    );

    return response.data.IpfsHash; // Returns CID
  } catch (error) {
    console.error("Pinata upload failed:", error);
    throw new Error("IPFS upload failed");
  }
};
```

**Blockchain Transaction with Error Handling:**
```javascript
const addFileToBlockchain = async (metadata) => {
  try {
    const tx = await contract.add(account, metadata);
    setLoading(true);
    setStatus("Transaction submitted. Awaiting confirmation...");

    const receipt = await tx.wait();
    setLoading(false);

    if (receipt.status === 1) {
      setStatus("File successfully recorded on blockchain!");
      return true;
    } else {
      throw new Error("Transaction failed");
    }
  } catch (error) {
    setLoading(false);
    if (error.code === 4001) {
      setError("Transaction rejected by user");
    } else {
      setError(`Blockchain error: ${error.message}`);
    }
    return false;
  }
};
```

#### 5.5.3 PHP Backend Implementation

**User Registration with bcrypt** (server/register.php):
```php
<?php
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['error' => 'POST only'], 405);
}

$body = getBody();
$username = trim($body['username'] ?? '');
$email = trim($body['email'] ?? '');
$password = $body['password'] ?? '';

// Validation
if (!$username || !$email || !$password) {
    respond(['error' => 'All fields required'], 400);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(['error' => 'Invalid email'], 400);
}

if (strlen($password) < 6) {
    respond(['error' => 'Password must be 6+ characters'], 400);
}

$db = getDB();

// Check duplicates
$stmt = $db->prepare('SELECT id FROM users WHERE email = ? OR username = ?');
$stmt->execute([$email, $username]);
if ($stmt->fetch()) {
    respond(['error' => 'Email or username already taken'], 409);
}

// Hash password (bcrypt cost 12)
$hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);

// Insert user
$stmt = $db->prepare(
    'INSERT INTO users (username, email, password_hash, is_verified)
     VALUES (?, ?, ?, 1)'
);
$stmt->execute([$username, $email, $hash]);

respond(['message' => 'Account created successfully'], 201);
```

**Authentication with Token Generation** (server/login.php):
```php
<?php
require_once __DIR__ . '/config.php';

$body = getBody();
$email = trim($body['email'] ?? '');
$password = $body['password'] ?? '';

if (!$email || !$password) {
    respond(['error' => 'Email and password required'], 400);
}

$db = getDB();
$stmt = $db->prepare('SELECT * FROM users WHERE email = ?');
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user || !password_verify($password, $user['password_hash'])) {
    respond(['error' => 'Invalid credentials'], 401);
}

// Generate secure token (256-bit entropy)
$token = bin2hex(random_bytes(32));

// Update auth token
$stmt = $db->prepare('UPDATE users SET auth_token = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
$stmt->execute([$token, $user['id']]);

// Remove sensitive data
unset($user['password_hash'], $user['verification_code']);

respond([
    'message' => 'Login successful',
    'user' => $user,
    'token' => $token
], 200);
```

---

### 5.6 Project Structure

```
Blockchain/
│
├── contracts/
│   └── Upload.sol                  # Smart contract for file access control
│
├── scripts/
│   └── deploy.js                   # Contract deployment script
│
├── client/                         # React frontend application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── App.js              # Root component with wallet connection
│   │   │   ├── FileUpload.js       # File upload to IPFS + blockchain
│   │   │   ├── Display.js          # My Files listing and deletion
│   │   │   ├── Modal.js            # Share & Manage Shares dialog
│   │   │   ├── SharedWithMe.js     # Received files dashboard
│   │   │   ├── Profile.js          # User profile management
│   │   │   ├── SignUp.js           # Registration form
│   │   │   └── SignIn.js           # Login form
│   │   ├── contexts/
│   │   │   ├── AuthContext.js      # Authentication state management
│   │   │   └── ContractContext.js  # Smart contract interface hook
│   │   ├── artifacts/
│   │   │   └── Upload.json         # Compiled contract ABI
│   │   └── index.js                # React entry point
│   ├── package.json
│   └── .env                        # React environment variables
│
├── server/                         # PHP backend for user authentication
│   ├── config.php                  # Database connection & utilities
│   ├── register.php                # User registration endpoint
│   ├── login.php                   # Authentication endpoint
│   ├── profile.php                 # Profile update endpoint
│   ├── logout.php                  # Logout endpoint
│   └── blockbox.db                 # SQLite database (auto-generated)
│
├── hardhat.config.js               # Hardhat blockchain configuration
├── package.json                    # Root dependencies (Hardhat)
├── .env                            # Root environment variables
└── README.md                       # Project documentation
```

---

### 5.7 Configuration Reference

#### 5.7.1 Hardhat Configuration (hardhat.config.js)

```javascript
require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: {
    version: "0.8.9",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200  // Balance between deployment cost and runtime efficiency
      }
    }
  },
  networks: {
    hardhat: {
      chainId: 1337,
      mining: {
        auto: true,
        interval: 0  // Instant mining for development
      }
    },
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 1337
    }
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};
```

#### 5.7.2 React Package Configuration (client/package.json)

```json
{
  "name": "block-box-client",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "axios": "^1.2.2",
    "ethers": "^5.7.2",
    "react-scripts": "5.0.1"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": ["react-app"]
  },
  "browserslist": {
    "production": [">0.2%", "not dead", "not op_mini all"],
    "development": ["last 1 chrome version", "last 1 firefox version"]
  },
  "proxy": "http://localhost:80"
}
```

#### 5.7.3 PHP Database Configuration (server/config.php)

```php
<?php
header('Access-Control-Allow-Origin: http://localhost:3000');
header('Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

function getDB() {
    $dbPath = __DIR__ . '/blockbox.db';
    try {
        $pdo = new PDO('sqlite:' . $dbPath);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        return $pdo;
    } catch (PDOException $e) {
        respond(['error' => 'Database connection failed'], 500);
    }
}

function respond($data, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode($data);
    exit();
}

function getBody() {
    return json_decode(file_get_contents('php://input'), true) ?? [];
}
?>
```

---

### 5.8 Deployment Checklist

**Before Production Deployment:**

- [ ] Migrate from Hardhat local network to Ethereum testnet (Sepolia/Goerli) or layer-2 (Polygon Mumbai)
- [ ] Update CONTRACT_ADDRESS in all environment files with production contract address
- [ ] Replace SQLite with PostgreSQL/MySQL for horizontal scalability
- [ ] Implement rate limiting on PHP API endpoints (e.g., 100 requests/15 minutes)
- [ ] Add SSL/TLS certificates (Let's Encrypt) for HTTPS
- [ ] Configure production web server (Apache/Nginx) with security headers:
  - Content-Security-Policy
  - X-Frame-Options: DENY
  - X-Content-Type-Options: nosniff
- [ ] Set up automated backups for SQLite/PostgreSQL database
- [ ] Implement logging and monitoring (error logs, transaction logs)
- [ ] Add gas price optimization and transaction retry logic
- [ ] Test with production Pinata account and configure webhook notifications
- [ ] Deploy React build (`npm run build`) to static hosting (Vercel/Netlify)
- [ ] Configure environment-specific .env files (development, staging, production)
- [ ] Run security audit on smart contract (Mythril, Slither)
- [ ] Perform load testing (10+ concurrent users) with tools like Apache JMeter
- [ ] Document API endpoints with OpenAPI/Swagger specification
- [ ] Set up CI/CD pipeline (GitHub Actions) for automated testing and deployment

---

## 6. CONCLUSION

### 6.1 Project Summary

This project successfully demonstrates the feasibility and practical implementation of a blockchain-based decentralized cloud storage system—**Block-Box**—that addresses critical vulnerabilities inherent in centralized storage architectures. By integrating Ethereum smart contracts for access control, IPFS for distributed content-addressed storage, and traditional web technologies for user experience, the system achieves a hybrid architecture that balances decentralization principles with pragmatic usability considerations.

The Block-Box system validates the core hypothesis that blockchain technology can provide cryptographically verifiable, transparent, and user-sovereign file management without sacrificing familiar interface paradigms. Through selective file sharing mechanisms enforced by immutable smart contracts, the platform eliminates trust-based intermediaries and establishes on-chain audit trails for all access control operations.

---

### 6.2 Technical Achievements

#### 6.2.1 Core Functionalities Delivered

The implemented system successfully delivers the following functional capabilities:

1. **Secure User Authentication**: Bcrypt-hashed password storage (cost factor 12) combined with cryptographically-secure session tokens (256-bit entropy) ensures robust credential management. The PHP/SQLite backend provides familiar authentication workflows while maintaining security best practices.

2. **MetaMask Wallet Integration**: Seamless connection to Ethereum wallets via EIP-1193 standard, enabling cryptographic transaction signing and automatic wallet address linking to user profiles. The system monitors account changes and prompts re-authentication, ensuring session consistency.

3. **IPFS File Upload with Blockchain Recording**: Multi-file upload functionality with custom naming conventions, leveraging Pinata cloud gateway for reliable IPFS pinning. File metadata (name, IPFS CID, timestamp) is recorded on-chain via smart contract transactions, establishing verifiable ownership and content integrity through cryptographic hashing.

4. **File ID Management System**: Efficient per-user incremental file ID assignment starting from 0, using Solidity mappings to track file existence, metadata, and array indices. This architecture enables O(1) file lookups and supports selective sharing granularity.

5. **Selective File Sharing**: Granular access control allowing file owners to share specific files with recipient wallet addresses. Smart contract functions (`shareFiles`) update nested mappings to track shared file IDs, recipients, and permission states. Recipients can view shared files in dedicated dashboards grouped by owner.

6. **Access Revocation Mechanisms**: Comprehensive revocation capabilities including per-file revocation (`revokeFiles`) and bulk revocation (`revokeAllFromRecipient`). The system employs swap-and-pop array manipulation for gas-efficient deletion while maintaining data structure integrity.

7. **Cascading Deletion Logic**: File removal automatically cascades to revoke access from all recipients via internal helper function `_revokeFileFromAllRecipients`, ensuring consistency between ownership and sharing states.

8. **Responsive React UI**: Intuitive single-page application with real-time loading indicators, error messages, and transaction status updates. Material Design-inspired components provide familiar user experience comparable to centralized platforms like Google Drive.

#### 6.2.2 Technical Innovations

**Swap-and-Pop Optimization in Solidity:**
The contract implements gas-optimized array deletion by swapping the target element with the last element before popping, avoiding costly array shifting operations. This reduces gas costs from O(n) to O(1) for file deletion operations.

**Three-Level Nested Mapping for Access Control:**
Efficient permission checking using Solidity mappings structured as `mapping(owner => mapping(recipient => mapping(fileId => bool)))`, enabling constant-time access verification without iterating through lists.

**Hybrid Authentication Architecture:**
Combines traditional email/password authentication (PHP/SQLite) for low-latency user sessions with blockchain wallet authentication (MetaMask) for cryptographic transaction signing. This dual-layer approach maintains familiar onboarding flows while preserving decentralization benefits for file operations.

---

### 6.3 Limitations and Constraints

#### 6.3.1 Architectural Limitations

**Centralized Authentication Layer:**
The PHP/SQLite backend for user registration and session management introduces a centralized trust component, contradicting full decentralization principles. Users must trust the backend server to securely store credentials and not misuse authentication tokens.

**IPFS Gateway Dependency:**
Reliance on Pinata centralized IPFS gateway creates availability risk. Although IPFS is peer-to-peer by design, the current implementation depends on Pinata's infrastructure for file upload and retrieval.

**No End-to-End Encryption:**
Files uploaded to IPFS are not client-side encrypted, meaning gateway operators (Pinata) can access file contents. While IPFS provides content-addressed immutability, it does not inherently provide confidentiality.

**Local Testnet Deployment:**
The system operates on Hardhat local blockchain (Chain ID 1337) rather than production Ethereum mainnet or layer-2 solutions. Blockchain state resets on server restart, causing data loss.

#### 6.3.2 Scalability Constraints

**Gas Cost Concerns:**
On-chain file metadata storage incurs Ethereum transaction fees (gas costs) for every upload, share, revoke, and delete operation. While optimized with swap-and-pop deletions and view functions for reads, frequent file operations would accumulate significant costs on mainnet.

**Pinata Free Tier Limits:**
The free Pinata account provides 1GB total pinning capacity and rate-limited API requests. High-volume usage scenarios would require paid subscription plans.

**SQLite Single-User Concurrency:**
SQLite database lacks horizontal scalability and concurrent write performance. Production deployment necessitates migration to PostgreSQL or MySQL.

#### 6.3.3 Security Considerations

**Smart Contract Immutability:**
Once deployed, the Upload contract cannot be upgraded without complex proxy patterns. Critical bugs or security vulnerabilities would require contract redeployment and user migration to new contract address.

**Wallet Private Key Responsibility:**
Users solely responsible for MetaMask wallet security. Lost private keys result in permanent loss of file ownership and access control capabilities, with no recovery mechanism available.

---

### 6.4 Future Enhancements

#### 6.4.1 Short-Term Improvements (3-6 Months)

1. **Client-Side File Encryption**: Implement AES-256 encryption in React frontend before IPFS upload. Store decryption keys encrypted with recipient public keys on-chain.

2. **Mainnet/Layer-2 Deployment**: Migrate from Hardhat local network to Polygon (Matic) or Arbitrum layer-2 solutions, reducing gas costs by 90-95%.

3. **Decentralized Authentication (DIDs)**: Replace PHP/SQLite authentication with Decentralized Identifiers and self-sovereign identity frameworks.

4. **Multi-Gateway IPFS Failover**: Implement redundant IPFS gateway support (Pinata, Infura, Cloudflare) with automatic failover.

5. **Gas Optimization**: Batch file operations to reduce transaction count.

#### 6.4.2 Medium-Term Enhancements (6-12 Months)

1. **File Versioning**: Track file version history on-chain with IPFS CID linking.

2. **Folder/Directory Structure**: Support hierarchical folder organization with nested sharing permissions.

3. **Search and Filtering**: Add off-chain indexing (The Graph protocol) for efficient querying.

4. **Access Expiration**: Time-bound sharing permissions with automatic revocation.

5. **File Preview and Metadata**: Render in-browser previews for images, PDFs, and documents.

#### 6.4.3 Long-Term Vision (12-24 Months)

1. **Decentralized Storage Incentives**: Integrate with Filecoin or Arweave for permanent storage.

2. **Cross-Chain Interoperability**: Enable file sharing between Ethereum, Polygon, BSC, and Solana ecosystems.

3. **Zero-Knowledge Proofs for Privacy**: Apply zk-SNARKs for private file sharing with cryptographic verifiability.

4. **DAO Governance**: Establish decentralized autonomous organization for protocol upgrades and feature prioritization.

5. **Mobile Application**: Develop React Native mobile app with embedded Web3 wallet.

---

### 6.5 Learning Outcomes

#### 6.5.1 Technical Skills Acquired

**Blockchain Development:**
- Smart contract design patterns (mappings, structs, events, modifiers)
- Solidity gas optimization techniques (swap-and-pop, view functions, storage vs. memory)
- Hardhat development environment setup, compilation, deployment, and testing
- Understanding Ethereum transaction lifecycle

**Web3 Integration:**
- Ethers.js library for contract interaction and transaction signing
- MetaMask browser extension integration via EIP-1193 provider API
- Event listening and real-time blockchain state synchronization

**IPFS and Decentralized Storage:**
- InterPlanetary File System architecture and content-addressed storage principles
- Pinata API integration for programmatic file pinning
- Trade-offs between on-chain storage vs. off-chain storage

**Full-Stack Web Development:**
- React 18 functional components with hooks (useState, useEffect, useContext)
- Context API for global state management
- PHP REST API design with CORS headers and JSON responses
- SQLite database schema design and parameterized queries

#### 6.5.2 Software Engineering Practices

- **Requirements Analysis**: Translating abstract decentralization goals into concrete functional requirements
- **System Design**: Architecting hybrid systems balancing decentralization with user experience
- **Code Quality**: Writing self-documenting code with consistent naming conventions
- **Security Mindset**: Threat modeling for smart contracts, identifying risks, validating inputs
- **Documentation**: Technical writing for architecture diagrams, API specifications, and deployment guides

#### 6.5.3 Conceptual Understanding

**Blockchain as Database:**
Recognizing blockchain as an append-only, globally replicated database with consensus guarantees. Understanding when blockchain adds value versus overhead.

**Decentralization Trade-Offs:**
Navigating tensions between full decentralization (trustless, slower, expensive) and pragmatic centralization (fast, cheap, trust-required).

**Cryptographic Primitives:**
Applying cryptographic hashing (SHA-256 via IPFS CID), public-key cryptography (wallet signatures), and secure password storage (bcrypt).

---

### 6.6 Contributions to Field

This project contributes to the emerging domain of decentralized applications (dApps) in several ways:

1. **Proof-of-Concept Validation**: Demonstrates that blockchain-based access control for cloud storage is technically feasible with user experiences comparable to centralized platforms.

2. **Open-Source Reference Implementation**: Provides documented, deployable codebase for future practitioners to study and extend.

3. **Hybrid Architecture Pattern**: Establishes reusable architectural pattern combining traditional web stack with Web3 technologies.

4. **Gas Optimization Techniques**: Documents specific smart contract optimization patterns applicable to broader Ethereum development contexts.

---

### 6.7 Final Remarks

The Block-Box project achieves its primary objective of implementing a functional blockchain-based decentralized cloud storage system that transparently manages file ownership and access control through immutable smart contracts. While the system demonstrates technical feasibility and validates core decentralization benefits—transparency, auditability, user sovereignty—it simultaneously exposes practical challenges that must be addressed before mainstream adoption.

**Key Takeaway:**
Decentralized cloud storage is achievable with current Web3 technologies, but requires careful balance between decentralization principles and user experience realities. Full decentralization remains aspirational; hybrid architectures represent pragmatic evolution toward trustless systems.

The project successfully transitions theoretical blockchain concepts into operational software, providing tangible evidence that distributed ledger technology offers meaningful alternatives to centralized storage monopolies. As blockchain ecosystems mature—with layer-2 scaling, lower gas costs, improved IPFS infrastructure, and enhanced developer tooling—systems like Block-Box will become increasingly viable for production deployment.

Future work should prioritize client-side encryption (confidentiality), layer-2 migration (cost reduction), and decentralized authentication (removing trust assumptions). The path forward lies not in abandoning centralized components entirely, but in strategically replacing trust requirements with cryptographic guarantees wherever security and transparency matter most.

**Acknowledgments:**
This project was developed as part of the Software Engineering curriculum at Anna University. We acknowledge the open-source communities behind Ethereum, Hardhat, React, and IPFS for providing robust development tools and comprehensive documentation that enabled this implementation.

---

**Project Status:** Proof-of-Concept Complete
**Deployment Environment:** Hardhat Local Testnet (Development)
**Future Roadmap:** Layer-2 Migration → Client-Side Encryption → Production Launch

---

**Submitted by:**
**Krish S** (61782324106057)
**Kesavan S** (61782324106054)

**Department of Computer Science and Engineering**
**Anna University**
**March 2026**

---

**END OF REPORT**


