# 🔗 Police-Chain: Blockchain-Based FIR Management System

A decentralized police case management system built on Ethereum blockchain for transparent, tamper-proof First Information Report (FIR) filing and tracking.

## 📋 Overview

Police-Chain leverages blockchain technology to ensure:
- **Tamper-proof records** — All case data is hashed and stored on-chain
- **Evidence integrity** — SHA-256 hashing + IPFS for evidence verification
- **Role-based access** — Officers, admins, and citizens with distinct permissions
- **Transparent tracking** — Real-time case status updates on the blockchain

## 🏗️ Architecture

```
police-chain/
├── blockchain/          # Smart Contracts (Solidity + Hardhat)
│   ├── contracts/       # CaseRegistry, RoleManager, EvidenceHashStore
│   ├── scripts/         # Deployment scripts
│   └── test/            # Contract unit tests
├── backend/             # REST API (Node.js + Express)
│   ├── routes/          # API route handlers
│   ├── controllers/     # Business logic
│   ├── services/        # Blockchain & IPFS services
│   ├── models/          # Mongoose schemas
│   ├── middleware/      # Auth & role middleware
│   └── utils/           # Hashing utilities
├── frontend/            # UI (React + Ethers.js)
│   └── src/
│       ├── pages/       # FileIR, Dashboard, VerifyCase
│       ├── context/     # Wallet state management
│       ├── utils/       # Web3 helpers
│       └── abis/        # Contract ABIs
├── .env                 # Environment variables
├── docker-compose.yml   # Container orchestration
└── package.json         # Root dependencies
```

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- MetaMask browser extension

### 1. Install Dependencies
```bash
npm install
cd blockchain && npm install
cd ../backend && npm install
cd ../frontend && npm install
```

### 2. Start Local Blockchain
```bash
cd blockchain
npx hardhat node
```

### 3. Deploy Contracts
```bash
cd blockchain
npx hardhat run scripts/deploy.js --network localhost
```

### 4. Start Backend
```bash
cd backend
npm start
```

### 5. Start Frontend
```bash
cd frontend
npm run dev
```

### Docker (Alternative)
```bash
docker-compose up --build
```

## 📄 Smart Contracts

| Contract | Purpose |
|----------|---------|
| `RoleManager.sol` | Role-based access control (Citizen, Officer, Admin) |
| `CaseRegistry.sol` | Case filing, status tracking, officer assignment |
| `EvidenceHashStore.sol` | Evidence hash storage & integrity verification |

## 🔌 API Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register user | Public |
| POST | `/api/auth/login` | Login | Public |
| POST | `/api/cases/file` | File a new case | Authenticated |
| GET | `/api/cases` | Get all cases | Authenticated |
| GET | `/api/cases/:id` | Get case by ID | Authenticated |
| PUT | `/api/cases/:id/status` | Update status | Officer/Admin |
| PUT | `/api/cases/:id/assign` | Assign officer | Admin |
| POST | `/api/cases/:id/evidence` | Add evidence | Officer/Admin |
| GET | `/api/cases/:id/verify` | Verify on blockchain | Authenticated |

## 🛡️ Tech Stack

- **Blockchain**: Solidity, Hardhat, Ethers.js
- **Backend**: Node.js, Express, Mongoose
- **Frontend**: React, Ethers.js, MetaMask
- **Storage**: MongoDB (off-chain), IPFS/Pinata (evidence files)
- **DevOps**: Docker, Docker Compose

## 📝 License

MIT
